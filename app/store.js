// HomeLedger store — one source of truth for every figure on the site.
// Loads the seed data, keeps edits in localStorage, and derives every total
// from the transactions, so the dashboard, budget and reports always agree.

import { TRANSACTIONS, BUDGETS, BILLS, GOALS, SAVINGS_PLAN } from './data.js';

const KEY = 'homeledger-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch (err) {
    return null;
  }
}

export const state = loadState() || {
  transactions: clone(TRANSACTIONS),
  budgets: clone(BUDGETS),
  bills: clone(BILLS),
  goals: clone(GOALS),
};

export function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    // Private mode or full storage: the site still works for this visit.
  }
}

export function resetState() {
  state.transactions = clone(TRANSACTIONS);
  state.budgets = clone(BUDGETS);
  state.bills = clone(BILLS);
  state.goals = clone(GOALS);
  saveState();
}

export function money(amount) {
  const sign = amount < 0 ? '-' : '';
  return sign + '$' + Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function money0(amount) {
  const sign = amount < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(amount)).toLocaleString('en-US');
}

export function totalIncome() {
  return state.transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum - t.amount, 0);
}

export function spentByCategory() {
  const out = {};
  for (const t of state.transactions) {
    if (t.amount >= 0 || t.category === 'Income') continue;
    out[t.category] = (out[t.category] || 0) - t.amount;
  }
  return out;
}

export function plannedTotal() {
  return state.budgets.reduce((sum, b) => sum + b.planned, 0);
}

export function billsDue() {
  return state.bills.filter((b) => !b.paid);
}

export function billsMonthlyTotal() {
  return state.bills.reduce((sum, b) => sum + b.amount, 0);
}

export function savingsRate() {
  const income = totalIncome();
  return income > 0 ? (SAVINGS_PLAN / income) * 100 : 0;
}

export function addTransaction(tx) {
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  saveState();
}

export function deleteTransaction(index) {
  state.transactions.splice(index, 1);
  saveState();
}

export function setBudget(category, planned) {
  const row = state.budgets.find((b) => b.category === category);
  if (row) row.planned = planned;
  saveState();
}

export function toggleBill(index) {
  state.bills[index].paid = !state.bills[index].paid;
  saveState();
}

export function contributeGoal(index, amount) {
  state.goals[index].saved += amount;
  saveState();
}

export function addGoal(goal) {
  state.goals.push(goal);
  saveState();
}
