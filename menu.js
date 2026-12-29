const MENU = [
  { category: 'Cà phê', name: 'Cà phê đen', price: 20000 },
  { category: 'Cà phê', name: 'Cà phê sữa', price: 25000 },
  { category: 'Trà', name: 'Trà đào', price: 30000 },
  { category: 'Trà', name: 'Trà chanh', price: 22000 },
  { category: 'Bánh', name: 'Bánh croissant', price: 28000 },
  { category: 'Bánh', name: 'Bánh flan', price: 18000 },
];

const formatPrice = (value) => value.toLocaleString('vi-VN') + ' đ';

function renderMenu(items) {
  const menu = document.getElementById('menu');
  menu.replaceChildren();
  if (items.length === 0) {
    menu.textContent = 'Chưa có món nào.';
    return;
  }
  for (const category of new Set(items.map((item) => item.category))) {
    const heading = document.createElement('h3');
    heading.textContent = category;
    const list = document.createElement('ul');
    for (const item of items.filter((i) => i.category === category)) {
      const row = document.createElement('li');
      row.dataset.price = item.price;
      const name = document.createElement('span');
      name.textContent = item.name;
      const price = document.createElement('span');
      price.textContent = formatPrice(item.price);
      row.append(name, price);
      list.append(row);
    }
    menu.append(heading, list);
  }
}

renderMenu(MENU);
