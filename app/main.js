// HomeLedger boot — hash router and first render.
// Routes: #/ dashboard, #/transactions, #/budget, #/bills, #/goals, #/reports.
// Unknown hashes fall back to the dashboard. The footer "Reset demo data"
// button restores the seed figures and re-renders the current page.

import { resetState } from './store.js';
import {
  dashboardPage, transactionsPage, budgetPage,
  billsPage, goalsPage, reportsPage, wirePage,
} from './views.js';

const PAGES = {
  '': dashboardPage,
  transactions: transactionsPage,
  budget: budgetPage,
  bills: billsPage,
  goals: goalsPage,
  reports: reportsPage,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(PAGES, hash) ? hash : '';
}

function render() {
  const route = currentRoute();
  const view = document.getElementById('view');
  view.innerHTML = PAGES[route]();
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const name = link.getAttribute('data-nav');
    link.classList.toggle('active', (route === '' && name === 'dashboard') || name === route);
  });
  wirePage(route, render);
  window.scrollTo(0, 0);
}

document.getElementById('reset-demo').addEventListener('click', () => {
  resetState();
  render();
});

window.addEventListener('hashchange', render);
render();
