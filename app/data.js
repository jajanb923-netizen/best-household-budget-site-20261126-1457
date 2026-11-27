// HomeLedger seed data — the Alvarez household, November 2026.
// Every figure on the site derives from these rows, so the dashboard, the
// budget page and the reports always agree. Amounts are US dollars;
// spending is negative, income is positive.

export const MONTH = 'November 2026';
export const TODAY = 'Thu 27 Nov 2026';
export const HOUSEHOLD = 'Alvarez family — 2 adults, 2 kids';

export const CATEGORIES = [
  { name: 'Housing', color: '#14532d' },
  { name: 'Groceries', color: '#2f9e44' },
  { name: 'Transport', color: '#1971c2' },
  { name: 'Utilities', color: '#f08c00' },
  { name: 'Dining out', color: '#e03131' },
  { name: 'Kids & school', color: '#7048e8' },
  { name: 'Health', color: '#0ca678' },
  { name: 'Entertainment', color: '#e8590c' },
  { name: 'Shopping', color: '#ae3ec9' },
  { name: 'Income', color: '#2b8a3e' },
];

export const BUDGETS = [
  { category: 'Housing', planned: 1450 },
  { category: 'Groceries', planned: 650 },
  { category: 'Transport', planned: 420 },
  { category: 'Utilities', planned: 240 },
  { category: 'Dining out', planned: 230 },
  { category: 'Kids & school', planned: 350 },
  { category: 'Health', planned: 180 },
  { category: 'Entertainment', planned: 200 },
  { category: 'Shopping', planned: 250 },
];

export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Salary — Marina Alvarez', category: 'Income', amount: 3400.0 },
  { date: '2026-11-01', desc: 'Monthly rent', category: 'Housing', amount: -1450.0 },
  { date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'Groceries', amount: -148.2 },
  { date: '2026-11-02', desc: 'School lunches', category: 'Kids & school', amount: -120.0 },
  { date: '2026-11-03', desc: 'Shell fuel', category: 'Transport', amount: -52.0 },
  { date: '2026-11-03', desc: 'Streaming subscription', category: 'Entertainment', amount: -32.0 },
  { date: '2026-11-04', desc: 'Pizzeria night', category: 'Dining out', amount: -42.0 },
  { date: '2026-11-05', desc: 'Bus pass (monthly)', category: 'Transport', amount: -89.0 },
  { date: '2026-11-05', desc: 'Pharmacy', category: 'Health', amount: -46.0 },
  { date: '2026-11-06', desc: 'GreenMart top-up', category: 'Groceries', amount: -96.4 },
  { date: '2026-11-06', desc: "Kids' clothes", category: 'Shopping', amount: -89.0 },
  { date: '2026-11-07', desc: 'Sushi takeaway', category: 'Dining out', amount: -38.0 },
  { date: '2026-11-08', desc: 'Shell fuel', category: 'Transport', amount: -48.0 },
  { date: '2026-11-08', desc: 'Movie night', category: 'Entertainment', amount: -54.0 },
  { date: '2026-11-09', desc: 'Farmers market', category: 'Groceries', amount: -122.75 },
  { date: '2026-11-09', desc: 'School books', category: 'Kids & school', amount: -86.0 },
  { date: '2026-11-10', desc: 'Family brunch', category: 'Dining out', amount: -56.0 },
  { date: '2026-11-11', desc: 'Parking — downtown', category: 'Transport', amount: -32.0 },
  { date: '2026-11-12', desc: 'Electric bill', category: 'Utilities', amount: -96.4 },
  { date: '2026-11-13', desc: 'Rideshare to airport', category: 'Transport', amount: -24.0 },
  { date: '2026-11-13', desc: 'Household goods', category: 'Shopping', amount: -74.0 },
  { date: '2026-11-13', desc: 'Dentist copay', category: 'Health', amount: -65.0 },
  { date: '2026-11-14', desc: 'GreenMart weekly shop', category: 'Groceries', amount: -84.1 },
  { date: '2026-11-14', desc: 'Soccer club fee', category: 'Kids & school', amount: -64.0 },
  { date: '2026-11-15', desc: 'Salary — Tom Alvarez', category: 'Income', amount: 1450.0 },
  { date: '2026-11-15', desc: 'Internet', category: 'Utilities', amount: -58.0 },
  { date: '2026-11-15', desc: 'Board game', category: 'Entertainment', amount: -38.0 },
  { date: '2026-11-16', desc: 'Burger joint', category: 'Dining out', amount: -29.0 },
  { date: '2026-11-17', desc: 'Shell fuel', category: 'Transport', amount: -55.0 },
  { date: '2026-11-18', desc: 'Water bill', category: 'Utilities', amount: -41.2 },
  { date: '2026-11-19', desc: 'Car wash', category: 'Transport', amount: -18.0 },
  { date: '2026-11-19', desc: 'Vitamins', category: 'Health', amount: -37.0 },
  { date: '2026-11-20', desc: 'Freelance design — Marina', category: 'Income', amount: 390.0 },
  { date: '2026-11-20', desc: 'GreenMart weekly shop', category: 'Groceries', amount: -103.55 },
  { date: '2026-11-21', desc: 'Thai takeaway', category: 'Dining out', amount: -47.0 },
  { date: '2026-11-21', desc: 'Mobile plan', category: 'Utilities', amount: -22.4 },
  { date: '2026-11-22', desc: 'Rideshare home', category: 'Transport', amount: -31.0 },
  { date: '2026-11-22', desc: 'Concert tickets', category: 'Entertainment', amount: -52.0 },
  { date: '2026-11-23', desc: 'Field trip', category: 'Kids & school', amount: -42.0 },
  { date: '2026-11-24', desc: 'Coffee & pastries', category: 'Dining out', amount: -34.0 },
  { date: '2026-11-25', desc: 'Corner store', category: 'Groceries', amount: -57.0 },
  { date: '2026-11-25', desc: 'Birthday gift', category: 'Shopping', amount: -51.0 },
  { date: '2026-11-26', desc: 'Rideshare to school', category: 'Transport', amount: -35.0 },
];

export const BILLS = [
  { name: 'Rent', amount: 1450.0, due: '2026-11-01', paid: true },
  { name: 'Electric', amount: 96.4, due: '2026-11-12', paid: true },
  { name: 'Internet', amount: 58.0, due: '2026-11-15', paid: true },
  { name: 'Water', amount: 41.2, due: '2026-11-18', paid: true },
  { name: 'Mobile plan', amount: 22.4, due: '2026-11-21', paid: true },
  { name: 'Car insurance', amount: 112.0, due: '2026-11-28', paid: false },
  { name: 'Streaming', amount: 32.0, due: '2026-11-30', paid: false },
  { name: 'Gym', amount: 45.0, due: '2026-12-02', paid: false },
];

export const GOALS = [
  { name: 'Emergency fund', saved: 4350, target: 6000, note: 'Six months of essentials, for the unexpected.' },
  { name: 'Summer trip to the coast', saved: 940, target: 1800, note: 'A week by the sea in July, kids included.' },
  { name: 'New living-room sofa', saved: 360, target: 1200, note: 'The old one has earned its retirement.' },
];

export const TREND = [
  { month: 'Jun', income: 5120, spending: 3420 },
  { month: 'Jul', income: 5180, spending: 3580 },
  { month: 'Aug', income: 5240, spending: 3490 },
  { month: 'Sep', income: 5090, spending: 3710 },
  { month: 'Oct', income: 5210, spending: 3650 },
  { month: 'Nov', income: 5240, spending: 3760 },
];

export const SAVINGS_PLAN = 520;
