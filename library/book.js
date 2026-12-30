function remember(k,v){try{localStorage.setItem('journal.'+k,v)}catch{}}
function preference(k){try{return localStorage.getItem('journal.'+k)}catch{return null}}
const lang=(new URLSearchParams(location.search).get('lang')||preference('language'))==='hy'?'hy':'ru'
function set(l){
 const block=[...document.querySelectorAll('article [id]')].find(x=>x.getBoundingClientRect().bottom>0)
 const y=block?.getBoundingClientRect().top
 document.documentElement.lang=l
 document.querySelectorAll('button[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l))
 document.querySelectorAll('a[href*=".html"]').forEach(a=>{if(!a.classList.contains('journal'))a.search='?lang='+l})
 if(block&&y<100)scrollBy(0,block.getBoundingClientRect().top-y)
}
set(lang)
document.querySelectorAll('button[data-l]').forEach(b=>b.onclick=()=>{set(b.dataset.l);remember("language",b.dataset.l);try{if(location.protocol!=='file:')history.replaceState(null,'','?lang='+b.dataset.l+location.hash)}catch{}})
const bar=document.querySelector('progress')
if(bar){if(innerWidth<=850)document.querySelector('details').open=false
addEventListener('scroll',()=>bar.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))}

if(bar){
 const article=document.querySelector('article')
 let size=parseFloat(getComputedStyle(article).fontSize)
 if(preference('theme')==='night')document.body.classList.add('night')
 const themeButton=document.querySelector('#theme')
 function updateTheme(){themeButton.setAttribute('aria-pressed',String(document.body.classList.contains('night')))}
 updateTheme()
 const saved=Number(preference('font'))
 if(saved>=16&&saved<=31){size=saved;article.style.fontSize=size+'px'}
 function resize(d){size=Math.min(31,Math.max(16,size+d));remember('font',size);article.style.fontSize=size+'px'}
 document.querySelector('#less').onclick=()=>resize(-2)
 document.querySelector('#more').onclick=()=>resize(2)
 document.querySelector('#theme').onclick=()=>{remember('theme',document.body.classList.toggle('night')?'night':'day');updateTheme()}
 document.querySelector('#print').onclick=()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');window.print()}
}
