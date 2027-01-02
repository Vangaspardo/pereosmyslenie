(() => {
  'use strict';
  const id = 'G-4XPS2DC5JG';
  if (!/^G-[A-Z0-9]+$/.test(id) || window.__journalGa || location.hostname !== 'vangaspardo.github.io' || !location.pathname.startsWith('/pereosmyslenie/')) return;
  window.__journalGa = true;
  const key='journal.analytics.v1', path=location.pathname;
  const read=()=>{ try{return localStorage.getItem(key)}catch{return 'no'} };
  const style=document.createElement('style');
  style.textContent='.jga{position:fixed;z-index:99998;bottom:8px;left:8px;max-width:min(420px,calc(100vw - 20px));padding:14px;background:#102339;color:#fff;box-sizing:border-box;border:1px solid #d7b977;border-radius:12px;font:15px/1.45 system-ui;text-align:left}.jga button{background:#fff;color:#102339;border:0;border-radius:6px;font:inherit;padding:7px;margin:6px 5px 0 0;cursor:pointer}.jga a{color:#ffdf98}.jga[hidden]{display:none}.jga-toggle{display:block;margin:14px auto;padding:6px 12px;font:13px system-ui;color:#17324d;background:#fff;border:1px solid #8899aa;border-radius:6px;cursor:pointer}@media(max-width:540px){.jga{padding:9px;font:14px/1.28 system-ui;max-height:45vh;overflow:auto}.jga button{min-height:44px;min-width:42%}}@media print{.jga,.jga-toggle{display:none}}';
  document.head.append(style);
  const panel=document.createElement('aside'),toggle=document.createElement('button');
  toggle.className='jga-toggle';toggle.textContent='Аналитика · Վերլուծություն';
  panel.className='jga';
  panel.innerHTML='Google Analytics · Разрешить cookies для статистики чтения? Выбор можно изменить внизу.<br>Թույլատրե՞լ քուքիներ ընթերցման վիճակագրության համար։ Ընտրությունը փոխեք ներքևում։<br><a target="_blank" rel="noopener noreferrer" href="/pereosmyslenie/privacy.html">Подробнее · Մանրամասն</a><br><button>Да · Այո</button><button>Нет · Ոչ</button>';
  document.body.append(toggle,panel);panel.hidden=!!read();
  toggle.onclick=()=>{panel.hidden=false;panel.querySelector('button').focus()};
  let active=false;
  function choose(allow){
    try{localStorage.setItem(key,allow?'yes':'no')}catch{}
    panel.hidden=true;
    if(allow) start();
    else if(active){
      window['ga-disable-'+id]=true;
      for(const c of document.cookie.split(';')){
        const k=c.split('=')[0].trim();
        if(k.startsWith('journal_ga'))document.cookie=k+'=; Max-Age=0; path=/pereosmyslenie/';
      }
      location.reload();
    }
  }
  panel.children[panel.children.length-2].onclick=()=>choose(true);
  panel.lastElementChild.onclick=()=>choose(false);
  window.addEventListener('storage',e=>{if(e.key===key&&active&&e.newValue!=='yes')location.reload()});
  function start(){
    if(active||navigator.globalPrivacyControl===true)return;
    active=true;
    window.dataLayer=window.dataLayer||[];
    function tag(){window.dataLayer.push(arguments)}
    // GTM configures the GA4 destination. Set privacy options before it starts.
    tag('set',{cookie_prefix:'journal',cookie_path:'/pereosmyslenie/',cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id=GTM-MKGSGFK9';document.head.append(script);
    const event=(name,fields={})=>tag('event',name,fields);
    let last='',chapter='',timer;
    function route(){
      const hash=location.hash.match(/^#(?:n|v)([1-9]\d*)(?:-(c\d+|toc))?$/);
      const issue=path.match(/\/(\d{3})\//)?.[1] || (path.includes('/read/') && hash ? hash[1].padStart(3,'0'):'');
      if(issue&&issue!==last){last=issue;event('issue_open',{issue_number:issue})}
      if(hash&&hash[2]?.startsWith('c')&&chapter!==location.hash)event('chapter_open',{issue_number:issue,chapter_id:hash[2]});
      chapter=location.hash;
    }
    route();window.addEventListener('hashchange',route);
    if(path.includes('/library/'))event(/\/\d+\.html$/.test(path)?'library_article_open':'library_open');
    const q=document.querySelector('input[type=search]');
    if(q)q.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(q.value.trim())event('journal_search',{results_count:document.querySelectorAll('article').length})},900)});
    if(/\/library\/\d+\.html$/.test(path)||path.includes('/read/')){
      const seen=new Set(); let manual=false;
      for(const type of ['wheel','touchmove','keydown'])window.addEventListener(type,e=>{
        if(e.isTrusted && (type!=='keydown'||['ArrowDown','PageDown','End',' '].includes(e.key)))manual=true;
      },{passive:true});
      window.addEventListener('hashchange',()=>{manual=false});
      window.addEventListener('scroll',()=>{
        if(!manual)return;
        const h=document.documentElement.scrollHeight;
        if(h<=innerHeight)return;
        for(const n of [50,90])if((scrollY+innerHeight)*100/h>=n&&!seen.has(last+n)){seen.add(last+n);event('article_read_'+n,{issue_number:last})}
      },{passive:true});
    }
  }
  if(read()==='yes')start();
})();
