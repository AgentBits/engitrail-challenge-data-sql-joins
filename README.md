# EngiTrail data challenge: Join customers, orders and items

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A small online shop keeps its customers, products, orders and the items in each order in four
tables (`data/shop.sql`). The finance team's revenue sheet came out too high last month: someone
joined orders to their items and then added up the shipping fee, so an order with three items paid
its shipping three times. Support also wants to know which customers have never ordered.

Write one SQL query per question, each in its own file in `queries/`. Each query must work on
**any** data in these tables, not just the rows you can see: EngiTrail checks them against extra rows.

How the tables fit together: `orders.customer_id` points at `customers`, and `order_items` has one
row per product in an order (`order_id`, `product_id`). An item's line costs `quantity` times
`unit_price_cents`, the price the customer paid, which can differ from today's `products.price_cents`.
An order pays its `shipping_cents` **once**, however many items it has. An order can have no items yet.

| File                           | Returns these columns                                                 | Which rows, in which order                                                                                                                                                                                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `order-lines.sql`              | `order_id`, `customer_name`, `product_name`, `quantity`, `line_cents` | One row per row in `order_items`, any status, with the name of the customer who placed the order and the product's name. `line_cents` is `quantity * unit_price_cents`. An order with no items has no rows here. By `order_id`, then `product_name`, then `product_id`.                         |
| `customers-without-orders.sql` | `customer_id`, `name`                                                 | Customers who have no orders at all, in any status (a customer with only a cancelled order **has** an order). By `name`, then `customer_id`.                                                                                                                                                    |
| `orders-per-customer.sql`      | `customer_id`, `name`, `orders`                                       | **Every** customer, with how many orders they have in any status. A customer with no orders shows `0`. Most orders first; same count by `name`, then `customer_id`.                                                                                                                             |
| `order-totals.sql`             | `order_id`, `items`, `items_cents`, `shipping_cents`, `total_cents`   | **Every** order, any status. `items` adds up the `quantity` of its items and `items_cents` adds up their `line_cents`; both are `0` for an order with no items. `total_cents` is `items_cents + shipping_cents`, with shipping counted once. By `order_id`.                                     |
| `customer-revenue.sql`         | `customer_id`, `name`, `paid_orders`, `revenue_cents`                 | **Every** customer. `paid_orders` counts their `paid` orders (each order once). `revenue_cents` adds up `total_cents` (items plus shipping once, as in `order-totals`) of only their `paid` orders; it is `0` when they have none. Biggest `revenue_cents` first; same amount by `customer_id`. |

## Constraints

- One statement per file (a `WITH ... SELECT` counts as one). Don't change the tables, the data or
  `src/`.
- Return exactly the columns listed, with those names, in that order.
- Never write answers into the query, such as `WHERE customer_id IN (7, 8)`: the extra rows will
  catch it.
- An inner `JOIN` drops rows with no match; a `LEFT JOIN` keeps them with `NULL`s. `COUNT(*)` counts
  that kept row, so count a column from the joined table instead.
- When a join gives one row per item, anything stored once per order (like `shipping_cents`) appears
  once per item. Add it up only once per order.

## Done means

- All five queries return the right rows, in the right order, with the right columns, on any data.
- Customers with no orders show up, with `0`, where the table says every customer.
- Shipping is counted once per order in `order-totals` and `customer-revenue`, and an order with no
  items still has its shipping.
- `customer-revenue` counts `paid` orders only, each once.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you write the queries
npm run typecheck
```

To see what a query returns while you work on it:

```sh
npm run query -- order-lines
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
