import './style.css';

/* ------------------------------------------------------------------
   Hari's Biryanis — the only JavaScript on the site.
   The "Pre-order" buttons open a joke receipt. Nothing is ordered,
   stored or sent anywhere.
------------------------------------------------------------------- */

const dialog = document.getElementById('order-dialog');
const triggers = document.querySelectorAll('[data-preorder]');

const outcomes = [
  {
    title: 'Order received!',
    message:
      "Thank you. Your pre-order has been sent straight to Hari's stomach. It sends its regards.",
    items: [
      ["1 × Hari's Signature Hyderabadi", '£6'],
      ['Patience', 'Free'],
    ],
    total: '£6 (imaginary)',
    status: 'Already eaten by Hari.',
  },
  {
    title: 'Sold out!',
    message:
      'The biryani is gone. Hari is gone. All that remains is the smell and a faint feeling of loss.',
    items: [
      ['0 × Biryani', '£0'],
      ['A memory of steam', 'Priceless'],
    ],
    total: '£0 (still imaginary)',
    status: 'Please try again next Winterfest.',
  },
  {
    title: 'Pre-order noted.',
    message:
      'Hari has read your order and laughed affectionately. Payment is accepted in compliments only.',
    items: [
      ['1 × Biryani for One (feeds three)', '£7'],
      ['1 × Raita, the Loyal Sidekick', '£1'],
    ],
    total: '£8 (imaginary)',
    status: "Reserved under the name 'Legend'.",
  },
  {
    title: 'Order confirmed*',
    message:
      '*Terms and conditions apply. The terms: there is no biryani left. The conditions: Hari ate it.',
    items: [
      ['1 × The Emergency Biryani', '£8'],
      ['Your hopes', 'Free'],
    ],
    total: '£8 (imaginary)',
    status: 'Inside Hari. Again.',
  },
];

let orderIndex = 0;
let hasOrdered = false;

function renderOutcome(outcome) {
  dialog.querySelector('[data-order-title]').textContent = outcome.title;
  dialog.querySelector('[data-order-message]').textContent = outcome.message;
  dialog.querySelector('[data-order-status]').textContent = outcome.status;
  dialog.querySelector('[data-order-total]').textContent = outcome.total;

  const list = dialog.querySelector('[data-order-items]');
  list.replaceChildren(
    ...outcome.items.map(([name, price]) => {
      const row = document.createElement('div');
      const label = document.createElement('span');
      const value = document.createElement('span');
      label.textContent = name;
      value.textContent = price;
      row.append(label, value);
      return row;
    })
  );

  dialog.querySelector('[data-order-again]').textContent = hasOrdered
    ? 'Order again (still a joke)'
    : 'Try again anyway';
}

function openOrder() {
  if (!dialog) return;

  if (typeof dialog.showModal !== 'function') {
    // Very old browsers: fall back to a plain alert.
    const outcome = outcomes[orderIndex % outcomes.length];
    window.alert(`${outcome.title} ${outcome.message}`);
    orderIndex += 1;
    return;
  }

  renderOutcome(outcomes[orderIndex % outcomes.length]);
  hasOrdered = true;
  orderIndex += 1;

  if (!dialog.open) dialog.showModal();
}

triggers.forEach((button) => {
  button.addEventListener('click', openOrder);
});

if (dialog) {
  dialog.querySelector('[data-order-again]').addEventListener('click', () => {
    renderOutcome(outcomes[orderIndex % outcomes.length]);
    orderIndex += 1;
  });

  dialog.querySelector('[data-order-close]').addEventListener('click', () => {
    dialog.close();
  });

  // Click on the backdrop closes the dialog.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
