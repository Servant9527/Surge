const app = ($argument || 'tg').replace(/"/g,'');
const url = $request.url;
const m = url.match(/^https:\/\/t\.me\/(.+)$/);
if (m) {
  const path = m[1];
  let target;
  if (path.startsWith('+') || path.startsWith('joinchat/')) {
    target = app + '://join?invite=' + path.replace(/^\+/,'').replace(/^joinchat\//,'');
  } else if (path.startsWith('c/')) {
    target = app + '://privatepost?channel=' + path.split('/')[1] + '&post=' + (path.split('/')[2]||'');
  } else {
    const parts = path.split('/');
    target = app + '://resolve?domain=' + parts[0] + (parts[1] ? '&post=' + parts[1] : '');
  }
  $done({response:{status:302, headers:{Location:target}}});
} else $done({});
