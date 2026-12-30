const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
const vm = require('node:vm')
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
const model = html.split('<script>')[1].split('let sec=0;')[0]
const rows = vm.runInNewContext(model + '\nrows', {
  document: { querySelector: () => ({ getContext: () => null }) }
}, {timeout: 2000})
let balance = 5000, wins = 0, losses = 0, stops = 0, flags = 0
let totals = Array(8).fill(0)
assert.equal(rows.length, 144)
for (const v of rows) {
  assert.equal(v.book.length, 8)
  for (const z of v.book) {
    assert.equal(z.score, Math.round(z.flow*.45 + z.depth*.30 + z.trend*.25))
    if (z.score >= 65) flags++
  }
  const q = v.book.reduce((a,b) => a.score >= b.score ? a : b)
  assert.equal(q.j, v.q.j)
  const pass = q.score >= 65 && q.depth >= 24
  const stop = pass && q.l <= q.o*.995
  const fill = stop ? q.o*.995 : q.close
  const pnl = pass ? Math.round(balance * 6 * (fill/q.o - 1)) : 0
  assert.equal(v.pass, pass)
  assert.equal(v.stop, stop)
  assert.equal(v.exit, fill)
  assert.equal(pnl, v.pnl || 0)
  totals[q.j] += pnl
  balance += pnl
  assert.equal(balance, v.b)
  assert.equal(5000 + totals.reduce((a,b) => a+b), balance)
  if (pnl > 0) wins++
  if (pnl < 0) losses++
  if (stop) stops++
}
assert.deepEqual([balance,wins,losses,stops,flags,rows[111].pnl],[4551757,98,31,15,259,-62164])
console.log({balanceCents:balance,wins,losses,stops,flags})
if (process.argv.includes('--export')) fs.writeFileSync('ledger.json', JSON.stringify(rows,null,2),{flag:'wx'})
