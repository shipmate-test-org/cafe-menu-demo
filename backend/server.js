const http = require('http');

const appointments = [
  { id: 1, customer: 'Lan', time: '09:00', status: 'pending' },
  { id: 2, customer: 'Mai', time: '10:30', status: 'pending' },
];
const statuses = { confirm: 'confirmed', reject: 'rejected' };

http.createServer((req, res) => {
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(body));
  };
  if (req.method === 'GET' && req.url === '/appointments/pending') {
    return send(200, appointments.filter((a) => a.status === 'pending'));
  }
  const match = req.url.match(/^\/appointments\/(\d+)\/(confirm|reject)$/);
  const found = match && appointments.find((a) => a.id === Number(match[1]) && a.status === 'pending');
  if (req.method === 'POST' && found) {
    found.status = statuses[match[2]];
    return send(200, found);
  }
  send(404, { error: 'not found' });
}).listen(4000);
