#!/usr/bin/env python3
"""
Builds the Fern & Fig practice database for SQL from Zero.

    python3 data/generate_dataset.py          # write data/fern_and_fig.sql
    python3 data/generate_dataset.py --check  # verify the committed file is current

The data comes from a fixed random seed, so every run produces exactly the same file.
Every pattern and trap that the lessons rely on (see data/README.md) is checked before
the file is written: if one is missing, the script stops and says which.

Standard library only: no packages to install.
"""

from __future__ import annotations

import argparse
import random
import sqlite3
import sys
from dataclasses import dataclass
from datetime import date, timedelta
from pathlib import Path

SEED = 20260101
OUT = Path(__file__).with_name("fern_and_fig.sql")
YEAR_START, YEAR_END = date(2026, 1, 1), date(2026, 6, 30)
PRICE_CHANGE = date(2026, 4, 1)  # Monstera goes from $32 to $34
SHIPPED_FROM = date(2026, 6, 22)  # orders from here on are still on their way
FREE_SHIPPING_FROM = 50.00
SHIPPING_FEE = 6.95
DELETED_PRODUCT_ID = 31


# --------------------------------------------------------------------------- products

@dataclass(frozen=True)
class Product:
    id: int
    name: str
    category: str
    price: float
    cost: float
    stock: int
    light: str | None = None
    pet_safe: int | None = None
    weight: int = 0  # how often it sells online; 0 = never


PRODUCTS = [
    # Plants: light and pet_safe are always filled in
    Product(1, "Monstera Deliciosa", "Plants", 34.00, 14.00, 25, "Medium", 0, 14),
    Product(2, "Fiddle Leaf Fig", "Plants", 48.00, 22.00, 12, "Bright", 0, 5),
    Product(3, "Golden Pothos", "Plants", 21.00, 7.00, 40, "Low", 0, 8),
    Product(4, "Snake Plant", "Plants", 22.00, 8.50, 40, "Low", 0, 9),
    Product(5, "ZZ Plant", "Plants", 26.00, 10.00, 30, "Low", 0, 6),
    Product(6, "Peace Lily", "Plants", 24.00, 9.00, 35, "Low", 0, 6),
    Product(7, "Calathea Orbifolia", "Plants", 29.00, 12.00, 0, "Medium", 1, 4),
    Product(8, "Parlor Palm", "Plants", 19.00, 7.00, 30, "Low", 1, 5),
    Product(9, "Cast Iron Plant", "Plants", 27.00, 10.00, 18, "Low", 1, 3),
    Product(10, "Prayer Plant", "Plants", 16.00, 6.00, 28, "Low", 1, 5),
    Product(11, "Boston Fern", "Plants", 23.00, 8.00, 22, "Medium", 1, 4),
    Product(12, "Echeveria", "Plants", 6.00, 2.00, 120, "Bright", 1, 14),
    Product(13, "Spider Plant", "Plants", 20.00, 6.50, 45, "Medium", 1, 6),
    Product(14, "Rubber Plant", "Plants", 32.00, 13.00, 15, "Medium", 0, 4),
    Product(15, "Bird of Paradise", "Plants", 58.00, 27.00, 8, "Bright", 0, 2),
    # Everything else: light and pet_safe are NULL ("doesn't apply")
    Product(16, "Terracotta Pot, 6 in", "Pots", 9.50, 3.00, 80, weight=9),
    Product(17, "Terracotta Pot, 10 in", "Pots", 16.00, 5.50, 50, weight=6),
    Product(18, "Glazed Ceramic Pot", "Pots", 24.00, 9.00, 30, weight=4),
    Product(19, "Hanging Planter", "Pots", 19.50, 7.00, 0, weight=3),
    Product(20, "Self-Watering Pot", "Pots", 28.00, 11.00, 20, weight=3),
    Product(21, "Potting Mix, 8 qt", "Care", 12.00, 4.50, 60, weight=7),
    Product(22, "Succulent Soil, 4 qt", "Care", 9.00, 3.00, 45, weight=5),
    Product(23, "Liquid Plant Food", "Care", 11.00, 3.50, 70, weight=6),
    Product(24, "Neem Oil Spray", "Care", 14.00, 5.00, 0, weight=3),
    Product(25, "Watering Can", "Accessories", 18.00, 7.00, 25, weight=3),
    Product(26, "Plant Mister", "Accessories", 9.50, 3.00, 40, weight=4),
    Product(27, "Bonsai Starter Kit", "Accessories", 89.00, 41.00, 6, weight=0),
    Product(28, "Pruning Shears", "Accessories", 21.00, 8.00, 20, weight=3),
    Product(29, "Moss Pole", "Accessories", 13.00, 4.50, 35, weight=3),
    Product(30, "Plant Care Book", "Accessories", 24.00, 10.00, 15, weight=2),
]
BY_ID = {p.id: p for p in PRODUCTS}
MONSTERA, ECHEVERIA, BONSAI = 1, 12, 27


def price_on(product: Product, day: date) -> float:
    """The list price on a given day (only the Monstera changed price this season)."""
    if product.id == MONSTERA and day < PRICE_CHANGE:
        return 32.00
    return product.price


# --------------------------------------------------------------------------- customers

FIRST_NAMES = [
    "Olivia", "Liam", "Ava", "Noah", "Mia", "Ethan", "Sophia", "James", "Isabella", "Lucas",
    "Amelia", "Mason", "Harper", "Logan", "Evelyn", "Elijah", "Abigail", "Henry", "Emily",
    "Jack", "Ella", "Owen", "Grace", "Chloe", "Ryan", "Zoe", "Nathan", "Lily", "Caleb",
    "Hannah", "Adam", "Nora", "Julian", "Aria", "Samuel", "Layla", "David", "Ben", "Ivy",
    "Oscar", "Ruby", "Felix", "Clara", "Max", "Alice", "Theo", "Sara", "Anna", "Tom", "Kate",
    "Andrew", "Rachel", "Kevin", "Laura", "Marco", "Yuki", "Omar", "Fatima", "Diego", "Lucia",
    "Mei", "Arjun", "Aisha", "Hugo", "Elena", "Victor", "Nina", "Paul",
]
LAST_NAMES = [
    "Smith", "Johnson", "Taylor", "Anderson", "Thomas", "Martin", "Thompson", "White", "Lopez",
    "Lee", "Harris", "Clark", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright",
    "Scott", "Hill", "Green", "Adams", "Baker", "Nelson", "Carter", "Mitchell", "Roberts",
    "Turner", "Phillips", "Campbell", "Parker", "Evans", "Edwards", "Collins", "Stewart",
    "Morris", "Murphy", "Cook", "Rogers", "Morgan", "Cooper", "Peterson", "Reed", "Bailey",
    "Bell", "Kelly", "Howard", "Ward", "Watson", "Brooks", "Bennett", "Gray", "Hughes", "Price",
    "Patel", "Nguyen", "Singh", "Tremblay", "Gagnon", "Roy", "Leblanc", "Wong", "Chen",
    "Kowalski", "Novak", "Fischer", "Rossi",
]
US_CITIES = ["Portland", "Seattle", "San Francisco", "Los Angeles", "New York", "Chicago",
             "Austin", "Denver", "Boston"]
CA_CITIES = ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"]
DOMAINS = ["gmail.com"] * 8 + ["outlook.com"] * 3 + ["yahoo.com"] * 3 + \
    ["icloud.com"] * 2 + ["hotmail.com"] * 2 + ["proton.me"]
EMAIL_NUMBERS = [7, 12, 21, 23, 27, 34, 42, 58, 77, 88, 90, 93]  # nothing students would giggle at
SOURCES = ["Instagram", "Google", "Friend", "Market"]
SOURCE_WEIGHTS = [30, 30, 20, 20]

# Rows quoted in the course plan; the generator keeps them exactly.
FIXED_CUSTOMERS = {
    1: ("Emma", "Wilson", "emma.wilson@gmail.com", "Portland", "USA", date(2025, 3, 14), "Market"),
    2: ("Lucas", "Brown", "lucas.b@outlook.com", "Toronto", "Canada", date(2025, 5, 2), "Instagram"),
    17: ("Emma", "Wilson", "emma.w.designs@yahoo.com", "Seattle", "USA", date(2025, 11, 20), "Google"),
    23: ("Sofia", "Garcia", "sofia.garcia@gmail.com", None, "USA", date(2026, 1, 8), None),
    41: ("Daniel", "Kim", "dan.kim@gmail.com", "new york", "USA", date(2026, 2, 19), "Friend"),
}
N_CUSTOMERS = 80
LAST_SIGNUP = date(2026, 6, 20)


@dataclass
class Customer:
    id: int
    first: str
    last: str
    email: str
    city: str | None
    country: str
    signup: date
    source: str | None


def spread_dates(rng: random.Random, start: date, end: date, n: int) -> list[date]:
    """n sorted dates strictly between start and end."""
    span = (end - start).days
    days = sorted(rng.randint(1, max(1, span - 1)) for _ in range(n))
    return [start + timedelta(days=d) for d in days]


def make_customers(rng: random.Random) -> list[Customer]:
    # Signup dates rise with customer_id, passing through the fixed customers' dates.
    pins = sorted((cid, row[5]) for cid, row in FIXED_CUSTOMERS.items())
    pins.append((N_CUSTOMERS, LAST_SIGNUP))
    signup: dict[int, date] = dict(pins)
    for (a, da), (b, db) in zip(pins, pins[1:]):
        for cid, d in zip(range(a + 1, b), spread_dates(rng, da, db, b - a - 1)):
            signup[cid] = d

    free_ids = [i for i in range(1, N_CUSTOMERS + 1) if i not in FIXED_CUSTOMERS]
    # Exactly 6 missing cities and 9 missing sources (the fixed customer 23 has both).
    no_city = set(rng.sample(free_ids, 5)) | {23}
    no_source = set(rng.sample(free_ids, 8)) | {23}
    # 3 lower-case "new york" (customer 41 is one), and at least 4 spelled properly.
    us_ids = [i for i in free_ids if i not in no_city]
    rng.shuffle(us_ids)
    lowercase_ny = set(us_ids[:2]) | {41}
    proper_ny = set(us_ids[2:6])
    canada = set(rng.sample([i for i in free_ids if i not in lowercase_ny | proper_ny], 22))

    used_names = {("Emma", "Wilson"), ("Sofia", "Garcia"), ("Daniel", "Kim"), ("Lucas", "Brown")}
    used_emails = {row[2] for row in FIXED_CUSTOMERS.values()}
    customers: list[Customer] = []
    for cid in range(1, N_CUSTOMERS + 1):
        if cid in FIXED_CUSTOMERS:
            first, last, email, city, country, day, source = FIXED_CUSTOMERS[cid]
            customers.append(Customer(cid, first, last, email, city, country, day, source))
            continue
        while True:
            first, last = rng.choice(FIRST_NAMES), rng.choice(LAST_NAMES)
            if (first, last) not in used_names:
                used_names.add((first, last))
                break
        email = make_email(rng, first, last, used_emails)
        country = "Canada" if cid in canada else "USA"
        if cid in no_city:
            city = None
        elif cid in lowercase_ny:
            city = "new york"
        elif cid in proper_ny:
            city = "New York"
        else:
            pool = CA_CITIES if country == "Canada" else [c for c in US_CITIES if c != "New York"]
            city = rng.choice(pool)
        source = None if cid in no_source else rng.choices(SOURCES, SOURCE_WEIGHTS)[0]
        customers.append(Customer(cid, first, last, email, city, country, signup[cid], source))
    return customers


def make_email(rng: random.Random, first: str, last: str, used: set[str]) -> str:
    while True:
        style = rng.randrange(4)
        f, l = first.lower(), last.lower()
        local = [f"{f}.{l}", f"{f[0]}{l}", f"{f}{l}{rng.choice(EMAIL_NUMBERS)}", f"{f}_{l[0]}"][style]
        email = f"{local}@{rng.choice(DOMAINS)}"
        if email not in used:
            used.add(email)
            return email


# --------------------------------------------------------------------------- orders

@dataclass
class Order:
    id: int
    customer_id: int
    day: date
    status: str = "Delivered"
    promo: str | None = None
    shipping: float = 0.0
    rating: int | None = None


@dataclass
class Item:
    id: int
    order_id: int
    product_id: int
    quantity: int
    unit_price: float


N_ORDERS = 240
NEVER_ORDERED = 12
# How likely a customer from each source is to come back for more orders.
LOYALTY = {"Friend": 3.2, "Market": 1.5, "Instagram": 1.0, "Google": 1.0, None: 1.0}


def day_weight(day: date) -> float:
    """Spring is planting season: April and May get about twice the orders."""
    return {4: 2.4, 5: 2.4, 6: 1.2}.get(day.month, 1.0)


def make_orders(rng: random.Random, customers: list[Customer]):
    pinned = {1, 2, 17, 23, 41}
    late = [c.id for c in customers if c.id > N_CUSTOMERS - 5]
    others = rng.sample([c.id for c in customers if c.id not in pinned and c.id not in late],
                        NEVER_ORDERED - len(late))
    never = set(late) | set(others)
    buyers = [c for c in customers if c.id not in never]

    # Every buyer orders at least once; the rest are shared out by loyalty and by how long
    # they have been a customer this season.
    counts = {c.id: 1 for c in buyers}
    weights = []
    for c in buyers:
        open_from = max(c.signup, YEAR_START)
        months_open = max(0.3, (YEAR_END - open_from).days / 30)
        weights.append(LOYALTY[c.source] * months_open)
    for c in rng.choices(buyers, weights, k=N_ORDERS - len(buyers)):
        counts[c.id] += 1

    all_days = [YEAR_START + timedelta(days=i) for i in range((YEAR_END - YEAR_START).days + 1)]
    placed: list[tuple[date, float, int]] = [(date(2026, 1, 3), 0.0, 1), (date(2026, 1, 4), 0.0, 2)]
    counts[1] -= 1
    counts[2] -= 1
    for c in buyers:
        first_day = max(c.signup + timedelta(days=1), date(2026, 1, 5))
        days = [d for d in all_days if d >= first_day]
        for d in rng.choices(days, [day_weight(x) for x in days], k=counts[c.id]):
            placed.append((d, rng.random(), c.id))
    placed.sort()
    orders = [Order(1001 + i, cid, d) for i, (d, _, cid) in enumerate(placed)]

    # Promotions: WELCOME10 on some first orders, SPRING20 during April and May.
    seen: set[int] = set()
    for o in orders:
        first_order = o.customer_id not in seen
        seen.add(o.customer_id)
        if o.id == 1002 or (first_order and o.id != 1001 and rng.random() < 0.22):
            o.promo = "WELCOME10"
        elif date(2026, 4, 1) <= o.day <= date(2026, 5, 31) and rng.random() < 0.4:
            o.promo = "SPRING20"

    # Statuses: a few cancellations, returns (more of them with SPRING20), and the last
    # week's orders still on their way.
    cancellable = [o for o in orders if o.id > 1002]
    for o in rng.sample(cancellable, 12):
        o.status = "Cancelled"
    for o in orders:
        if o.status == "Cancelled":
            continue
        if o.day >= SHIPPED_FROM:
            o.status = "Shipped"
        elif o.day < date(2026, 6, 15):
            chance = 0.24 if o.promo == "SPRING20" else 0.03
            if rng.random() < chance:
                o.status = "Returned"

    items = make_items(rng, orders)
    totals: dict[int, float] = {}
    for it in items:
        totals[it.order_id] = totals.get(it.order_id, 0) + it.quantity * it.unit_price
    for o in orders:
        o.shipping = 0.0 if round(totals[o.id], 2) >= FREE_SHIPPING_FROM else SHIPPING_FEE

    # Delivery ratings: none for cancelled or not-yet-delivered orders, often skipped,
    # low for returns, and a dip in May when the spring rush stretched the team.
    for o in orders:
        if o.status in ("Cancelled", "Shipped") or rng.random() < 0.33:
            continue
        if o.status == "Returned":
            o.rating = rng.choice([2, 3, 3, 4])
        elif o.day.month == 5:
            o.rating = rng.choices([2, 3, 4, 5], [15, 32, 30, 23])[0]
        else:
            o.rating = rng.choices([3, 4, 5], [6, 30, 64])[0]
    orders[0].rating = 5  # order 1001, quoted in the course plan
    return orders, items, never


def tune_referrals(customers: list[Customer], orders: list[Order]) -> None:
    """Brings the friend-referred repeat-buyer share from a too-neat 100% down to 93% (14 of 15).

    Uses no random numbers, so nothing else in the database moves:
    - the newest friend-referred buyer is recorded as coming from Instagram;
    - the newest friend-referred buyer with exactly two orders keeps only the first; the second
      goes to the earliest friend-referred customer.
    """
    by_customer: dict[int, list[Order]] = {}
    for o in orders:
        by_customer.setdefault(o.customer_id, []).append(o)
    friends = sorted((c for c in customers if c.source == "Friend" and c.id in by_customer),
                     key=lambda c: c.signup)
    friends[-1].source = "Instagram"
    one_timer = next(c for c in reversed(friends[:-1]) if len(by_customer[c.id]) == 2)
    by_customer[one_timer.id][1].customer_id = friends[0].id


def make_items(rng: random.Random, orders: list[Order]) -> list[Item]:
    items: list[Item] = []
    sellable = [p for p in PRODUCTS if p.weight > 0]
    cheap = [p for p in sellable if p.price <= 25]
    deleted_done = False

    def quantity(p: Product) -> int:
        if p.id == ECHEVERIA:
            return rng.choices([1, 2, 3, 4, 6], [10, 25, 30, 20, 15])[0]
        if p.category == "Plants":
            return rng.choices([1, 2], [88, 12])[0]
        return rng.choices([1, 2, 3], [70, 22, 8])[0]

    for o in orders:
        if o.id == 1001:  # quoted in the course plan: a Monstera and a small pot
            chosen, qty = [BY_ID[MONSTERA], BY_ID[16]], [1, 1]
        elif o.promo == "SPRING20":
            n = rng.choices([1, 2], [60, 40])[0]
            chosen = pick_distinct(rng, cheap, n)
            qty = [quantity(p) for p in chosen]
        else:
            n = rng.choices([1, 2, 3, 4], [30, 35, 22, 13])[0]
            chosen = pick_distinct(rng, sellable, n)
            qty = [quantity(p) for p in chosen]
        discount = {"WELCOME10": 0.9, "SPRING20": 0.8}.get(o.promo or "", 1.0)
        for p, q in zip(chosen, qty):
            unit = round(price_on(p, o.day) * discount, 2)
            items.append(Item(len(items) + 1, o.id, p.id, q, unit))
        # One order line points at a product that was later deleted from the catalogue.
        if (not deleted_done and o.day.month == 4 and o.day.day >= 10
                and o.promo is None and o.status == "Delivered"):
            items.append(Item(len(items) + 1, o.id, DELETED_PRODUCT_ID, 1, 18.00))
            deleted_done = True
    return items


def pick_distinct(rng: random.Random, pool: list[Product], n: int) -> list[Product]:
    chosen: list[Product] = []
    while len(chosen) < n:
        p = rng.choices(pool, [x.weight for x in pool])[0]
        if p not in chosen:
            chosen.append(p)
    return chosen


# --------------------------------------------------------------------------- market stall

N_MARKET_ROWS = 120


def make_market_sales(rng: random.Random):
    saturdays = []
    d = date(2026, 1, 3)
    while d <= YEAR_END:
        saturdays.append(d)
        d += timedelta(days=7)
    # Spread 120 sale lines over the Saturdays, busier in spring.
    weights = [day_weight(s) for s in saturdays]
    counts = [1] * len(saturdays)
    for i in rng.choices(range(len(saturdays)), weights, k=N_MARKET_ROWS - len(saturdays)):
        counts[i] += 1
    stall_stock = [p for p in PRODUCTS if p.weight > 0 and p.price <= 25]
    rows = []
    for day, n in zip(saturdays, counts):
        for p in pick_distinct(rng, stall_stock, min(n, len(stall_stock))):
            q = rng.choices([1, 2], [90, 10])[0]
            if p.id == ECHEVERIA:
                q += 1
            rows.append((len(rows) + 1, day, p.id, q, price_on(p, day)))
    return rows


# --------------------------------------------------------------------------- newsletter

def make_newsletter(rng: random.Random, customers: list[Customer]):
    rows = []
    used = {c.email for c in customers}
    for c in rng.sample(customers, 25):
        offset = rng.randint(-20, 40)
        day = min(max(c.signup + timedelta(days=offset), date(2025, 4, 1)), date(2026, 6, 28))
        rows.append((c.email, day))
    taken_names = {(c.first, c.last) for c in customers}
    while len(rows) < 60:
        first, last = rng.choice(FIRST_NAMES), rng.choice(LAST_NAMES)
        if (first, last) in taken_names:
            continue
        taken_names.add((first, last))
        email = make_email(rng, first, last, used)
        start = date(2025, 4, 1)
        rows.append((email, start + timedelta(days=rng.randint(0, (date(2026, 6, 28) - start).days))))
    rows.sort(key=lambda r: (r[1], r[0]))
    return rows


# --------------------------------------------------------------------------- SQL output

GIFT_WRAPS = [(1, "Kraft paper", 2.50), (2, "Linen bag", 4.00), (3, "Gift box", 6.00)]


def sql_value(v) -> str:
    if v is None:
        return "NULL"
    if isinstance(v, float):
        return f"{v:.2f}"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, date):
        return f"'{v.isoformat()}'"
    return "'" + str(v).replace("'", "''") + "'"


def insert(table: str, rows: list[tuple]) -> str:
    body = ",\n".join("  (" + ", ".join(sql_value(v) for v in row) + ")" for row in rows)
    return f"INSERT INTO {table} VALUES\n{body};\n"


def build_sql(customers, orders, items, market, newsletter) -> str:
    parts = [
        "-- Fern & Fig practice database for SQL from Zero.\n"
        "-- Generated by data/generate_dataset.py. Do not edit by hand: change the script\n"
        "-- and run it again. All people, emails and numbers are fictional.\n",
        """CREATE TABLE products (
  product_id INTEGER PRIMARY KEY,
  name       TEXT,
  category   TEXT,
  price      REAL,
  cost       REAL,
  stock      INTEGER,
  light      TEXT,
  pet_safe   INTEGER
);
""",
        insert("products", [(p.id, p.name, p.category, p.price, p.cost, p.stock, p.light,
                             p.pet_safe) for p in PRODUCTS]),
        """CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  first_name  TEXT,
  last_name   TEXT,
  email       TEXT,
  city        TEXT,
  country     TEXT,
  signup_date TEXT,
  source      TEXT
);
""",
        insert("customers", [(c.id, c.first, c.last, c.email, c.city, c.country, c.signup,
                              c.source) for c in customers]),
        """CREATE TABLE orders (
  order_id      INTEGER PRIMARY KEY,
  customer_id   INTEGER,
  order_date    TEXT,
  status        TEXT,
  promo_code    TEXT,
  shipping_cost REAL,
  rating        INTEGER
);
""",
        insert("orders", [(o.id, o.customer_id, o.day, o.status, o.promo, o.shipping, o.rating)
                          for o in orders]),
        """CREATE TABLE order_items (
  item_id    INTEGER PRIMARY KEY,
  order_id   INTEGER,
  product_id INTEGER,
  quantity   INTEGER,
  unit_price REAL
);
""",
        insert("order_items", [(i.id, i.order_id, i.product_id, i.quantity, i.unit_price)
                               for i in items]),
        """CREATE TABLE gift_wraps (
  wrap_id INTEGER PRIMARY KEY,
  name    TEXT,
  price   REAL
);
""",
        insert("gift_wraps", GIFT_WRAPS),
        """CREATE TABLE market_sales (
  sale_id    INTEGER PRIMARY KEY,
  sale_date  TEXT,
  product_id INTEGER,
  quantity   INTEGER,
  unit_price REAL
);
""",
        insert("market_sales", market),
        """CREATE TABLE newsletter_subscribers (
  email           TEXT PRIMARY KEY,
  subscribed_date TEXT
);
""",
        insert("newsletter_subscribers", newsletter),
    ]
    return "\n".join(parts)


def generate() -> str:
    rng = random.Random(SEED)
    customers = make_customers(rng)
    orders, items, _ = make_orders(rng, customers)
    tune_referrals(customers, orders)
    market = make_market_sales(rng)
    newsletter = make_newsletter(rng, customers)
    return build_sql(customers, orders, items, market, newsletter)


# --------------------------------------------------------------------------- checks

def run_checks(sql: str) -> list[tuple[bool, str]]:
    """Every pattern the lessons rely on. Returns (passed, description) pairs."""
    db = sqlite3.connect(":memory:")
    db.executescript(sql)
    one = lambda q: db.execute(q).fetchone()[0]  # noqa: E731
    rows = lambda q: db.execute(q).fetchall()  # noqa: E731
    results: list[tuple[bool, str]] = []

    def check(ok: bool, text: str) -> None:
        results.append((bool(ok), text))

    paid = "o.status <> 'Cancelled'"
    online_revenue = one(f"SELECT SUM(i.quantity * i.unit_price) FROM order_items i "
                         f"JOIN orders o ON o.order_id = i.order_id WHERE {paid}")
    market_revenue = one("SELECT SUM(quantity * unit_price) FROM market_sales")

    # Sizes
    sizes = {t: one(f"SELECT COUNT(*) FROM {t}") for t in
             ["products", "customers", "orders", "order_items", "gift_wraps", "market_sales",
              "newsletter_subscribers"]}
    check(sizes == {"products": 30, "customers": 80, "orders": 240, "order_items": sizes["order_items"],
                    "gift_wraps": 3, "market_sales": 120, "newsletter_subscribers": 60},
          f"table sizes {sizes}")
    check(480 <= sizes["order_items"] <= 560, f"order_items has about 520 rows ({sizes['order_items']})")

    # products
    check(one("SELECT COUNT(*) FROM products WHERE category = 'Plants' "
              "AND (light IS NULL OR pet_safe IS NULL)") == 0, "every plant has light and pet_safe")
    check(one("SELECT COUNT(*) FROM products WHERE category <> 'Plants' "
              "AND (light IS NOT NULL OR pet_safe IS NOT NULL)") == 0,
          "light and pet_safe are NULL for everything that isn't a plant")
    check(one("SELECT COUNT(*) FROM products WHERE stock = 0") == 3, "exactly 3 products out of stock")
    safe_dark = [r[0] for r in rows("SELECT name FROM products WHERE pet_safe = 1 AND light = 'Low' "
                                    "ORDER BY name")]
    check(safe_dark == ["Cast Iron Plant", "Parlor Palm", "Prayer Plant"],
          f"pet-safe, low-light plants: {safe_dark}")
    cheap_plants = [r[0] for r in rows("SELECT name FROM products WHERE category = 'Plants' "
                                       "AND price < 20 ORDER BY price")]
    check(cheap_plants == ["Echeveria", "Prayer Plant", "Parlor Palm"],
          f"plants under $20: {cheap_plants}")

    # customers
    check(one("SELECT COUNT(*) FROM customers WHERE city IS NULL") == 6, "6 customers with no city")
    check(one("SELECT COUNT(*) FROM customers WHERE source IS NULL") == 9, "9 customers with no source")
    check(one("SELECT COUNT(*) FROM customers WHERE city = 'new york'") == 3, '3 x "new york"')
    check(one("SELECT COUNT(*) FROM customers WHERE city = 'New York'") >= 4, '"New York" at least 4x')
    check(one("SELECT COUNT(DISTINCT email) FROM customers WHERE first_name = 'Emma' "
              "AND last_name = 'Wilson'") == 2, "two different customers called Emma Wilson")
    check(one("SELECT COUNT(*) FROM customers WHERE email LIKE '%@gmail.com'") >= 20,
          "plenty of Gmail addresses for the LIKE tasks")
    check(one("SELECT COUNT(*) FROM customers c WHERE NOT EXISTS "
              "(SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)") == NEVER_ORDERED,
          f"{NEVER_ORDERED} customers never ordered")
    check(one("SELECT COUNT(*) FROM orders o JOIN customers c ON c.customer_id = o.customer_id "
              "WHERE o.order_date <= c.signup_date") == 0, "nobody orders before signing up")

    # orders
    by_month = dict(rows("SELECT SUBSTR(order_date, 1, 7), COUNT(*) FROM orders GROUP BY 1"))
    winter = sum(by_month[m] for m in ["2026-01", "2026-02", "2026-03"]) / 3
    spring = (by_month["2026-04"] + by_month["2026-05"]) / 2
    check(spring >= 1.8 * winter, f"spring peak: {spring:.0f} orders/month vs {winter:.0f} ({by_month})")
    cancelled = one("SELECT COUNT(*) FROM orders WHERE status = 'Cancelled'")
    check(cancelled == 12, f"about 5% cancelled ({cancelled})")
    no_promo = one("SELECT AVG(promo_code IS NULL) FROM orders")
    check(0.70 <= no_promo <= 0.80, f"promo_code empty in about 75% of orders ({no_promo:.0%})")
    no_rating = one("SELECT AVG(rating IS NULL) FROM orders")
    check(0.35 <= no_rating <= 0.48, f"rating empty in about 40% of orders ({no_rating:.0%})")
    check(one("SELECT COUNT(*) FROM orders WHERE status IN ('Cancelled', 'Shipped') "
              "AND rating IS NOT NULL") == 0, "no ratings for cancelled or undelivered orders")
    may = one("SELECT AVG(rating) FROM orders WHERE order_date LIKE '2026-05%'")
    other = one("SELECT MIN(r) FROM (SELECT AVG(rating) r FROM orders "
                "WHERE order_date NOT LIKE '2026-05%' GROUP BY SUBSTR(order_date, 1, 7))")
    check(may < 4 <= other, f"only May's average rating falls below 4 (May {may:.2f}, others >= {other:.2f})")
    check(one(f"SELECT COUNT(*) FROM orders o WHERE shipping_cost <> CASE WHEN "
              f"(SELECT ROUND(SUM(quantity * unit_price), 2) FROM order_items i "
              f"WHERE i.order_id = o.order_id) >= {FREE_SHIPPING_FROM} THEN 0 ELSE {SHIPPING_FEE} END") == 0,
          "shipping is free from $50, otherwise $6.95")

    # SPRING20 trade-off
    ret = dict(rows("SELECT COALESCE(promo_code, 'none'), AVG(status = 'Returned') FROM orders "
                    "WHERE status <> 'Cancelled' GROUP BY 1"))
    basket = dict(rows("SELECT COALESCE(o.promo_code, 'none'), AVG(t) FROM orders o JOIN "
                       "(SELECT order_id, SUM(quantity * unit_price) t FROM order_items GROUP BY 1) "
                       "x ON x.order_id = o.order_id GROUP BY 1"))
    check(ret["SPRING20"] > 2 * ret["none"],
          f"SPRING20 orders are returned more often ({ret['SPRING20']:.0%} vs {ret['none']:.0%})")
    check(basket["SPRING20"] < basket["none"],
          f"SPRING20 baskets are smaller (${basket['SPRING20']:.2f} vs ${basket['none']:.2f})")

    # order lines
    check(one("SELECT COUNT(*) FROM order_items WHERE product_id = 27") == 0 and
          one("SELECT COUNT(*) FROM market_sales WHERE product_id = 27") == 0,
          "the Bonsai Starter Kit never sold")
    check(one("SELECT COUNT(*) FROM order_items i LEFT JOIN products p "
              "ON p.product_id = i.product_id WHERE p.product_id IS NULL") == 1,
          "exactly one order line for a deleted product")
    check(one("SELECT COUNT(*) FROM order_items i JOIN orders o ON o.order_id = i.order_id "
              "WHERE i.product_id = 1 AND o.promo_code IS NULL AND unit_price <> "
              "CASE WHEN o.order_date < '2026-04-01' THEN 32 ELSE 34 END") == 0,
          "Monstera sold at $32 until March and $34 from April")
    check(one("SELECT COUNT(*) FROM order_items i JOIN products p ON p.product_id = i.product_id "
              "WHERE i.unit_price <> p.price") > 20, "unit_price often differs from today's price")
    units = rows(f"SELECT i.product_id, SUM(quantity) FROM order_items i JOIN orders o "
                 f"ON o.order_id = i.order_id WHERE {paid} GROUP BY 1 ORDER BY 2 DESC LIMIT 1")
    money = rows(f"SELECT i.product_id, SUM(quantity * unit_price) FROM order_items i JOIN orders o "
                 f"ON o.order_id = i.order_id WHERE {paid} GROUP BY 1 ORDER BY 2 DESC LIMIT 1")
    check(units[0][0] == ECHEVERIA and money[0][0] == MONSTERA,
          "Echeveria sells the most units, Monstera earns the most")
    fan_out = one("SELECT SUM(o.shipping_cost) FROM orders o JOIN order_items i ON i.order_id = o.order_id")
    real = one("SELECT SUM(shipping_cost) FROM orders")
    check(fan_out > 1.3 * real, f"joining order lines inflates shipping (${fan_out:.2f} vs ${real:.2f})")

    # market stall and newsletter
    share = market_revenue / (market_revenue + online_revenue)
    check(0.12 <= share <= 0.18, f"market stall is about 15% of revenue ({share:.1%})")
    check(one("SELECT COUNT(*) FROM market_sales WHERE strftime('%w', sale_date) <> '6'") == 0,
          "market sales happen on Saturdays only")
    both = one("SELECT COUNT(*) FROM newsletter_subscribers WHERE email IN (SELECT email FROM customers)")
    check(both == 25, f"25 subscribers are customers ({both}), 35 are not")

    # repeat buyers by source
    repeat = rows(f"""SELECT COALESCE(c.source, 'unknown'), AVG(n >= 2) FROM customers c
                      JOIN (SELECT customer_id, COUNT(*) n FROM orders o WHERE {paid} GROUP BY 1) x
                      ON x.customer_id = c.customer_id GROUP BY 1 ORDER BY 2 DESC""")
    check(repeat[0][0] == "Friend" and repeat[0][1] > repeat[1][1] and round(repeat[0][1], 2) == 0.93,
          "customers referred by a friend come back most, at 93%: "
          + ", ".join(f"{s} {v:.0%}" for s, v in repeat))

    # rows quoted in the course plan
    check(rows("SELECT * FROM customers WHERE customer_id IN (1, 2, 17, 23, 41) ORDER BY 1") == [
        (1, "Emma", "Wilson", "emma.wilson@gmail.com", "Portland", "USA", "2025-03-14", "Market"),
        (2, "Lucas", "Brown", "lucas.b@outlook.com", "Toronto", "Canada", "2025-05-02", "Instagram"),
        (17, "Emma", "Wilson", "emma.w.designs@yahoo.com", "Seattle", "USA", "2025-11-20", "Google"),
        (23, "Sofia", "Garcia", "sofia.garcia@gmail.com", None, "USA", "2026-01-08", None),
        (41, "Daniel", "Kim", "dan.kim@gmail.com", "new york", "USA", "2026-02-19", "Friend"),
    ], "sample customers match the course plan")
    check(rows("SELECT order_id, customer_id, order_date, status, promo_code, shipping_cost, rating "
               "FROM orders WHERE order_id = 1001") ==
          [(1001, 1, "2026-01-03", "Delivered", None, 6.95, 5)], "order 1001 matches the course plan")
    return results


# --------------------------------------------------------------------------- main

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true",
                        help="verify data/fern_and_fig.sql is up to date instead of writing it")
    args = parser.parse_args()

    sql = generate()
    results = run_checks(sql)
    failed = [text for ok, text in results if not ok]
    for ok, text in results:
        print(("  ok    " if ok else "  FAIL  ") + text)
    if failed:
        print(f"\n{len(failed)} of {len(results)} checks failed; nothing written.", file=sys.stderr)
        return 1

    if args.check:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != sql:
            print("\ndata/fern_and_fig.sql is out of date: run python3 data/generate_dataset.py",
                  file=sys.stderr)
            return 1
        print(f"\nAll {len(results)} checks passed and {OUT.name} is up to date.")
        return 0

    OUT.write_text(sql, encoding="utf-8")
    print(f"\nAll {len(results)} checks passed. Wrote {OUT} ({len(sql.encode()) // 1024} KB).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
