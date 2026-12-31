const API = 'http://localhost:4000';

async function load() {
  const appointments = await (await fetch(`${API}/appointments/pending`)).json();
  const list = document.getElementById('list');
  list.replaceChildren(...appointments.map((a) => {
    const item = document.createElement('li');
    item.textContent = `${a.customer} - ${a.time} `;
    for (const [label, action] of [['Duyệt', 'confirm'], ['Từ chối', 'reject']]) {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = async () => {
        await fetch(`${API}/appointments/${a.id}/${action}`, { method: 'POST' });
        await load();
      };
      item.append(button);
    }
    return item;
  }));
}

load();
