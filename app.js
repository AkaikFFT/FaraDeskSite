const textNodes = [...document.querySelectorAll('[data-en]')];
textNodes.forEach(el => {el.dataset.ru=el.textContent;});
const repository='https://github.com/AkaikFFT/Faradesk';
const platforms={
 linux:{
  label:'UBUNTU GNOME WAYLAND',shellRu:'Терминал',shellEn:'Terminal',ru:'Ubuntu GNOME Wayland',en:'Ubuntu GNOME Wayland',
  guide:'Linux-GNOME.md',cmd:'bash start.sh',
  noteRu:'Запусти из распакованной папки в собственном сеансе GNOME Wayland. При необходимости установщик предложит системные зависимости с подтверждением. Не запускай сервер от root.',
  noteEn:'Run from the extracted folder in your own GNOME Wayland session. The launcher offers dependency installation with confirmation if needed. Do not run the server as root.'
 },
 windows:{
  label:'WINDOWS 10 / 11 · X64',shellRu:'PowerShell',shellEn:'PowerShell',ru:'Windows x64',en:'Windows x64',
  guide:'Windows.md',cmd:'.\\start-windows.bat',
  noteRu:'Скачай Windows-x64 portable ZIP и распакуй целиком (не удаляй runtime). Python и зависимости уже внутри; открой start-windows.bat двойным кликом или выполни команду в обычном PowerShell, не WSL и не от администратора. После подключения подтверди сеанс Y в локальном терминале. Реальная ОС не проверена.',
  noteEn:'Download the portable Windows-x64 ZIP and extract it completely (keep runtime). Python and dependencies are included; double-click start-windows.bat or run this command in regular PowerShell, not WSL or as Administrator. After pairing, approve the session with Y in the local terminal. Real Windows has not been verified.'
 },
 mac:{
  label:'MACOS · INTEL / APPLE SILICON',shellRu:'Терминал',shellEn:'Terminal',ru:'macOS',en:'macOS',
  guide:'macOS.md',cmd:'bash start-macos.sh',
  noteRu:'Выбери macOS-arm64 (Apple Silicon) или macOS-x86_64 (Intel), распакуй целиком. Python и зависимости включены. Запусти start-macos.command двойным кликом или указанную команду; предоставь Screen Recording и Accessibility в системных настройках, подтверди сеанс Y + Enter. Сборки не нотарифицированы Apple, не отключай защиту. Реальная ОС не проверена.',
  noteEn:'Choose macOS-arm64 (Apple Silicon) or macOS-x86_64 (Intel), and extract the complete archive. Python and dependencies are included. Double-click start-macos.command or use the command shown; grant Screen Recording and Accessibility in System Settings, then approve with Y + Enter. Builds are not Apple-notarized; do not disable security. Real macOS has not been verified.'
 },
 hypr:{
  label:'LINUX HYPRLAND · WAYLAND',shellRu:'Терминал',shellEn:'Terminal',ru:'Linux Hyprland',en:'Linux Hyprland',
  guide:'Linux-Hyprland.md',cmd:'bash start-hyprland.sh',
  noteRu:'Нужны XDG ScreenCast Portal для Hyprland, PipeWire/GStreamer, python-evdev, один активный монитор и явно предоставленный пользователю доступ к /dev/uinput. Лаунчер проверяет зависимости; не запускай сервер от root и не открывай устройство всем. Подтверди ввод Y + Enter и выбери монитор в портале. Реальный Hyprland не проверен.',
  noteEn:'Requires Hyprland XDG ScreenCast Portal, PipeWire/GStreamer, python-evdev, one enabled monitor and explicitly granted user access to /dev/uinput. The launcher checks dependencies. Do not run as root or open the device to everyone. Approve input with Y + Enter and select the monitor in the portal. Real Hyprland has not been verified.'
 }
};
let language='ru', selected='linux';
function setPlatform(p){selected=p; const v=platforms[p]; document.querySelectorAll('.platform').forEach(el=>{const active=el.dataset.platform===p;el.classList.toggle('active',active);el.setAttribute('aria-selected',String(active));});document.getElementById('platform-label').textContent=v.label;document.getElementById('install-head').textContent=v[language];document.getElementById('shell-label').textContent=language==='ru'?v.shellRu:v.shellEn;document.getElementById('command').textContent=v.cmd;document.getElementById('platform-note').textContent=language==='ru'?v.noteRu:v.noteEn;document.getElementById('download').href=repository;document.getElementById('platform-guide').href=repository+'/blob/main/docs/quickstart/'+v.guide;}
function setLanguage(code){language=code;document.documentElement.lang=code;document.querySelector('.top nav').setAttribute('aria-label',code==='ru'?'Навигация':'Navigation');document.querySelector('.langs').setAttribute('aria-label',code==='ru'?'Язык':'Language');document.getElementById('security-link').href=repository+(code==='ru'?'#безопасность':'#security');textNodes.forEach(el=>el.textContent=el.dataset[code]);document.querySelectorAll('.lang').forEach(el=>{const active=el.dataset.lang===code;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});setPlatform(selected);}
document.querySelectorAll('.lang').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));document.querySelectorAll('.platform').forEach(el=>el.addEventListener('click',()=>setPlatform(el.dataset.platform)));
document.getElementById('copy').addEventListener('click',async()=>{const btn=document.getElementById('copy');try{await navigator.clipboard.writeText(platforms[selected].cmd);btn.textContent=language==='ru'?'Скопировано':'Copied';setTimeout(()=>btn.textContent=btn.dataset[language],1800);}catch{const range=document.createRange();range.selectNodeContents(document.getElementById('command'));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent=language==='ru'?'Выделено':'Selected';setTimeout(()=>btn.textContent=btn.dataset[language],1800);}});setLanguage('ru');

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
