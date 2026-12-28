const el=id=>document.getElementById(id), num=el('num'), view=el('view'), sheet=el('sheet');
pages.forEach((_,i)=>num.add(new Option('Стр. '+(i+1)+' из '+pages.length,i+1)));
function show(){
 const p=Math.min(pages.length,Math.max(1,parseInt(location.hash.slice(2))||1));
 const [ratio,links]=pages[p-1];num.value=p;el('back').disabled=p===1;el('next').disabled=p===pages.length;
 sheet.style.aspectRatio=ratio;el('scan').src='p'+p+'.webp';el('scan').alt=document.title+' · страница '+p;
 el('links').replaceChildren();
 for(const [href,x,y,w,h] of links){
 const a=document.createElement('a');a.href=href;a.title=href.startsWith('#')?'Страница '+href.slice(2):href;
 if(!href.startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}
 a.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';el('links').append(a)}
 view.scrollLeft=0;if(location.hash)el('bar')?.scrollIntoView();
}
document.querySelector('.bar').id='bar';
num.onchange=()=>location.hash='p'+num.value;
el('back').onclick=()=>location.hash='p'+(+num.value-1);
el('next').onclick=()=>location.hash='p'+(+num.value+1);
el('zoom').onclick=()=>el('zoom').textContent=sheet.classList.toggle('large')?'−':'＋';
window.onhashchange=show;window.onkeydown=e=>{if(e.target===num)return;if(e.key==='ArrowLeft')el('back').click();if(e.key==='ArrowRight')el('next').click()};show();
