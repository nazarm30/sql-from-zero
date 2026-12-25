import type { Verdict } from '../../engine/checker'
import { explainError } from '../../engine/errors'
import type { I18nValue } from '../../i18n/context'
import { QUERY_TIMEOUT_MS } from '../../engine/client'

export type FeedbackState =
  | { kind: 'empty' }
  | { kind: 'error'; message: string }
  | { kind: 'no-table' }
  | { kind: 'timeout' }
  | { kind: 'broken' }
  | { kind: 'wrong'; verdict: Exclude<Verdict, { correct: true }> }

export interface FeedbackText {
  tone: 'info' | 'wrong' | 'correct'
  title: string
  body?: string
  /** Extra line in small print, e.g. SQLite's own error message. */
  detail?: string
}

const codeList = (items: readonly string[]) => items.map((item) => `\`${item}\``).join(', ')

function explain(message: string, t: I18nValue['t']): string {
  const error = explainError(message)
  switch (error.kind) {
    case 'unknown-table':
      return t('error.unknownTable', { name: error.name })
    case 'unknown-column':
      return t('error.unknownColumn', { name: error.name })
    case 'ambiguous-column':
      return t('error.ambiguousColumn', { name: error.name })
    case 'unknown-function':
      return t('error.unknownFunction', { name: error.name })
    case 'syntax':
      return t('error.syntax', { near: error.near })
    case 'incomplete':
      return t('error.syntaxEnd')
    case 'aggregate-misuse':
      return t('error.aggregate')
    case 'arguments':
      return t('error.arguments', { name: error.name })
    case 'set-columns':
      return t('error.setColumns')
    case 'set-order-by':
      return t('error.setOrderBy')
    case 'unrecognized-token':
      return t('error.token', { token: error.token })
    case 'other':
      return t('error.other')
  }
}

function describeVerdict(
  verdict: Exclude<Verdict, { correct: true }>,
  { t, tn }: Pick<I18nValue, 't' | 'tn'>,
): FeedbackText {
  const wrong = (title: string, body?: string): FeedbackText => ({ tone: 'wrong', title, body })
  switch (verdict.reason) {
    case 'no-result':
      return wrong(t('feedback.noTable.title'), t('feedback.noTable.body'))
    case 'column-count':
      return wrong(
        t('verdict.columnCount.title'),
        t('verdict.columnCount.body', {
          got: tn('count.columns', verdict.got),
          expected: tn('count.columns', verdict.expected),
        }),
      )
    case 'too-many-rows': {
      const got = tn('count.rows', verdict.got)
      return wrong(
        t('verdict.tooMany.title'),
        t('verdict.tooMany.body', {
          got: verdict.atLeast ? t('result.moreThan', { rows: got }) : got,
          expected: tn('count.rows', verdict.expected),
        }),
      )
    }
    case 'too-few-rows':
      return wrong(
        t('verdict.tooFew.title'),
        t('verdict.tooFew.body', {
          got: tn('count.rows', verdict.got),
          expected: tn('count.rows', verdict.expected),
        }),
      )
    case 'wrong-order':
      return wrong(t('verdict.wrongOrder.title'), t('verdict.wrongOrder.body'))
    case 'column-order':
      return wrong(t('verdict.columnOrder.title'), t('verdict.columnOrder.body'))
    case 'wrong-values':
      return wrong(
        t('verdict.wrongValues.title'),
        t('verdict.wrongValues.body', {
          matching: verdict.matching,
          expected: tn('count.rowsOutOf', verdict.expected),
        }),
      )
    case 'column-names':
      return wrong(
        t('verdict.columnNames.title'),
        t('verdict.columnNames.body', { names: codeList(verdict.expected) }),
      )
    case 'missing-keyword':
      return wrong(
        t('verdict.missingKeyword.title'),
        t('verdict.missingKeyword.body', { keywords: codeList(verdict.keywords) }),
      )
  }
}

/** Turns what happened into words, in the current language. */
export function describeFeedback(
  state: FeedbackState,
  i18n: Pick<I18nValue, 't' | 'tn'>,
): FeedbackText {
  const { t } = i18n
  switch (state.kind) {
    case 'empty':
      return { tone: 'info', title: t('feedback.empty.title'), body: t('feedback.empty.body') }
    case 'error':
      return {
        tone: 'wrong',
        title: t('feedback.error.title'),
        body: explain(state.message, t),
        detail: t('feedback.error.sqlite', { message: state.message }),
      }
    case 'no-table':
      return { tone: 'info', title: t('feedback.noTable.title'), body: t('feedback.noTable.body') }
    case 'timeout':
      return {
        tone: 'wrong',
        title: t('feedback.timeout.title'),
        body: t('feedback.timeout.body', { seconds: QUERY_TIMEOUT_MS / 1000 }),
      }
    case 'broken':
      return { tone: 'wrong', title: t('feedback.broken.title'), body: t('feedback.broken.body') }
    case 'wrong':
      return describeVerdict(state.verdict, i18n)
  }
}
