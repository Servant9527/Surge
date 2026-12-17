// 网络面板合集：IP送中+IP信息+网络信息+网络接口信息，一个面板显示
let POLICY = "落地";
try { if (typeof $argument !== "undefined" && $argument) POLICY = String($argument).trim(); } catch (e) {}
if (POLICY.indexOf("{{{") !== -1) POLICY = "落地";
function flag(cc){ if(!cc) return ""; if(cc.toUpperCase()=="TW") cc="CN"; return String.fromCodePoint(...cc.toUpperCase().split("").map(c=>127397+c.charCodeAt())); }
function opts(url){ const o={url:url,"auto-redirect":false,timeout:10}; if(POLICY) o.policy=POLICY; return o; }
let google="检测中", icon="❓", info=null, done=0;
function render(){
  if(++done<2) return;
  const lines=[];
  lines.push(info?`🌐 出口IP：${info.query}`:"🌐 出口IP：获取失败");
  if(info){
    lines.push(`🖥️ ISP：${info.isp}`);
    lines.push(`#️⃣ ASN：${info.as}`);
    lines.push(`📍 定位：${flag(info.countryCode)}${info.country} ${info.city}`);
    lines.push(`🕗 时区：${info.timezone}  🪙 ${info.currency}`);
  }
  lines.push(`${icon} 谷歌送中（${POLICY}组）：${google}`);
  try{
    if(typeof $network!=="undefined"){
      if($network.wifi&&$network.wifi.ssid) lines.push(`📶 WiFi：${$network.wifi.ssid}`);
      if($network.v4&&$network.v4.primaryAddress) lines.push(`🏠 本地IPv4：${$network.v4.primaryAddress}`);
      if($network.v6&&$network.v6.primaryAddress) lines.push(`🏠 本地IPv6：${$network.v6.primaryAddress}`);
    }
  }catch(e){}
  $done({title:"网络面板合集",content:lines.join("\n"),icon:"globe.asia.australia","icon-color":google.indexOf("送中")!==-1&&google.indexOf("未")==-1?"#ff3b30":"#34c759"});
}
$httpClient.get(opts("https://www.google.com/"),function(err,res){
  if(err){google="检测失败";icon="❓";}
  else if(res.status===302){google="已送中（跳香港）";icon="🔴";}
  else{google="未送中";icon="🟢";}
  render();
});
$httpClient.get(opts("http://ip-api.com/json/?fields=8450015&lang=zh-CN"),function(err,res,data){
  try{ info=JSON.parse(data); }catch(e){}
  render();
});
