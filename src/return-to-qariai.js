/* Way back to QariAI. Shown only when Khatti was opened from the QariAI app:
 * ?from=qariai (QariAI 1.42+), or the Custom Tab referrer android-app://app.qari.ai (older QariAI builds).
 * The flag lives in sessionStorage, so it lasts for this visit only and never touches saved progress.
 * Tapping it on Android reopens QariAI's existing task (singleTask) right where the user left it. */
(()=>{
 const PKG='app.qari.ai',KEY='khatti.from',PLAY='https://play.google.com/store/apps/details?id='+PKG,WEB='https://qariai.app/';
 let fromQari=false;
 try{
  const url=new URL(location.href);
  if(url.searchParams.get('from')==='qariai'){
   sessionStorage.setItem(KEY,'qariai');
   url.searchParams.delete('from');
   history.replaceState(history.state,'',url.pathname+(url.search.length>1?url.search:'')+url.hash);
  }else if(/^android-app:\/\/app\.qari\.ai\/?$/.test(document.referrer))sessionStorage.setItem(KEY,'qariai');
  fromQari=sessionStorage.getItem(KEY)==='qariai';
 }catch{}
 if(!fromQari)return;
 const android=/Android/i.test(navigator.userAgent);
 const intentUrl='intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package='+PKG+';S.browser_fallback_url='+encodeURIComponent(PLAY)+';end';
 const label=()=>document.documentElement.lang==='ar'?'العودة إلى QariAI':'Back to QariAI';
 const back=()=>{
  try{window.dispatchEvent(new Event('harf:flush-progress'));}catch{}
  if(android){location.href=chip.dataset.returnQariai;return;}
  if(window.opener){window.close();setTimeout(()=>{location.href=WEB;},250);return;}
  location.href=WEB;
 };
 const chip=document.createElement('button');
 chip.type='button';chip.className='kq-back';chip.dataset.returnQariai=android?intentUrl:WEB;
 chip.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>QariAI</span>';
 const sync=()=>chip.setAttribute('aria-label',label());sync();
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
 chip.addEventListener('click',back);
 const style=document.createElement('style');
 style.textContent='.kq-bar{display:flex;align-items:center;padding:max(6px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));background:transparent}.kq-back{display:inline-flex;align-items:center;gap:4px;min-height:40px;padding:0 14px 0 8px;border:1px solid #d8c9a3;border-radius:999px;background:#fffaf0;color:#125454;font:600 14px/1 system-ui,sans-serif;letter-spacing:.01em;cursor:pointer;-webkit-tap-highlight-color:transparent}.kq-back:active{background:#f3ead4}.kq-back:focus-visible{outline:3px solid #125454;outline-offset:2px}[dir=rtl] .kq-back svg{transform:scaleX(-1)}.kq-back span{unicode-bidi:isolate}';
 const bar=document.createElement('div');bar.className='kq-bar';bar.append(chip);
 document.head.append(style);document.body.prepend(bar);
})();
