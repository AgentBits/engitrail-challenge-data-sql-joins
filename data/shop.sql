-- A small made-up shop. Money is in cents so sums never have rounding errors.
CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL
);

CREATE TABLE products (
  product_id  INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  price_cents INTEGER NOT NULL      -- today's list price
);

CREATE TABLE orders (
  order_id       INTEGER PRIMARY KEY,
  customer_id    INTEGER NOT NULL REFERENCES customers (customer_id),
  ordered_at     TEXT NOT NULL,     -- ISO 8601, UTC
  status         TEXT NOT NULL,     -- 'pending', 'paid', 'cancelled'
  shipping_cents INTEGER NOT NULL   -- charged once per order, however many items it has
);

-- One row per product in an order. An order can have no items yet.
CREATE TABLE order_items (
  order_id         INTEGER NOT NULL REFERENCES orders (order_id),
  product_id       INTEGER NOT NULL REFERENCES products (product_id),
  quantity         INTEGER NOT NULL,
  unit_price_cents INTEGER NOT NULL, -- the price the customer paid for one, which can differ from price_cents
  PRIMARY KEY (order_id, product_id)
);

INSERT INTO customers VALUES
  (1, 'Priya Shah',   'priya@example.com'),
  (2, 'Ben Carter',   'ben@example.com'),
  (3, 'Zoe Clarke',   'zoe@example.com'),
  (4, 'Amara Okafor', 'amara@example.com'),
  (5, 'Hugo Martin',  'hugo@example.com'),
  (6, 'Chen Wei',     'chen@example.com'),
  (7, 'Femi Adeyemi', 'femi@example.com'),
  (8, 'Diya Patel',   'diya@example.com');

INSERT INTO products VALUES
  (1, 'Blue Mug',     850),
  (2, 'Notebook A5',  450),
  (3, 'Desk Lamp',    2999),
  (4, 'Pencil Set',   450),
  (5, 'Water Bottle', 1250),
  (6, 'Bookmark',     99);

INSERT INTO orders VALUES
  (1, 1, '2026-11-01T09:15:00Z', 'paid',      399),
  (2, 2, '2026-11-03T14:20:00Z', 'paid',      399),
  (3, 1, '2026-11-05T08:05:00Z', 'paid',      0),
  (4, 3, '2026-11-07T19:45:00Z', 'pending',   399),
  (5, 4, '2026-11-08T11:00:00Z', 'paid',      599),
  (6, 6, '2026-11-10T16:30:00Z', 'cancelled', 399),
  (7, 2, '2026-11-12T12:00:00Z', 'paid',      399),
  (8, 5, '2026-11-14T10:10:00Z', 'pending',   399);

INSERT INTO order_items VALUES
  (1, 1, 2,  850),
  (1, 2, 1,  450),
  (1, 6, 3,  99),
  (2, 3, 1,  2999),
  (3, 5, 1,  1250),
  (3, 4, 2,  400),
  (4, 2, 2,  450),
  (5, 1, 1,  850),
  (5, 3, 1,  2999),
  (5, 5, 2,  1250),
  (6, 6, 10, 99),
  (7, 4, 1,  450),
  (7, 6, 1,  99);
