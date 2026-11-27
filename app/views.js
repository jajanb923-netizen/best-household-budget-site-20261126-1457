// HomeLedger views — one renderer per page. Every page is built from the
// store, so a transaction added on the Transactions page moves the Dashboard
// totals, the Budget bars and the Reports the moment it is saved.

import { CATEGORIES, TREND, SAVINGS_PLAN, MONTH, TODAY } from './data.js';
import {
  state, money, money0, totalIncome, totalSpent, spentByCategory,
  plannedTotal, billsDue, billsMonthlyTotal, savingsRate,
  addTransaction, deleteTransaction, setBudget, toggleBill,
  contributeGoal, addGoal,
} from './store.js';
import { donutChart, trendBars } from './charts.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shortDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.color : '#5f6b62';
}

function progressBar(pct, over) {
  // Green while there is room, amber only when the category is at its limit,
  // red once it is over — so the page reads at a glance instead of warning
  // about every category that is merely close.
  const cls = over ? 'bar over' : pct >= 95 ? 'bar warnbar' : 'bar';
  return '<div class="' + cls + '"><span style="width:' + Math.min(100, pct).toFixed(1) + '%"></span></div>';
}

function transactionRows(list, stateIndexOf) {
  return list
    .map((t, i) => {
      const cls = t.amount < 0 ? 'neg' : 'pos';
      const shown = t.amount < 0 ? '-' + money(-t.amount) : '+' + money(t.amount);
      const del = stateIndexOf
        ? '<td><button type="button" class="linklike" data-del="' + stateIndexOf(i) + '">Delete</button></td>'
        : '';
      return '<tr><td>' + shortDate(t.date) + '</td><td>' + esc(t.desc) + '</td>' +
        '<td><span class="cat">' + esc(t.category) + '</span></td>' +
        '<td class="num ' + cls + '">' + shown + '</td>' + del + '</tr>';
    })
    .join('');
}

export function dashboardPage() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const byCat = spentByCategory();
  const slices = state.budgets
    .map((b) => ({ name: b.category, value: byCat[b.category] || 0, color: categoryColor(b.category) }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const over = state.budgets
    .map((b) => ({ name: b.category, over: (byCat[b.category] || 0) - b.planned }))
    .filter((b) => b.over > 0);
  const due = billsDue().slice(0, 3);
  const recent = [...state.transactions].slice(0, 6);
  const alert = over.length
    ? '<div class="alert"><p><strong>Heads up:</strong> ' + over.map((o) => esc(o.name) + ' is ' + money(o.over) + ' over budget').join('; ') + '.</p></div>'
    : '<div class="alert good"><p><strong>On track:</strong> every category is inside its November budget.</p></div>';
  return '<div class="page-head"><h1>November at a glance</h1>' +
    '<p class="lede">' + TODAY + ' · ' + MONTH + ' · ' + state.transactions.length + ' transactions recorded</p></div>' +
    '<div class="grid cols-4">' +
    '<div class="card stat good"><div class="label">Income</div><div class="value">' + money(income) + '</div><p class="sub">3 paydays this month</p></div>' +
    '<div class="card stat"><div class="label">Spent</div><div class="value">' + money(spent) + '</div><p class="sub">Across 9 categories</p></div>' +
    '<div class="card stat good"><div class="label">Left to spend</div><div class="value">' + money(left) + '</div><p class="sub">Plan was ' + money(plannedTotal()) + '</p></div>' +
    '<div class="card stat"><div class="label">Savings plan</div><div class="value">' + money0(SAVINGS_PLAN) + '/mo</div><p class="sub">' + savingsRate().toFixed(1) + '% of income</p></div>' +
    '</div>' +
    '<div class="grid cols-2" style="margin-top:16px">' +
    '<section class="card"><h2>Where the money went</h2>' +
    '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">' + donutChart(slices, 220) +
    '<div class="legend" style="flex-direction:column;gap:6px">' +
    slices.map((s) => '<span><span class="dot" style="background:' + s.color + '"></span>' + esc(s.name) + ' · ' + money0(s.value) + '</span>').join('') +
    '</div></div>' + alert + '</section>' +
    '<section class="card"><h2>Income vs spending — last 6 months</h2><div class="chart-wrap">' + trendBars(TREND, 480, 240) + '</div>' +
    '<p class="legend"><span><span class="dot" style="background:#14532d"></span>Income</span><span><span class="dot" style="background:#d97706"></span>Spending</span></p>' +
    '<p class="small muted">November spending is the highest of the half-year, driven by rent week and the field trip — still $210 under the month&rsquo;s plan.</p></section>' +
    '</div>' +
    '<div class="grid cols-2" style="margin-top:16px">' +
    '<section class="card"><h2>Bills coming up</h2>' +
    due.map((b) => '<div class="kv"><span>' + esc(b.name) + ' · due ' + shortDate(b.due) + '</span><b>' + money(b.amount) + '</b></div>').join('') +
    '<p class="small"><a href="#/bills">See all bills &rarr;</a></p></section>' +
    '<section class="card"><h2>Recent transactions</h2><table><tbody>' + transactionRows(recent, null) + '</tbody></table>' +
    '<p class="small"><a href="#/transactions">See all transactions &rarr;</a></p></section>' +
    '</div>';
}

export function transactionsPage() {
  const cats = CATEGORIES.filter((c) => c.name !== 'Income').map((c) => c.name);
  return '<div class="page-head"><h1>Transactions</h1><p class="lede">Every dollar in and out, newest first. Add one and the whole site updates.</p></div>' +
    '<section class="card" style="margin-bottom:16px"><h2>Add a transaction</h2>' +
    '<form id="add-tx" class="form-grid">' +
    '<label>Date<input type="date" name="date" value="2026-11-27" required></label>' +
    '<label>Description<input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>' +
    '<label>Category<select name="category">' + cats.map((c) => '<option>' + c + '</option>').join('') + '<option>Income</option></select></label>' +
    '<label>Amount ($) <input type="number" name="amount" step="0.01" min="0.01" placeholder="42.50" required></label>' +
    '<label>Type<select name="kind"><option value="spend">Spending</option><option value="income">Income</option></select></label>' +
    '<div><button class="btn" type="submit">Add transaction</button></div>' +
    '</form></section>' +
    '<section class="card"><h2>All transactions</h2>' +
    '<div class="toolbar"><input type="search" id="tx-search" placeholder="Search descriptions…" aria-label="Search descriptions">' +
    '<select id="tx-filter" aria-label="Filter by category"><option value="">All categories</option>' +
    cats.map((c) => '<option>' + c + '</option>').join('') + '<option>Income</option></select>' +
    '<span class="muted small" id="tx-count"></span></div>' +
    '<div style="overflow-x:auto"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>' +
    '<tbody id="tx-body"></tbody></table></div></section>';
}

export function budgetPage() {
  const byCat = spentByCategory();
  const planned = plannedTotal();
  const spent = totalSpent();
  const rows = state.budgets.map((b) => {
    const spentCat = byCat[b.category] || 0;
    const pct = b.planned > 0 ? (spentCat / b.planned) * 100 : 0;
    const diff = b.planned - spentCat;
    const diffText = diff >= 0 ? money(diff) + ' left' : money(-diff) + ' over';
    return '<div class="bill-row"><div style="flex:1;min-width:220px"><div class="bar-row"><strong>' + esc(b.category) + '</strong><span>' + money(spentCat) + ' of ' + money(b.planned) + ' · ' + diffText + '</span></div>' +
      progressBar(pct, diff < 0) + '</div>' +
      '<label class="small muted">Monthly budget $ <input type="number" data-budget="' + esc(b.category) + '" value="' + b.planned + '" min="0" step="10" style="width:90px;padding:6px 8px;border:1px solid #c9c2ab;border-radius:8px"> ' +
      '<button type="button" class="btn ghost small" data-save-budget="' + esc(b.category) + '">Save</button></label></div>';
  }).join('');
  return '<div class="page-head"><h1>Budget — November</h1><p class="lede">A plan for every category. Change a number and the month re-plans itself.</p></div>' +
    '<div class="grid cols-3" style="margin-bottom:16px">' +
    '<div class="card stat"><div class="label">Planned</div><div class="value">' + money(planned) + '</div><p class="sub">Across 9 categories</p></div>' +
    '<div class="card stat"><div class="label">Spent so far</div><div class="value">' + money(spent) + '</div><p class="sub">' + (spent / planned * 100).toFixed(0) + '% of the plan</p></div>' +
    '<div class="card stat good"><div class="label">Under plan</div><div class="value">' + money(planned - spent) + '</div><p class="sub">Room for the last days of the month</p></div>' +
    '</div>' +
    '<section class="card"><h2>Categories</h2>' + rows +
    '<p class="small muted" style="margin-top:12px">Tip: dining out is the only category over its plan this month — $16 over. A takeaway less next week brings it back.</p></section>';
}

export function billsPage() {
  const due = billsDue();
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const rows = state.bills.map((b, i) => {
    const pill = b.paid ? '<span class="pill paid">Paid</span>' : '<span class="pill due">Due ' + shortDate(b.due) + '</span>';
    return '<div class="bill-row"><div><div class="bill-name">' + esc(b.name) + '</div>' +
      '<div class="bill-meta">Due ' + shortDate(b.due) + ' · ' + money(b.amount) + '</div></div>' +
      '<div style="display:flex;gap:10px;align-items:center">' + pill +
      '<button type="button" class="btn ghost small" data-bill="' + i + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></div></div>';
  }).join('');
  return '<div class="page-head"><h1>Bills</h1><p class="lede">Recurring household bills, due dates and what is still to pay.</p></div>' +
    '<div class="grid cols-3" style="margin-bottom:16px">' +
    '<div class="card stat"><div class="label">Bills this month</div><div class="value">' + money(billsMonthlyTotal()) + '</div><p class="sub">' + state.bills.length + ' recurring bills</p></div>' +
    '<div class="card stat good"><div class="label">Already paid</div><div class="value">' + money(paidTotal) + '</div><p class="sub">' + state.bills.filter((b) => b.paid).length + ' of ' + state.bills.length + ' bills</p></div>' +
    '<div class="card stat warn"><div class="label">Still to pay</div><div class="value">' + money(dueTotal) + '</div><p class="sub">' + due.length + ' bills left in November</p></div>' +
    '</div>' +
    '<section class="card"><h2>All bills</h2>' + rows + '</section>';
}

export function goalsPage() {
  const cards = state.goals.map((g, i) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    return '<section class="card"><h2>' + esc(g.name) + '</h2><p class="muted">' + esc(g.note) + '</p>' +
      '<div class="goal-amount">' + money0(g.saved) + ' <span class="muted small">of ' + money0(g.target) + ' · ' + pct.toFixed(0) + '%</span></div>' +
      progressBar(pct, false) +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
      [25, 50, 100].map((a) => '<button type="button" class="btn ghost small" data-goal="' + i + '" data-amount="' + a + '">+ $' + a + '</button>').join('') +
      '</div></section>';
  }).join('');
  return '<div class="page-head"><h1>Savings goals</h1><p class="lede">What the family is saving for — and how close each goal is.</p></div>' +
    '<div class="grid cols-3">' + cards + '</div>' +
    '<section class="card" style="margin-top:16px"><h2>Add a goal</h2>' +
    '<form id="add-goal" class="form-grid">' +
    '<label>Goal name<input type="text" name="name" placeholder="e.g. New bikes" required maxlength="60"></label>' +
    '<label>Target ($) <input type="number" name="target" step="10" min="10" placeholder="800" required></label>' +
    '<label>Note<input type="text" name="note" placeholder="Why this goal matters" maxlength="120"></label>' +
    '<div><button class="btn" type="submit">Add goal</button></div>' +
    '</form></section>';
}

export function reportsPage() {
  const byCat = spentByCategory();
  const spent = totalSpent();
  const rows = Object.entries(byCat)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => '<tr><td><span class="dot" style="background:' + categoryColor(name) + '"></span> ' + esc(name) + '</td>' +
      '<td class="num">' + money(value) + '</td><td class="num">' + (value / spent * 100).toFixed(1) + '%</td></tr>')
    .join('');
  const biggest = [...state.transactions]
    .filter((t) => t.amount < 0)
    .sort((a, b) => a.amount - b.amount)
    .slice(0, 5)
    .map((t) => '<div class="kv"><span>' + esc(t.desc) + ' · ' + shortDate(t.date) + '</span><b>' + money(-t.amount) + '</b></div>')
    .join('');
  const income = totalIncome();
  return '<div class="page-head"><h1>Reports — November</h1><p class="lede">Six months of income against spending, and where November&rsquo;s money went.</p></div>' +
    '<section class="card" style="margin-bottom:16px"><h2>Income vs spending</h2><div class="chart-wrap">' + trendBars(TREND, 720, 260) + '</div>' +
    '<p class="legend"><span><span class="dot" style="background:#14532d"></span>Income</span><span><span class="dot" style="background:#d97706"></span>Spending</span></p></section>' +
    '<div class="grid cols-2">' +
    '<section class="card"><h2>Spending by category</h2><table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
    '<section class="card"><h2>Biggest single costs</h2>' + biggest +
    '<h2 style="margin-top:18px">What the numbers say</h2>' +
    '<p>Housing is the biggest share at ' + (byCat['Housing'] / spent * 100).toFixed(0) + '% of spending — rent is fixed, so the family&rsquo;s room to save sits in groceries, dining and shopping.</p>' +
    '<p>Income of ' + money(income) + ' against spending of ' + money(spent) + ' leaves ' + money(income - spent) + ' unspent, and the $520 savings plan runs at ' + savingsRate().toFixed(1) + '% of income.</p>' +
    '<p>November is the most expensive month of the last six, yet still ' + money(plannedTotal() - spent) + ' under its plan.</p></section>' +
    '</div>';
}

export function wirePage(route, rerender) {
  if (route === 'transactions') {
    const form = document.getElementById('add-tx');
    const search = document.getElementById('tx-search');
    const filter = document.getElementById('tx-filter');
    const body = document.getElementById('tx-body');
    const count = document.getElementById('tx-count');
    const draw = () => {
      const q = (search.value || '').toLowerCase();
      const cat = filter.value;
      const list = state.transactions.filter((t) => {
        if (cat && t.category !== cat) return false;
        if (q && !t.desc.toLowerCase().includes(q)) return false;
        return true;
      });
      body.innerHTML = transactionRows(list, (i) => state.transactions.indexOf(list[i]));
      count.textContent = list.length + ' of ' + state.transactions.length + ' transactions';
      body.querySelectorAll('[data-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          deleteTransaction(Number(btn.getAttribute('data-del')));
          draw();
          rerender();
        });
      });
    };
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const kind = data.get('kind');
      const amount = Math.abs(Number(data.get('amount')));
      addTransaction({
        date: data.get('date'),
        desc: String(data.get('desc')).trim(),
        category: data.get('category'),
        amount: kind === 'income' ? amount : -amount,
      });
      rerender();
    });
    search.addEventListener('input', draw);
    filter.addEventListener('change', draw);
    draw();
  }
  if (route === 'budget') {
    document.querySelectorAll('[data-save-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-save-budget');
        const input = document.querySelector('[data-budget="' + cat + '"]');
        const value = Number(input.value);
        if (Number.isFinite(value) && value >= 0) {
          setBudget(cat, value);
          rerender();
        }
      });
    });
  }
  if (route === 'bills') {
    document.querySelectorAll('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBill(Number(btn.getAttribute('data-bill')));
        rerender();
      });
    });
  }
  if (route === 'goals') {
    document.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        contributeGoal(Number(btn.getAttribute('data-goal')), Number(btn.getAttribute('data-amount')));
        rerender();
      });
    });
    const form = document.getElementById('add-goal');
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      addGoal({
        name: String(data.get('name')).trim(),
        saved: 0,
        target: Number(data.get('target')),
        note: String(data.get('note')).trim() || 'A new goal for the family.',
      });
      rerender();
    });
  }
}
