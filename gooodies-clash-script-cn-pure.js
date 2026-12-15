// Gooodies 跨區順暢看 Windows Clash Meta 全域擴充腳本 (我在中國 · 純淨版)
function main(config) {
  if (!config || typeof config !== "object") return config;
  const groupNames = ["Gooodies-Proxy","Gooodies-Global","Gooodies-TW"];
  const newRules = ["DOMAIN,cdn.gooodies.bid,DIRECT","DOMAIN-SUFFIX,gooodies.bid,Gooodies-Proxy","DOMAIN-SUFFIX,cdn.hinet.net,Gooodies-TW","DOMAIN-SUFFIX,ofiii.com,Gooodies-TW","DOMAIN-SUFFIX,litv.tv,Gooodies-TW","DOMAIN-SUFFIX,4gtv.tv,Gooodies-TW","DOMAIN-SUFFIX,ptsplus.tv,Gooodies-TW","DOMAIN-SUFFIX,eltaott.tv,Gooodies-TW","DOMAIN-SUFFIX,myvideo.net.tw,Gooodies-TW","DOMAIN-SUFFIX,hop.com.tw,Gooodies-TW","DOMAIN-SUFFIX,dalitv.com.tw,Gooodies-TW","DOMAIN-SUFFIX,fltvshow.com.tw,Gooodies-TW","DOMAIN,hamivideo.hinet.net,Gooodies-TW","DOMAIN,fa0c43a43680425aa5f8bd53044e0e94.mediatailor.ap-southeast-1.amazonaws.com,Gooodies-TW","DOMAIN,ofissaifreepc.akamaized.net,Gooodies-TW","DOMAIN,kbro-cds.akamaized.net,Gooodies-TW","DOMAIN,live-1-twm.akamaized.net,Gooodies-TW","DOMAIN,tv.fltvshow.com.tw,Gooodies-TW","DOMAIN,www.dalitv.com.tw,Gooodies-TW","DOMAIN,5cac63a7bf69d.streamlock.net,Gooodies-TW","DOMAIN-SUFFIX,skycdp.com,Gooodies-Global","DOMAIN-SUFFIX,amagi.tv,Gooodies-Global","DOMAIN-SUFFIX,cbsnews.com,Gooodies-Global","DOMAIN-SUFFIX,fast.nbcuni.com,Gooodies-Global","DOMAIN-SUFFIX,thehlive.com,Gooodies-Global","DOMAIN-SUFFIX,ftven.fr,Gooodies-Global","DOMAIN-SUFFIX,franceinfo.fr,Gooodies-Global","DOMAIN-SUFFIX,sky.com,Gooodies-Global","DOMAIN-SUFFIX,tvb.com,Gooodies-Global","DOMAIN-SUFFIX,i9.ee,Gooodies-Global","DOMAIN,prd-vcache.edge-global.akamai.tvb.com,Gooodies-Global","DOMAIN,vs-hls-push-ww-live.akamaized.net,Gooodies-Global","DOMAIN,66e4bbba.wurl.com,Gooodies-Global","DOMAIN,d2e1asnsl7br7b.cloudfront.net,Gooodies-Global","DOMAIN,n24-cdn-live-ybc.ntv.co.jp,Gooodies-Global","DOMAIN,0b73ace69ebb45eaa249bb87837cb958.mediatailor.us-west-2.amazonaws.com,Gooodies-Global","DOMAIN,freqsyndlin.redbull.com,Gooodies-Global","DOMAIN,cbsn-us.cbsnstream.cbsnews.com,Gooodies-Global","DOMAIN,live-hls-web-aje-gcp.thehlive.com,Gooodies-Global","DOMAIN-SUFFIX,cctv.cn,DIRECT","DOMAIN-SUFFIX,cctv.com,DIRECT","DOMAIN-SUFFIX,cntv.cn,DIRECT","DOMAIN-SUFFIX,cntv.com,DIRECT","DOMAIN-SUFFIX,citvc.com,DIRECT","DOMAIN-SUFFIX,yangshipin.cn,DIRECT"];
  const ruleSet = new Set(newRules);
  const names = Array.isArray(config.proxies) ? config.proxies.map((p) => p && p.name).filter(Boolean) : [];
  const providerNames = config["proxy-providers"] && typeof config["proxy-providers"] === "object" ? Object.keys(config["proxy-providers"]) : [];
  const newGroups = groupNames.map((name) => {
    const g = { name, type: "select", proxies: ["DIRECT", ...names] };
    if (providerNames.length) g.use = providerNames;
    else if (!names.length) g["include-all"] = true;
    return g;
  });
  const existingGroups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  config["proxy-groups"] = [...newGroups, ...existingGroups.filter((g) => g && !groupNames.includes(g.name))];
  const existingRules = Array.isArray(config.rules) ? config.rules : [];
  config.rules = [...newRules, ...existingRules.filter((r) => !ruleSet.has(r))];
  return config;
}
