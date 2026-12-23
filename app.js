const textNodes = [...document.querySelectorAll('[data-en]')];
textNodes.forEach(el => {el.dataset.ru=el.textContent;});
const repository='https://github.com/AkaikFFT/Faradesk';
const platforms={linux:{label:'UBUNTU GNOME WAYLAND',suffix:'Linux',shell:'Terminal',ru:'Установка на Linux',en:'Install on Linux',noteRu:'Запусти команды из распакованной папки в обычном терминале.',noteEn:'Run these commands in a regular terminal from the extracted folder.',cmd:'sudo apt install python3-gi gir1.2-gstreamer-1.0 \\\n  gstreamer1.0-pipewire gstreamer1.0-plugins-base \\\n  gstreamer1.0-plugins-good xdg-desktop-portal xdg-desktop-portal-gnome\nbash start.sh'},windows:{label:'WINDOWS 10 / 11',suffix:'Windows',shell:'PowerShell',ru:'Установка на Windows',en:'Install on Windows',noteRu:'Установи Python 3.10+ и открой обычный PowerShell. Экспериментальный адаптер: реальный Windows ещё не проверен.',noteEn:'Install Python 3.10+ and use regular PowerShell. Experimental adapter, not yet tested on real Windows.',cmd:'py -3 -m venv .venv\n.venv\\Scripts\\python.exe -m pip install -r requirements-native.txt\n.\\start-windows.bat'},mac:{label:'MACOS',suffix:'macOS',shell:'Terminal',ru:'Установка на macOS',en:'Install on macOS',noteRu:'Разреши Screen Recording и Accessibility в системных настройках. Экспериментально, на реальном macOS не проверено.',noteEn:'Grant Screen Recording and Accessibility in System Settings. Experimental, not verified on real macOS.',cmd:'python3 -m venv .venv\n.venv/bin/python -m pip install -r requirements-native.txt\nbash start-macos.sh'}};
let language='ru', selected='linux';
function setPlatform(p){selected=p; const v=platforms[p]; document.querySelectorAll('.platform').forEach(el=>{const active=el.dataset.platform===p;el.classList.toggle('active',active);el.setAttribute('aria-selected',String(active));});document.getElementById('platform-label').textContent=v.label;document.getElementById('install-head').textContent=v[language];document.getElementById('shell-label').textContent=v.shell;document.getElementById('command').textContent=v.cmd;document.getElementById('platform-note').textContent=language==='ru'?v.noteRu:v.noteEn;document.getElementById('download').href=repository;}
function setLanguage(code){language=code;document.documentElement.lang=code;textNodes.forEach(el=>el.textContent=el.dataset[code]);document.querySelectorAll('.lang').forEach(el=>{const active=el.dataset.lang===code;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});setPlatform(selected);}
document.querySelectorAll('.lang').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));document.querySelectorAll('.platform').forEach(el=>el.addEventListener('click',()=>setPlatform(el.dataset.platform)));
document.getElementById('copy').addEventListener('click',async()=>{const btn=document.getElementById('copy');try{await navigator.clipboard.writeText(platforms[selected].cmd);btn.textContent=language==='ru'?'Скопировано':'Copied';setTimeout(()=>btn.textContent=btn.dataset[language],1800);}catch{const range=document.createRange();range.selectNodeContents(document.getElementById('command'));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent=language==='ru'?'Выделено':'Selected';setTimeout(()=>btn.textContent=btn.dataset[language],1800);}});setPlatform('linux');

// Decorative motion never intercepts clicks or replaces content.
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) {
  const petals=document.querySelector('.petals');
  if (petals) {
    for(let i=0;i<16;i++){
      const p=document.createElement('span');
      p.className='petal';
      p.style.setProperty('--x',((i*37+13)%101)+'%');
      p.style.setProperty('--size',(6+(i*7)%7+(i%3)*2)+'px');
      p.style.setProperty('--duration',(11+(i*7)%10)+'s');
      p.style.setProperty('--delay',(-i*1.63)+'s');
      p.style.setProperty('--drift',(-100-(i*41)%180)+'px');
      p.style.setProperty('--spin',(180+(i*129)%500)+'deg');
      petals.appendChild(p);
    }
  }
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },{threshold:.12});
    document.querySelectorAll('.section-heading,.feature-list,.install-layout,.steps,.security-copy,.end-inner,.author-card').forEach(el=>{
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }
}
