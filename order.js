// Adds a quantity box to every dish and keeps the total up to date.
const total = document.getElementById('total');

function updateTotal() {
  let sum = 0;
  for (const input of document.querySelectorAll('#menu input')) {
    const quantity = Math.max(0, Math.floor(Number(input.value) || 0));
    sum += quantity * Number(input.closest('li').dataset.price);
  }
  total.textContent = formatPrice(sum);
}

for (const row of document.querySelectorAll('#menu li')) {
  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.step = '1';
  input.value = '0';
  input.inputMode = 'numeric';
  input.setAttribute('aria-label', 'Số lượng ' + row.firstElementChild.textContent);
  row.append(input);
}

document.getElementById('menu').addEventListener('input', updateTotal);
updateTotal();
