# SQL joins

## Data you need

Nothing to install or download. The shop database is `data/shop.sql` (made up). Every test and
every `npm run query` builds a fresh in-memory SQLite copy from that file with Node's built-in
`node:sqlite`, so you don't need a database server or the `sqlite3` tool, and nothing you run can
change the data. Your work goes in the five files in `queries/`.

## Run the tests

On a fresh copy, `npm test` shows **3 failed, 3 passed**. The three starter tests in
`challenges/starter/visible/` fail with `Error: queries/<name>.sql isn't written yet`, because
the query files hold only a comment. That's the starting point, not a broken setup. The three
that pass are the template's own tests in `test/`, and they should keep passing.
`npm run typecheck` is clean from the start.

On Node 22 you'll also see `ExperimentalWarning: SQLite is an experimental feature`. It's
harmless; Node 24 doesn't print it.

## Run the app

To see what one of your queries returns, as a table:

```sh
npm run query -- order-lines
```

The name is a file in `queries/` without `.sql`. Run `npm run query` with no name to list them.
Until a file has a query in it, this prints `Error: queries/<name>.sql isn't written yet`.

## If something goes wrong

- **`No such built-in module: node:sqlite`** (every test file fails, "no tests" run), or
  **`Unknown file extension ".ts"`** from `npm run query`: your Node.js is older than 22.18.
  Install Node 22.18 or newer (`node --version` to check), then run `npm ci` again.
- **`npm warn EBADENGINE Unsupported engine`** during `npm ci`: the same cause. Update Node.
