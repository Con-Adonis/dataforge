// Runs each new SQL exercise's reference solution against the real seeded
// database (same sql.js engine the app uses) — catches syntax errors and
// accidentally-empty results before they ship.
import initSqlJs from 'sql.js'
import { readFileSync } from 'node:fs'

const seedTs = readFileSync('src/content/sqlSeed.ts', 'utf8')
const seed = seedTs.match(/export const SQL_SEED = `([\s\S]*?)`/)[1]

const QUERIES = {
  'ex-sql-dt-1': `SELECT strftime('%Y-%m', o.order_date) AS month,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY month
ORDER BY month;`,
  'ex-sql-dt-2': `SELECT name,
       CAST(julianday('2024-10-01') - julianday(signup_date) AS INTEGER) AS tenure_days
FROM customers
ORDER BY tenure_days DESC;`,
  'ex-sql-sj-1': `SELECT e.name AS employee, e.salary,
       m.name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE e.salary < m.salary;`,
  'ex-sql-sj-2': `SELECT m.name AS manager,
       COUNT(*) AS reports
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
GROUP BY m.name
ORDER BY reports DESC, manager ASC;`,
}

const SQL = await initSqlJs()
let failed = 0
for (const [id, q] of Object.entries(QUERIES)) {
  const db = new SQL.Database()
  try {
    db.run(seed)
    const res = db.exec(q)
    const rows = res.length ? res[res.length - 1].values.length : 0
    if (rows === 0) {
      failed++
      console.log(`FAIL  ${id}: returned 0 rows`)
    } else {
      console.log(`PASS  ${id}: ${rows} rows, sample: ${JSON.stringify(res[res.length - 1].values[0])}`)
    }
  } catch (e) {
    failed++
    console.log(`FAIL  ${id}: ${e.message}`)
  } finally {
    db.close()
  }
}
process.exit(failed ? 1 : 0)
