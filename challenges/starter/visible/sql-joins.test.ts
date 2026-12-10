import { expect, it } from "vitest";
import { openShop, runQuery } from "../../../src/shop-db";

it("customers-without-orders lists customers who never ordered", () => {
  expect(runQuery(openShop(), "customers-without-orders")).toEqual([
    { customer_id: 8, name: "Diya Patel" },
    { customer_id: 7, name: "Femi Adeyemi" },
  ]);
});

it("orders-per-customer lists every customer, with 0 for no orders", () => {
  expect(runQuery(openShop(), "orders-per-customer")).toEqual([
    { customer_id: 2, name: "Ben Carter", orders: 2 },
    { customer_id: 1, name: "Priya Shah", orders: 2 },
    { customer_id: 4, name: "Amara Okafor", orders: 1 },
    { customer_id: 6, name: "Chen Wei", orders: 1 },
    { customer_id: 5, name: "Hugo Martin", orders: 1 },
    { customer_id: 3, name: "Zoe Clarke", orders: 1 },
    { customer_id: 8, name: "Diya Patel", orders: 0 },
    { customer_id: 7, name: "Femi Adeyemi", orders: 0 },
  ]);
});

it("order-totals adds shipping once to each order's items", () => {
  expect(runQuery(openShop(), "order-totals")).toEqual([
    { order_id: 1, items: 6, items_cents: 2447, shipping_cents: 399, total_cents: 2846 },
    { order_id: 2, items: 1, items_cents: 2999, shipping_cents: 399, total_cents: 3398 },
    { order_id: 3, items: 3, items_cents: 2050, shipping_cents: 0, total_cents: 2050 },
    { order_id: 4, items: 2, items_cents: 900, shipping_cents: 399, total_cents: 1299 },
    { order_id: 5, items: 4, items_cents: 6349, shipping_cents: 599, total_cents: 6948 },
    { order_id: 6, items: 10, items_cents: 990, shipping_cents: 399, total_cents: 1389 },
    { order_id: 7, items: 2, items_cents: 549, shipping_cents: 399, total_cents: 948 },
    { order_id: 8, items: 0, items_cents: 0, shipping_cents: 399, total_cents: 399 },
  ]);
});
