import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  closeCompletion,
  completionKeymap,
  type CompletionSource,
} from '@codemirror/autocomplete'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { schemaCompletionSource, SQLite } from '@codemirror/lang-sql'
import {
  bracketMatching,
  HighlightStyle,
  indentOnInput,
  syntaxHighlighting,
} from '@codemirror/language'
import { Compartment, EditorState, Prec } from '@codemirror/state'
import { drawSelection, EditorView, keymap, placeholder } from '@codemirror/view'
import { tags } from '@lezer/highlight'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import styles from './SqlEditor.module.css'

export interface SqlEditorHandle {
  /** Inserts text at the cursor (adding a space if needed) and focuses the editor. */
  insert(text: string): void
  setValue(text: string): void
  focus(): void
}

export interface SqlEditorProps {
  initialValue: string
  /** Tables and their columns, for autocomplete. */
  schema: Record<string, readonly string[]>
  label: string
  /** Id of the text that explains the editor's keys to screen readers. */
  describedBy?: string
  placeholder: string
  onChange(value: string): void
  onRun(): void
  onCheck(): void
  ref?: Ref<SqlEditorHandle>
}

const highlight = HighlightStyle.define([
  { tag: tags.keyword, color: 'var(--color-fig)', fontWeight: '600' },
  { tag: tags.standard(tags.name), color: 'var(--color-fern)', fontWeight: '600' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--color-code-number)' },
  { tag: tags.string, color: 'var(--color-code-string)' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: 'var(--color-muted)' },
])

const theme = EditorView.theme({
  '&': { fontSize: '15px', color: 'var(--color-ink)', backgroundColor: 'transparent' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '1.75' },
  '.cm-content': { padding: '16px 0', minHeight: '136px', fontVariantLigatures: 'none' },
  '.cm-line': { padding: '0 20px' },
  '.cm-placeholder': { color: 'var(--color-muted)' },
  '.cm-cursor': { borderLeftColor: 'var(--color-ink)', borderLeftWidth: '2px' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
    backgroundColor: 'var(--color-selection)',
  },
  '.cm-matchingBracket': { backgroundColor: 'var(--color-success-tint)', outline: 'none' },
  '.cm-tooltip': {
    border: '1px solid var(--color-line)',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--color-bg)',
    overflow: 'hidden',
  },
  '.cm-tooltip.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--font-mono)', fontSize: '14px' },
  '.cm-tooltip-autocomplete ul li[aria-selected]': {
    backgroundColor: 'var(--color-fern)',
    color: '#ffffff',
  },
})

/**
 * Table and column names only. After FROM or JOIN, tables come first; elsewhere, columns do.
 * With a single table, its columns are suggested even before FROM is written.
 */
function schemaCompletions(schema: Record<string, readonly string[]>): CompletionSource {
  const tables = Object.keys(schema)
  const source = schemaCompletionSource({
    dialect: SQLite,
    schema: { ...schema },
    defaultTable: tables.length === 1 ? tables[0] : undefined,
  })
  return async (context) => {
    const result = await source(context)
    if (!result) return result
    const before = context.state.sliceDoc(Math.max(0, context.pos - 100), context.pos)
    const wantsTable = /\b(FROM|JOIN)\s+\w*$/i.test(before)
    return {
      ...result,
      options: result.options.map((option) => ({
        ...option,
        boost: (option.type === 'type') === wantsTable ? 1 : -1,
      })),
    }
  }
}

export function SqlEditor({
  initialValue,
  schema,
  label,
  describedBy,
  placeholder: placeholderText,
  onChange,
  onRun,
  onCheck,
  ref,
}: SqlEditorProps) {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const callbacks = useRef({ onChange, onRun, onCheck })
  useLayoutEffect(() => {
    callbacks.current = { onChange, onRun, onCheck }
  })
  const words = useRef({ label: new Compartment(), placeholder: new Compartment() })

  // Created once per task (the screen is keyed by task), so the initial props are enough here.
  useEffect(() => {
    if (!host.current) return
    const run = () => (callbacks.current.onRun(), true)
    const check = () => (callbacks.current.onCheck(), true)
    view.current = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: initialValue,
        extensions: [
          // Listed first so these keys win over the suggestions list's own keys.
          Prec.highest(
            keymap.of([
              { key: 'Mod-Enter', run },
              { key: 'Shift-Mod-Enter', run: check },
              // Esc closes any suggestions and lets the next Tab leave the editor,
              // instead of indenting (Tab indents otherwise).
              {
                key: 'Escape',
                run: (editorView) => {
                  closeCompletion(editorView)
                  editorView.setTabFocusMode(2000)
                  return true
                },
              },
            ]),
          ),
          history(),
          drawSelection(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          autocompletion({ icons: false }),
          // Suggest only this level's tables and columns: keyword suggestions are noise for beginners.
          SQLite.extension,
          SQLite.language.data.of({ autocomplete: schemaCompletions(schema) }),
          syntaxHighlighting(highlight),
          theme,
          EditorView.lineWrapping,
          keymap.of([
            ...closeBracketsKeymap,
            ...completionKeymap,
            ...defaultKeymap,
            ...historyKeymap,
            indentWithTab,
          ]),
          words.current.label.of(
            EditorView.contentAttributes.of(contentAttributes(label, describedBy)),
          ),
          words.current.placeholder.of(placeholder(placeholderText)),
          // Don't leave suggestions hanging when the student moves on, e.g. to Check.
          EditorView.domEventHandlers({
            blur: (_event, editorView) => void closeCompletion(editorView),
          }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) callbacks.current.onChange(update.state.doc.toString())
          }),
        ],
      }),
    })
    return () => {
      view.current?.destroy()
      view.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- see the comment above
  }, [])

  // Follow the interface language without losing what the student typed.
  useEffect(() => {
    view.current?.dispatch({
      effects: [
        words.current.label.reconfigure(
          EditorView.contentAttributes.of(contentAttributes(label, describedBy)),
        ),
        words.current.placeholder.reconfigure(placeholder(placeholderText)),
      ],
    })
  }, [label, describedBy, placeholderText])

  useImperativeHandle(
    ref,
    () => ({
      insert(text) {
        const editor = view.current
        if (!editor) return
        const { from, to } = editor.state.selection.main
        const before = editor.state.sliceDoc(Math.max(0, from - 1), from)
        const insert = before && !/[\s(,]/.test(before) ? ` ${text}` : text
        editor.dispatch({
          changes: { from, to, insert },
          selection: { anchor: from + insert.length },
          scrollIntoView: true,
        })
        editor.focus()
      },
      setValue(text) {
        const editor = view.current
        if (!editor) return
        editor.dispatch({
          changes: { from: 0, to: editor.state.doc.length, insert: text },
          selection: { anchor: text.length },
        })
      },
      focus() {
        view.current?.focus()
      },
    }),
    [],
  )

  return <div ref={host} className={styles.editor} />
}

function contentAttributes(label: string, describedBy?: string): Record<string, string> {
  return describedBy
    ? { 'aria-label': label, 'aria-describedby': describedBy }
    : { 'aria-label': label }
}
