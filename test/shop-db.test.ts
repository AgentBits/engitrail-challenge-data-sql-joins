import { expect, it } from "vitest";
import { openShop, runSql } from "../src/shop-db";

it("loads the shop with its four tables", () => {
  const db = openShop();
  expect(runSql(db, "SELECT COUNT(*) AS n FROM customers")).toEqual([{ n: 8 }]);
  expect(runSql(db, "SELECT COUNT(*) AS n FROM products")).toEqual([{ n: 6 }]);
  expect(runSql(db, "SELECT COUNT(*) AS n FROM orders")).toEqual([{ n: 8 }]);
  expect(runSql(db, "SELECT COUNT(*) AS n FROM order_items")).toEqual([{ n: 13 }]);
});

it("every order item belongs to an order and a product", () => {
  const db = openShop();
  const orphans = runSql(
    db,
    `SELECT COUNT(*) AS n FROM order_items
     WHERE order_id NOT IN (SELECT order_id FROM orders)
        OR product_id NOT IN (SELECT product_id FROM products)`,
  );
  expect(orphans).toEqual([{ n: 0 }]);
});

it("says when a query file has only comments", () => {
  expect(() => runSql(openShop(), "-- todo\n/* later */", "queries/x.sql")).toThrow(
    "queries/x.sql isn't written yet",
  );
});
