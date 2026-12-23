function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
const grid=document.getElementById('portfolio-grid');
for(const p of portfolioProjects){
 const card=node('article','workCard'), frame=node('div','workFrame');
 const src=p.localImage || (p.social?'assets/social-post-design.webp':null);
 if(src){
  const img=node('img'); img.alt=p.displayTitle; img.src=src; img.loading=p.id<6?'eager':'lazy'; frame.append(img);
 }else frame.append(node('strong','',p.displayTitle));
 const action=node('a','workAction',(p.social?'View gallery':'View live project')+' ↗');
 {action.href=p.href;action.target='_blank';action.rel='noopener noreferrer'}
 action.setAttribute('aria-label',action.textContent+' '+p.displayTitle);
 card.append(frame,node('span','workTag',(p.tags?.length?p.tags:[p.category]).slice(0,2).join(', ')),node('h2','',p.displayTitle),action);
 grid.append(card);
}
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>{const isOpen=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(isOpen));nav.classList.toggle('open',isOpen);menu.textContent=isOpen?'×':'☰';});document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='☰';}});document.getElementById('year').textContent=new Date().getFullYear();
