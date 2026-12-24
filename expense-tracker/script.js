const $ = (id) => document.getElementById(id);
const KEY = 'transactions';
const fields = ['description', 'amount', 'type', 'category', 'date'];
let editingId = null;

// Read saved data; fall back to an empty list if it is missing or damaged
const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch { return []; }
};
let transactions = load();

const save = () => localStorage.setItem(KEY, JSON.stringify(transactions));
const money = (value, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(value);
const total = (type) =>
  transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);
// Round to paise to avoid floating point errors such as -0.00
const balance = () => Math.round((total('Income') - total('Expense')) * 100) / 100 || 0;

const element = (tag, text, className = '') => {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
};

const button = (text, label, onClick) => {
  const node = element('button', text);
  node.type = 'button';
  node.setAttribute('aria-label', label);
  node.addEventListener('click', onClick);
  return node;
};

const listItem = ({ id, description, amount, type, category, date }) => {
  const item = element('li', '', type.toLowerCase());
  item.append(
    element('span', `${description} (${category}, ${date})`),
    element('strong', `${type === 'Income' ? '+' : '−'}${money(amount)}`, type === 'Income' ? 'in' : 'out'),
    button('Edit', `Edit ${description}`, () => startEdit(id)),
    button('Delete', `Delete ${description}`, () => remove(id))
  );
  return item;
};

const renderChart = () => {
  const sums = {};
  transactions.filter((t) => t.type === 'Expense')
    .forEach(({ category, amount }) => { sums[category] = (sums[category] || 0) + amount; });
  const max = Math.max(...Object.values(sums));
  const rows = Object.entries(sums).flatMap(([name, sum]) => {
    const bar = element('div', '', 'bar');
    bar.style.width = `${(sum / max) * 100}%`;
    return [element('p', `${name}: ${money(sum)}`), bar];
  });
  $('chart').replaceChildren(...(rows.length ? rows : [element('p', 'No expenses yet.')]));
};

const render = () => {
  $('income').textContent = money(total('Income'));
  $('expense').textContent = money(total('Expense'));
  $('balance').textContent = money(balance());
  $('converted').textContent = '';
  const filter = $('filter').value;
  const shown = transactions.filter((t) => filter === 'All' || t.type === filter);
  $('list').replaceChildren(...shown.map(listItem));
  $('empty').hidden = shown.length > 0;
  $('empty').textContent = transactions.length
    ? `No ${filter.toLowerCase()} transactions.`
    : 'No transactions yet. Add your first one!';
  renderChart();
};

const showError = (id, message) => {
  $(id).setAttribute('aria-invalid', Boolean(message));
  $(id).parentElement.querySelector('small').textContent = message;
};

const validate = () => fields.map((id) => {
  const value = $(id).value.trim();
  let message = value ? '' : `Please enter the ${id}.`;
  if (id === 'amount' && !(Number(value) >= 0.01)) message = 'Enter a positive number.';
  showError(id, message);
  return !message;
}).every(Boolean);

const resetForm = () => {
  editingId = null;
  $('form').reset();
  fields.forEach((id) => showError(id, ''));
  $('form-title').textContent = 'Add transaction';
  $('save').textContent = 'Add';
  $('cancel').hidden = true;
};

const startEdit = (id) => {
  resetForm();
  const found = transactions.find((t) => t.id === id);
  fields.forEach((field) => { $(field).value = found[field]; });
  editingId = id;
  $('form-title').textContent = 'Edit transaction';
  $('save').textContent = 'Update';
  $('cancel').hidden = false;
  $('description').focus();
};

const remove = (id) => {
  transactions = transactions.filter((t) => t.id !== id);
  if (editingId === id) resetForm();
  save();
  render();
};

$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validate()) return;
  const entry = Object.fromEntries(fields.map((id) => [id, $(id).value.trim()]));
  entry.amount = Math.round(Number(entry.amount) * 100) / 100;
  entry.id = editingId ?? Date.now();
  transactions = editingId
    ? transactions.map((t) => (t.id === editingId ? entry : t))
    : [...transactions, entry];
  save();
  resetForm();
  render();
});

$('export').addEventListener('click', () => {
  // Quote every value and stop spreadsheet apps reading text as a formula
  const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
  const rows = [fields, ...transactions.map((t) => fields.map((f) => t[f]))];
  const csv = rows.map((row) => row.map(cell).join(',')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
  link.download = 'transactions.csv';
  link.click();
  URL.revokeObjectURL(link.href);
});

$('convert').addEventListener('click', async () => {
  const currency = $('currency').value;
  $('converted').textContent = 'Loading...';
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/INR');
    if (!response.ok) throw new Error('Request failed');
    const { rates } = await response.json();
    $('converted').textContent = money(balance() * rates[currency], currency);
  } catch {
    $('converted').textContent = 'Could not get the exchange rate. Check your internet.';
  }
});

const setTheme = (dark) => {
  document.documentElement.classList.toggle('dark', dark);
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode';
};
$('theme').addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  setTheme(dark);
});

$('cancel').addEventListener('click', resetForm);
$('filter').addEventListener('change', render);
setTheme(localStorage.getItem('theme') === 'dark');
render();
