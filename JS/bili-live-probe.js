try {
  const body = $response.body || "";
  const hosts = [...new Set((body.match(/[a-z0-9\-\.]+\.bilivideo\.com/gi) || []))];
  const cdns = [...new Set((body.match(/(?:cn|ov)-gotcha[0-9a-z]*/gi) || []))];
  console.log("BILI-LIVE-PROBE hosts=" + hosts.join(",") + " cdns=" + cdns.join(",") + " len=" + body.length);
  $notification.post("B站直播探针", hosts.join(", ") || "无 bilivideo 域名", "cdn: " + (cdns.join(", ") || "无"));
} catch (e) { console.log("BILI-LIVE-PROBE err " + e); }
$done({});
