window.I18N={"gcp": {"en": {"_title": "GCP Inspection Checklist — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "Inspection Readiness · GCP / NMPA", "hero_title": "GCP Inspection Checklist", "hero_desc": "A practical, source-backed readiness checklist mapped to public GCP and NMPA inspection themes. Tick items as you verify them — progress is saved in your browser.", "hero_btn": "Open Checklist", "hero_print": "Print / Save PDF", "disclaimer": "Educational tool mapped to public GCP / NMPA inspection themes. It is not a regulatory ruling — always follow current laws, the protocol and your SOPs.", "reset": "Reset all ticks", "progress0": "0 / 0 checked", "foot_note": "Dedicated to subject safety and data integrity.", "foot_home": "Organization Home ↑", "nav_personnel": "Personnel & Training", "nav_ethics": "Ethics & Consent", "nav_protocol": "Protocol Compliance", "nav_investigational_product": "Investigational Product", "nav_data": "Data & Records", "nav_safety": "Safety Reporting", "nav_files": "Essential Documents & Filing"}, "zh": {"_title": "GCP 核查准备清单 — C.A.R.E.", "org_name": "C.A.R.E.", "badge": "核查准备 · GCP / NMPA", "hero_title": "GCP 核查准备清单", "hero_desc": "依据公开 GCP 与 NMPA 核查主题整理的实用准备清单。核查一项勾选一项——进度保存在浏览器中。", "hero_btn": "打开清单", "hero_print": "打印 / 存为 PDF", "disclaimer": "面向公众 GCP / NMPA 核查主题的教育性工具，非监管裁定；请始终遵循现行法规、方案与内部 SOP。", "reset": "重置所有勾选", "progress0": "0 / 0 已核查", "foot_note": "致力于受试者安全与数据完整性。", "foot_home": "组织主页 ↑", "nav_personnel": "人员与培训", "nav_ethics": "伦理与知情同意", "nav_protocol": "方案遵循", "nav_investigational_product": "试验用药品", "nav_data": "数据与记录", "nav_safety": "安全性报告", "nav_files": "必备文件与归档"}}};

(function(){
  var PAGE=document.body.getAttribute('data-page')||'home';
  var D=(window.I18N||{})[PAGE]||{};
  function cur(){return localStorage.getItem('site-lang')||'en';}
  function setLang(lang){
    if(lang!=='en'&&lang!=='zh')lang='en';
    localStorage.setItem('site-lang',lang);
    document.documentElement.setAttribute('lang',lang==='zh'?'zh-CN':'en');
    document.querySelectorAll('.lang-switch button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-lang')===lang)});
    var d=D[lang]||{};
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(d[k]!==undefined){
        if(el.getAttribute('data-i18n-html')==='1'){el.innerHTML=d[k]}
        else{el.textContent=d[k]}
      }
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function(el){
      var k=el.getAttribute('data-i18n-title');
      if(d[k]!==undefined){el.setAttribute('title',d[k])}
    });
    if(d._title){document.title=d._title}
    if(PAGE==='home' && typeof window.restartTyped==='function'){window.restartTyped(d._typed||[])}
  }
  window.setLang=setLang;
  document.addEventListener('DOMContentLoaded',function(){setLang(cur())});
})();
