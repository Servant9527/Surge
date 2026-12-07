// BiliLive.CDN - 把 B 站直播的海外线路（ov/ovb）切到国内线路（cn）
// 实测结论：
//  - 直播流地址形如 d1--{ov|cn}-gotcha{N}[b].bilivideo.com，token 绑集群号 N，
//    同号的 ov/ovb/cn/cnb 通用；只换 host（ov→cn，同集群号），查询串原样不动，签名不失效。
//  - 点播那套 upos 节点对直播一律 403，不能用。
//  - cn 备线（cnb）很多集群不存在，所以只改第一条地址，其余留作备用；
//    万一某房间的 cn 不存在，播放器会回落到原来的 ov 备用地址。
// 2026-12-08

var LIVE_HOST_RE = /^((?:[a-z0-9]+--)?)(ov|cn)-gotcha(\d+)(b?)(\.[a-z0-9.-]+)$/i;

function toCN(host) {
  var m = LIVE_HOST_RE.exec(host);
  if (!m) return host;
  if (m[2].toLowerCase() === "cn") return host;
  // ov / ovb 一律改成 cn（不带 b，cnb 很多集群不存在）
  return m[1] + "cn-gotcha" + m[3] + m[5];
}

// 只换 host 部分，其余（协议、路径、查询串）原样不动
function rewriteHost(s) {
  var m = /^((?:https?:\/\/)?)([a-z0-9.-]+)([\/?#].*)?$/.exec(s);
  if (!m) return s;
  var nh = toCN(m[2]);
  if (nh === m[2]) return s;
  return m[1] + nh + (m[3] || "");
}

var body = $response.body;
try {
  var obj = JSON.parse(body);
  var data = obj && obj.data;
  var changed = false;
  if (data) {
    // v1 格式（网页 + 旧版 App）：data.durl[].url，只改第一条
    if (Array.isArray(data.durl) && data.durl.length > 0) {
      var first = data.durl[0];
      if (first && typeof first.url === "string") {
        var nu = rewriteHost(first.url);
        if (nu !== first.url) { first.url = nu; changed = true; }
      }
    }
    // v2 格式（新版 App）：data.playurl_info.playurl.stream[].format[].codec[].url_info[].host
    var pi = data.playurl_info && data.playurl_info.playurl;
    if (pi && Array.isArray(pi.stream)) {
      outer:
      for (var i = 0; i < pi.stream.length; i++) {
        var st = pi.stream[i];
        if (!st || !Array.isArray(st.format)) continue;
        for (var j = 0; j < st.format.length; j++) {
          var fm = st.format[j];
          if (!fm || !Array.isArray(fm.codec)) continue;
          for (var k = 0; k < fm.codec.length; k++) {
            var cd = fm.codec[k];
            if (!cd || !Array.isArray(cd.url_info) || cd.url_info.length === 0) continue;
            var u0 = cd.url_info[0];
            if (u0 && typeof u0.host === "string") {
              var nh2 = rewriteHost(u0.host);
              if (nh2 !== u0.host) { u0.host = nh2; changed = true; }
            }
            break outer;
          }
        }
      }
    }
  }
  if (changed) body = JSON.stringify(obj);
} catch (e) {
  // 解析失败：原样返回，绝不破坏播放
}
$done({ body: body });
