'use strict';
// Static offline package: an authenticated, same-origin HTTPS backend would need to be attached
// before changing this flag to false. This package deliberately does not ask for server credentials.
window.RIFT_MOBILE_STATIC = true;
(() => {
  const status = document.getElementById('offlineStatus'), button=document.getElementById('pwaInstall');
  let installPrompt = null;
  function standalone(){return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;}
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt=e;
    if(!standalone())button.hidden=false;
  });
  button.addEventListener('click', async()=>{
    if(!installPrompt)return;
    const prompt=installPrompt;
    installPrompt=null;
    button.hidden=true;
    try{await prompt.prompt(); await prompt.userChoice;}catch{}
  });
  window.addEventListener('appinstalled', ()=>{installPrompt=null;button.hidden=true;});
  if(!window.isSecureContext || !('serviceWorker' in navigator)){
    status.textContent='Offline setup requires a secure HTTPS website.';
    return;
  }
  async function setup(){
    try{
      const registration = await navigator.serviceWorker.register('./sw.js',{scope:'./'});
      const ready=await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_,reject)=>setTimeout(()=>reject(new Error('Offline setup is taking longer than expected.')),60000))
      ]);
      // Wait for the service worker cache to be completely populated before promising offline play.
      if(!ready.active)throw new Error('The offline cache is still installing.');
      status.textContent='✓ Offline ready';
      status.classList.add('ready');
    }catch(err){
      status.textContent='Offline setup could not finish. Reopen with internet access.';
      status.classList.remove('ready');
    }
  }
  setup();
})();
