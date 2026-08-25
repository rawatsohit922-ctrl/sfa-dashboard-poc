const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT || 3000);
const root = path.join(__dirname, 'public');
const data = {
  updatedAt: '2026-08-25T09:30:00+05:30',
  facilities: [
    { facility: 'Gurgaon', revenue: 3288900, visits: 591, patients: 684, achievement: 112, conversion: 38, status: 'On track' },
    { facility: 'Kanpur', revenue: 578418, visits: 1031, patients: 463, achievement: 91, conversion: 29, status: 'Watch' },
    { facility: 'Panchkula', revenue: 2113688, visits: 417, patients: 721, achievement: 106, conversion: 36, status: 'On track' },
    { facility: 'Patna', revenue: 649976, visits: 1130, patients: 550, achievement: 97, conversion: 32, status: 'Watch' }
  ],
  specialties: [
    { specialty: 'Cardiology', activity: 88 }, { specialty: 'Critical care', activity: 64 },
    { specialty: 'Intervention', activity: 49 }, { specialty: 'Electrophysiology', activity: 36 },
    { specialty: 'Non-invasive', activity: 24 }
  ]
};
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

http.createServer((req, res) => {
  if (req.url === '/api/dashboard') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify(data));
  }
  const relative = req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
  const target = path.resolve(root, relative);
  if (!target.startsWith(path.resolve(root))) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(target, (error, file) => {
    if (error) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
    res.end(file);
  });
}).listen(port, () => console.log(`SFA dashboard running at http://localhost:${port}`));
