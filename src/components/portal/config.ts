export const portal = {
  enabled: true,
  sessionKey: "bloomessa-intro-seen-v1",
  seconds: 5,
  mobileSeconds: 3.5,
  timeout: 6900,
  stars: 54,
  compactStars: 24,
  impact: 1.03,
  turn: 3.56,
  edge: 3.87,
  enter: 5.38,
  end: 6.15,
  debug: process.env.NODE_ENV === "development",
};

// Runs before the first paint, only on document loads. Client-side transitions
// never arm the film. With scripting disabled all content is visible by default.
export const armIntro = `(()=>{
 const root=document.documentElement;
 const debug=${portal.debug}&&new URLSearchParams(location.search).has('intro');
 if(!${portal.enabled}||location.pathname!=='/'||location.hash||scrollY||
 performance.getEntriesByType('navigation')[0]?.type==='back_forward'||
 matchMedia('(prefers-reduced-motion: reduce)').matches||
 navigator.connection?.saveData||navigator.connection?.effectiveType?.includes('2g'))return;
 try{
 if(!debug&&sessionStorage.getItem('${portal.sessionKey}'))return;
 sessionStorage.setItem('${portal.sessionKey}','1');
 }catch{return}
 function exit(){
 delete root.dataset.arrival;
 clearTimeout(limit);
 window.removeEventListener('keydown',key,true);
 window.removeEventListener('click',click,true);
 window.removeEventListener('pagehide',exit);
 window.removeEventListener('bloomessa-dismiss',exit);
 window.dispatchEvent(new Event('bloomessa-enter'));
 }
 function click(e){if(e.target.closest?.('.skip-film'))exit()}
 function key(e){if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();exit()}}
 const limit=setTimeout(exit,${portal.timeout});
 window.addEventListener('keydown',key,true);
 window.addEventListener('click',click,true);
 window.addEventListener('pagehide',exit);
 window.addEventListener('bloomessa-dismiss',exit,{once:true});
 root.dataset.arrival='pending';
})()`;
