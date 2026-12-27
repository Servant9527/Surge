try {
  var body = $response.body || "";
  var urls = body.match(/https?:\/\/[^"\\ ]+/g) || [];
  var hosts = {};
  urls.forEach(function(u){ var m=u.match(/^https?:\/\/([^\/]+)/); if(m) hosts[m[1]]=(hosts[m[1]]||0)+1; });
  console.log("PLAYINFO len=" + body.length + " hosts=" + JSON.stringify(hosts));
  console.log("PLAYINFO head=" + body.slice(0,600).replace(/access_key=[^&"]+/g,"access_key=***"));
} catch(e){ console.log("PLAYINFO err=" + e); }
$done({});
