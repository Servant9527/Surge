// kelee-bom.js — 给 kelee.one 的 .lpx 响应加 UTF-8 BOM，让 Safari 按 UTF-8 显示中文
const body = $response.body || '';
const headers = $response.headers || {};
Object.keys(headers).forEach(k => { if (k.toLowerCase() === 'content-type') delete headers[k]; });
headers['Content-Type'] = 'text/plain; charset=utf-8';
$done({ headers: headers, body: '\uFEFF' + body });
