(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const me="gima-universe-state",Q={stars:0,starSources:[],unlockedSections:["welcome","hub"],secretPlanetDiscovered:!1,visitedSections:[],gamesCompleted:[],milestones:[]};let p=null,q=[];function T(){try{const e=localStorage.getItem(me);if(e){const a=JSON.parse(e);p={...Q,...a}}else p={...Q}}catch{p={...Q}}}function R(){try{localStorage.setItem(me,JSON.stringify(p))}catch{}}function Y(){q.forEach(e=>e(p))}function Be(){return p||T(),p}function N(){return p||T(),p}function be(e){return q.push(e),()=>{q=q.filter(a=>a!==e)}}function E(e,a){return p||T(),p.starSources.includes(a)?!1:(p.stars+=e,p.starSources.push(a),R(),Y(),He(),!0)}function ge(e){return p||T(),p.starSources.includes(e)}function Ce(e){p||T(),p.unlockedSections.includes(e)||(p.unlockedSections.push(e),R(),Y())}function M(e){p||T(),p.visitedSections.includes(e)||(p.visitedSections.push(e),R())}function P(e){p||T(),p.gamesCompleted.includes(e)||(p.gamesCompleted.push(e),R(),Y())}function je(){p||T(),p.secretPlanetDiscovered=!0,R(),Y()}function He(){[{threshold:10,id:"milestone-10"},{threshold:20,id:"milestone-20"},{threshold:30,id:"milestone-30"}].forEach(({threshold:a,id:t})=>{p.stars>=a&&!p.milestones.includes(t)&&(p.milestones.push(t),R(),Y())})}function O(e){return p||T(),p.gamesCompleted.includes(e)}let ee="",he=[];function Re(e){he.push(e),window.addEventListener("hashchange",se),se()}function se(){const e=window.location.hash.slice(1)||"welcome";e!==ee&&(ee=e,he.forEach(a=>a(e)))}function $(e){window.location.hash=e}function Ne(){return ee||window.location.hash.slice(1)||"welcome"}const xe=[{id:"birthday",label:"Birthday Core",icon:"🌟",angle:0},{id:"memory",label:"Memory Orbit",icon:"📸",angle:45},{id:"manhua",label:"Manhua Realm",icon:"📖",angle:90},{id:"arcade",label:"Arcade",icon:"🎮",angle:135},{id:"fm",label:"Gima FM",icon:"🎧",angle:180},{id:"messages",label:"Messages",icon:"💌",angle:225},{id:"home",label:"Home",icon:"🌍",angle:315}];function y(e){const a=document.getElementById("constellation-nav");a&&a.remove();const t=document.createElement("nav");t.id="constellation-nav",t.setAttribute("aria-label","Universe navigation"),t.className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none";const n=document.createElement("div");n.className="pointer-events-auto pb-4 pt-2 md:pb-6 md:pt-4 max-w-full",n.style.cssText="background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 70%, transparent 100%);";const s=window.innerWidth<768;n.innerHTML=s?Pe(e):Oe(e),t.appendChild(n),document.body.appendChild(t),t.querySelectorAll("[data-nav-btn]").forEach(i=>{i.addEventListener("click",r=>{r.preventDefault();const d=i.dataset.navBtn;$(d)})})}function ve(e,a){return e===a||e.startsWith(a+"/")}function Pe(e){return`
    <div class="flex items-start justify-start overflow-x-auto px-2 py-1 mx-auto gap-1 scrollbar-none" style="-ms-overflow-style:none; scrollbar-width:none;">
      ${xe.map(n=>{const s=ve(e,n.id);return`
      <button data-nav-btn="${n.id}" aria-label="${n.label}" aria-current="${s?"page":"false"}"
        class="flex flex-col items-center justify-center min-w-[3rem] px-1 py-1 transition-all duration-300 ${s?"scale-110":"opacity-60 hover:opacity-100"}">
        <span class="text-lg leading-none ${s?"drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]":""}">${n.icon}</span>
        <span class="text-[8px] leading-tight font-label-caps text-label-caps tracking-wider truncate mt-0.5">${n.label.split(" ")[0]}</span>
        ${s?'<span class="w-1 h-1 rounded-full bg-gold shadow-[0_0_6px_rgba(212,175,55,0.8)] mt-0.5"></span>':'<span class="h-[5px] mt-0.5"></span>'}
      </button>
    `}).join("")}
    </div>
  `}function Oe(e){return`
    <div class="flex items-center justify-center gap-2 px-6 max-w-4xl mx-auto">
      ${[...xe.slice(0,6),{id:"home",label:"Home",icon:"🌍",angle:315}].map(n=>{const s=ve(e,n.id);return`
      <button data-nav-btn="${n.id}" aria-label="${n.label}" aria-current="${s?"page":"false"}"
        class="group flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300 ${s?"bg-surface-container-high/80 shadow-glow-gold":"hover:bg-surface-container/60"}">
        <span class="text-lg transition-transform duration-300 group-hover:scale-110 ${s?"drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]":""}">${n.icon}</span>
        <span class="font-label-caps text-label-caps tracking-wider ${s?"text-gold":"text-on-surface-variant group-hover:text-on-surface"}">${n.label}</span>
        ${s?'<span class="w-1.5 h-1.5 rounded-full bg-gold shadow-glow-gold"></span>':""}
      </button>
    `}).join('<span class="w-px h-4 bg-white/10 mx-1"></span>')}
    </div>
  `}let V=null,ie=null;function ze(){const e=document.getElementById("star-badge-root");e&&(e.innerHTML=`
    <div id="star-badge" class="fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-sm border border-white/10 transition-all duration-300 opacity-0 pointer-events-none" aria-live="polite" aria-label="Birthday stars">
      <span class="text-gold text-sm">⭐</span>
      <span id="star-count" class="font-label-caps text-label-caps text-gold">0</span>
    </div>
    <div id="star-milestone" class="fixed inset-0 z-[110] flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-500">
      <div class="glass-card rounded-xl p-8 text-center max-w-sm mx-4 pointer-events-auto">
        <div class="text-4xl mb-4" id="milestone-icon">⭐</div>
        <h3 class="font-headline-md text-headline-md text-on-background mb-2" id="milestone-title"></h3>
        <p class="font-body-md text-body-md text-on-surface-variant mb-6" id="milestone-desc"></p>
        <button onclick="document.getElementById('star-milestone').style.opacity='0'" class="portal-btn bg-tertiary text-on-tertiary px-6 py-3">COLLECT</button>
      </div>
    </div>
  `,V=document.getElementById("star-badge"),re(),be(()=>re()))}function re(){const e=N();if(!V)return;const a=document.getElementById("star-count");a&&(a.textContent=e.stars),e.stars>0&&(V.classList.remove("opacity-0","pointer-events-none"),V.classList.add("opacity-100"))}function De(e){N();const t={"milestone-10":{icon:"🌟",title:"10 STARS!",desc:"A special memory has been unlocked in Memory Orbit."},"milestone-20":{icon:"💫",title:"20 STARS!",desc:"A hidden message has been revealed."},"milestone-30":{icon:"👑",title:"30 STARS!",desc:"You unlocked the final surprise!"}}[e];if(!t)return;const n=document.getElementById("star-milestone"),s=document.getElementById("milestone-icon"),i=document.getElementById("milestone-title"),r=document.getElementById("milestone-desc");n&&s&&i&&r&&(s.textContent=t.icon,i.textContent=t.title,r.textContent=t.desc,n.style.opacity="1",n.style.pointerEvents="auto",clearTimeout(ie),ie=setTimeout(()=>{n.style.opacity="0",n.style.pointerEvents="none"},5e3))}let m=null,H=[],k=0,A=!1,S=null,D=null;function _e(){D=document.getElementById("audio-player-root"),D&&Ue()}function Ye(e){H=e}function Ue(){D&&(D.innerHTML=`
    <div id="audio-player" class="fixed bottom-16 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg glass-card rounded-xl px-4 py-3 transition-all duration-500 opacity-0 translate-y-4 pointer-events-none" role="region" aria-label="Audio player">
      <div class="flex items-center gap-3 mb-2">
        <div id="ap-art" class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-lg flex-shrink-0">🎧</div>
        <div class="min-w-0 flex-1">
          <p id="ap-title" class="font-body-md text-body-md text-on-surface truncate">--</p>
          <p id="ap-artist" class="font-label-caps text-label-caps text-on-surface-variant truncate">--</p>
        </div>
        <div id="ap-visualizer" class="flex items-end gap-0.5 h-4 mx-2">
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.2s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.4s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.1s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.3s"></span>
        </div>
      </div>
      <div class="flex items-center gap-2 mb-2">
        <span id="ap-current" class="font-label-caps text-label-caps text-on-surface-variant w-10 text-right">0:00</span>
        <div id="ap-progress-wrap" class="flex-1 h-1 bg-surface-container-highest rounded-full cursor-pointer relative group" role="progressbar" aria-label="Seek">
          <div id="ap-progress" class="h-full bg-tertiary rounded-full relative" style="width:0%">
            <span class="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-tertiary opacity-0 group-hover:opacity-100 transition-opacity shadow-glow-tertiary"></span>
          </div>
        </div>
        <span id="ap-duration" class="font-label-caps text-label-caps text-on-surface-variant w-10">0:00</span>
      </div>
      <div class="flex items-center justify-center gap-4">
        <button id="ap-prev" aria-label="Previous track" class="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm">⏮</button>
        <button id="ap-play" aria-label="Play" class="w-10 h-10 rounded-full bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary hover:bg-tertiary/30 transition-colors text-lg">▶</button>
        <button id="ap-next" aria-label="Next track" class="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm">⏭</button>
      </div>
    </div>
  `)}function ye(){const e=document.getElementById("audio-player");e&&(e.classList.remove("opacity-0","translate-y-4","pointer-events-none"),e.classList.add("opacity-100","translate-y-0","pointer-events-auto"))}function _(e){if(!H.length||!D)return;k=e;const a=H[k];Fe(a),Ge(a.src),ye()}function Fe(e){const a=document.getElementById("ap-title"),t=document.getElementById("ap-artist");a&&(a.textContent=e.title),t&&(t.textContent=e.artist)}function Ge(e){var t,n,s;m&&(m.pause(),S&&clearInterval(S)),m=new Audio,m.src=e,m.preload="metadata",m.addEventListener("loadedmetadata",()=>{const i=document.getElementById("ap-duration");i&&(i.textContent=le(m.duration))}),m.addEventListener("timeupdate",()=>{const i=document.getElementById("ap-progress"),r=document.getElementById("ap-current");i&&m.duration&&(i.style.width=`${m.currentTime/m.duration*100}%`),r&&(r.textContent=le(m.currentTime))}),m.addEventListener("ended",()=>{k<H.length-1?_(k+1):(A=!1,X())}),m.addEventListener("error",()=>{k<H.length-1&&_(k+1)}),m.play().then(()=>{A=!0,X(),we()}).catch(()=>{A=!1,X()}),(t=document.getElementById("ap-play"))==null||t.addEventListener("click",We),(n=document.getElementById("ap-prev"))==null||n.addEventListener("click",qe),(s=document.getElementById("ap-next"))==null||s.addEventListener("click",Ve);const a=document.getElementById("ap-progress-wrap");a==null||a.addEventListener("click",i=>{if(!m.duration)return;const r=a.getBoundingClientRect(),d=(i.clientX-r.left)/r.width;m.currentTime=d*m.duration})}function We(){m&&(A?(m.pause(),A=!1,S&&clearInterval(S)):m.play().then(()=>{A=!0,we()}).catch(()=>{}),X())}function qe(){k>0&&_(k-1)}function Ve(){k<H.length-1&&_(k+1)}function X(){const e=document.getElementById("ap-play");e&&(e.textContent=A?"⏸":"▶")}function we(){S&&clearInterval(S);const e=document.querySelectorAll("#ap-visualizer span");S=setInterval(()=>{e.forEach(a=>{const t=Math.random()*14+2;a.style.height=`${t}px`})},200)}function le(e){if(!e||isNaN(e))return"0:00";const a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${t.toString().padStart(2,"0")}`}function oe(e){const a=N();if(a.visitedSections.length>0&&a.unlockedSections.includes("hub")){$("hub");return}e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 relative overflow-hidden" id="welcome-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-[600px] h-[600px] rounded-full bg-tertiary/5 blur-[100px]"></div>
      </div>

      <div class="text-center relative z-10 max-w-lg mx-auto" id="welcome-content" style="opacity:0; transform: scale(0.95);">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-6 anim-fade-in-up anim-delay-300">WELCOME TO</p>

        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-2 anim-fade-in-up anim-delay-500">
          GIMA'S
        </h1>
        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-8 anim-fade-in-up anim-delay-700 text-shadow-glow">
          UNIVERSE
        </h1>

        <p class="font-body-lg text-body-lg text-on-surface-variant mb-12 italic font-headline-md anim-fade-in-up anim-delay-1000">
          "A little corner of the internet created just for you."
        </p>

        <button id="enter-btn" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary hover:bg-tertiary/20 anim-fade-in-up anim-delay-1500 mx-auto" aria-label="Enter your universe">
          <span class="flex items-center gap-3">
            🚀 ENTER YOUR UNIVERSE
          </span>
        </button>
      </div>

      <div class="absolute bottom-8 left-0 right-0 text-center anim-fade-in anim-delay-2000">
        <p class="font-label-caps text-label-caps text-on-surface-variant/30 tracking-widest">HAPPY 21ST BIRTHDAY</p>
      </div>
    </div>
  `;const t=document.getElementById("welcome-content");requestAnimationFrame(()=>{t.style.transition="opacity 0.8s ease, transform 0.8s ease",t.style.opacity="1",t.style.transform="scale(1)"});const n=document.getElementById("enter-btn");n==null||n.addEventListener("click",()=>{Ce("hub");const s=document.getElementById("welcome-page");s?(s.style.transition="opacity 0.6s ease, transform 0.6s ease",s.style.opacity="0",s.style.transform="scale(1.05)",setTimeout(()=>$("hub"),600)):$("hub")})}function Xe(){const e=N(),a=[{id:"birthday",label:"Birthday Core",icon:"🌟",desc:"Celebrate!",color:"#ffb3ad"},{id:"memory",label:"Memory Orbit",icon:"📸",desc:"Moments",color:"#c0c0c0"},{id:"manhua",label:"Manhua Realm",icon:"📖",desc:"Read",color:"#a882ff"},{id:"arcade",label:"Gima's Arcade",icon:"🎮",desc:"Play",color:"#82dca0"},{id:"fm",label:"Gima FM",icon:"🎧",desc:"Listen",color:"#82b4ff"},{id:"messages",label:"Messages From Home",icon:"💌",desc:"Read",color:"#d4af37"}];return e.secretPlanetDiscovered?a.push({id:"secret-planet",label:"Secret Planet",icon:"👀",desc:"Found!",color:"#ffb3ad"}):a.push({id:"secret-planet",label:"???",icon:"❓",desc:"??",color:"#444748"}),a}function Ke(e){M("hub"),e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative">
      <div class="text-center mb-16 anim-fade-in-up">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🌟 HAPPY 21ST BIRTHDAY, GIMA 🎂</p>
        <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">YOUR UNIVERSE</h1>
        <p class="font-body-md text-body-md text-on-surface-variant">Choose a destination</p>
      </div>

      <div class="relative w-full max-w-3xl mx-auto" style="height: 400px;" id="constellation-container">
        <svg class="absolute inset-0 w-full h-full pointer-events-none opacity-10" aria-hidden="true" id="constellation-lines"></svg>
        <div class="relative w-full h-full" id="constellation-nodes"></div>
      </div>

      <div class="mt-12 text-center anim-fade-in anim-delay-1500">
        <button data-navigate="home" class="portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface-variant hover:text-on-surface hover:border-white/20 text-xs">
          🌍 HOME
        </button>
      </div>
    </div>
  `,Ze(),Qe(e)}function Ze(){const e=document.getElementById("constellation-nodes"),a=document.getElementById("constellation-lines");if(!e||!a)return;const t=e.offsetWidth,n=e.offsetHeight,s=t/2,i=n/2,r=Math.min(t,n)*.35,d=Xe(),l=d.map((o,u)=>{const x=u/d.length*Math.PI*2-Math.PI/2;return{...o,x:s+Math.cos(x)*r,y:i+Math.sin(x)*r,angle:x}});let c="";l.forEach((o,u)=>{const x=l[(u+1)%l.length];c+=`<line x1="${o.x}" y1="${o.y}" x2="${x.x}" y2="${x.y}" stroke="white" stroke-width="1" opacity="0.15" />`}),c+=`<circle cx="${s}" cy="${i}" r="3" fill="white" opacity="0.3" />`,l.forEach(o=>{c+=`<line x1="${s}" y1="${i}" x2="${o.x}" y2="${o.y}" stroke="white" stroke-width="0.5" opacity="0.08" />`}),a.innerHTML=c,e.innerHTML="",l.forEach(o=>{const u=document.createElement("button");u.dataset.navigate=o.id,u.className="absolute flex flex-col items-center gap-2 group transition-all duration-300 hover:scale-110",u.style.cssText=`left: ${o.x}px; top: ${o.y}px; transform: translate(-50%, -50%);`,u.setAttribute("aria-label",o.label),u.innerHTML=`
      <div class="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-2xl md:text-3xl glass-card border border-white/10 group-hover:border-white/20 transition-all duration-300" style="box-shadow: 0 0 20px ${o.color}20;">
        ${o.icon}
      </div>
      <span class="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors whitespace-nowrap">${o.label}</span>
    `,e.appendChild(u)}),window.innerWidth<768&&(e.style.cssText="",a.style.display="none",e.innerHTML=`
      <div class="grid grid-cols-2 gap-4 w-full max-w-sm mx-auto">
        ${d.map(o=>`
          <button data-navigate="${o.id}" class="flex flex-col items-center gap-3 p-4 glass-card rounded-xl hover:scale-105 transition-all duration-300 group" aria-label="${o.label}">
            <span class="text-3xl">${o.icon}</span>
            <span class="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors text-center">${o.label}</span>
          </button>
        `).join("")}
      </div>
    `)}function Qe(e){e.querySelectorAll("[data-navigate]").forEach(a=>{a.addEventListener("click",t=>{t.preventDefault();const n=a.dataset.navigate;$(n)})})}let F=null;function j(){return F===null&&(F=window.matchMedia("(prefers-reduced-motion: reduce)").matches,window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{F=e.matches})),F}function Je(e,a,t){if(!j())for(let n=0;n<a;n++){const s=document.createElement("div"),i=t[Math.floor(Math.random()*t.length)],r=Math.random()*4+2,d=Math.random()*100,l=Math.random()*2,c=Math.random()*2+2;Object.assign(s.style,{position:"absolute",width:`${r}px`,height:`${r}px`,borderRadius:"50%",backgroundColor:i,left:`${d}%`,bottom:"0",opacity:"0.6",pointerEvents:"none"}),e.appendChild(s),s.animate([{transform:"translateY(0) scale(1)",opacity:.6},{transform:`translateY(-${Math.random()*200+100}px) scale(0)`,opacity:0}],{duration:c*1e3,delay:l*1e3,fill:"forwards"}).finished.then(()=>s.remove())}}function et(e){M("birthday"),e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden" id="birthday-page">
      <div id="fireworks-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>
      <div id="confetti-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>

      <div class="text-center relative z-10 max-w-lg mx-auto" id="birthday-content">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-6 anim-fade-in-up">CELEBRATION MODE</p>

        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-4 anim-fade-in-up anim-delay-200 text-shadow-glow">
          HAPPY 21ST
        </h1>
        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-4 anim-fade-in-up anim-delay-400 text-shadow-glow">
          BIRTHDAY, GIMA!
        </h1>

        <img src="/gima-hero.jpg" alt="Gima" class="max-w-xs md:max-w-sm rounded-2xl border-2 border-amber-300/40 shadow-lg shadow-amber-500/20 mx-auto my-4 object-cover anim-fade-in-scale anim-delay-500" />

        <p class="text-6xl mb-8 anim-fade-in-scale anim-delay-600">🎉</p>

        <div class="glass-card rounded-xl p-6 md:p-8 mb-8 anim-fade-in-up anim-delay-700">
          <p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed italic">
            21 years of being <span class="text-tertiary">kind to a fault</span>,
            <span class="text-tertiary">playful</span>,
            <span class="text-tertiary">caring</span>,
            <span class="text-tertiary">gentle</span>,
            <span class="text-tertiary">patient</span>,
            <span class="text-tertiary">warm</span>,
            and <span class="text-tertiary">fun-loving</span>.
          </p>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mb-8 anim-fade-in-up anim-delay-1000">
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">🎵 Music</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">🎮 Games</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">📚 Reading</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">📖 Manhua</span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant anim-fade-in anim-delay-1500">
          Here's to you and everything that makes you <span class="text-gold font-semibold">GIMA</span>. ✨
        </p>
      </div>
    </div>
  `,N().starSources.includes("birthday-core")||E(5,"birthday-core"),j()||(tt(),at(),Je(document.getElementById("fireworks-container"),20,["#ffb3ad","#d4af37","#c0c0c0","#a882ff"]))}function tt(){const e=document.getElementById("fireworks-container");if(!e)return;const a=["#ffb3ad","#d4af37","#c0c0c0","#a882ff","#82dca0"];function t(){const s=Math.random()*100,i=Math.random()*40+10,r=a[Math.floor(Math.random()*a.length)];for(let d=0;d<12;d++){const l=document.createElement("div"),c=d/12*Math.PI*2,o=Math.random()*60+30;l.style.cssText=`
        position: absolute;
        left: ${s}%;
        top: ${i}%;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: ${r};
        box-shadow: 0 0 6px ${r};
        pointer-events: none;
      `,e.appendChild(l),l.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${Math.cos(c)*o}px, ${Math.sin(c)*o}px) scale(0)`,opacity:0}],{duration:1e3+Math.random()*500,easing:"ease-out",fill:"forwards"}).finished.then(()=>l.remove())}}t();const n=setInterval(t,800);setTimeout(()=>clearInterval(n),6e3)}function at(){const e=document.getElementById("confetti-container");if(!e)return;const a=["#ffb3ad","#d4af37","#c0c0c0","#a882ff","#82dca0","#ff82a0"];for(let t=0;t<40;t++){const n=document.createElement("div"),s=a[Math.floor(Math.random()*a.length)],i=Math.random()*8+4,r=Math.random()*4+2;n.style.cssText=`
      position: absolute;
      left: ${Math.random()*100}%;
      top: -10px;
      width: ${i}px;
      height: ${r}px;
      background: ${s};
      border-radius: 1px;
      pointer-events: none;
    `,e.appendChild(n);const d=Math.random()*3e3+2e3,l=Math.random()*2e3,c=(Math.random()-.5)*200;n.animate([{transform:"translateY(0) translateX(0) rotate(0deg)",opacity:1},{transform:`translateY(${window.innerHeight+20}px) translateX(${c}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:d,delay:l,easing:"ease-in",fill:"forwards"}).finished.then(()=>n.remove())}}let b=null;function nt(e,a=0){J(),b=document.createElement("div"),b.id="lightbox",b.className="fixed inset-0 z-[100] flex items-center justify-center",b.setAttribute("role","dialog"),b.setAttribute("aria-label","Media viewer"),b.setAttribute("aria-modal","true");let t=a;function n(){const r=e[t],d=r.type==="video";b.innerHTML=`
      <div class="absolute inset-0 bg-black/95 backdrop-blur-sm" data-close="true"></div>
      <div class="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 md:p-8">
        <div class="relative max-w-4xl w-full max-h-[80vh] flex items-center justify-center">
          ${d?`
            <video class="max-w-full max-h-[75vh] rounded-lg" controls playsinline preload="metadata">
              <source src="${r.src}" type="video/mp4" />
              Your browser does not support video.
            </video>
          `:`
            <img src="${r.src}" alt="" class="max-w-full max-h-[75vh] object-contain rounded-lg" />
          `}
        </div>

        <div class="flex items-center gap-6 mt-4">
          <button data-prev class="portal-btn bg-surface-container-high/80 text-on-surface border border-white/10 px-4 py-2 text-sm tracking-wider ${t===0?"opacity-30 pointer-events-none":""}" aria-label="Previous">
            ← PREV
          </button>
          <span class="font-label-caps text-label-caps text-on-surface-variant">${t+1} / ${e.length}</span>
          <button data-next class="portal-btn bg-surface-container-high/80 text-on-surface border border-white/10 px-4 py-2 text-sm tracking-wider ${t===e.length-1?"opacity-30 pointer-events-none":""}" aria-label="Next">
            NEXT →
          </button>
        </div>

        <button data-close class="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-high/80 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-lg" aria-label="Close">
          ✕
        </button>
      </div>
    `,b.querySelectorAll("[data-close]").forEach(o=>{o.addEventListener("click",J)});const l=b.querySelector("[data-prev]"),c=b.querySelector("[data-next]");l&&l.addEventListener("click",o=>{o.stopPropagation(),t>0&&(t--,n())}),c&&c.addEventListener("click",o=>{o.stopPropagation(),t<e.length-1&&(t++,n())})}n(),document.body.appendChild(b),document.body.style.overflow="hidden";const s=r=>{r.key==="Escape"&&J(),r.key==="ArrowLeft"&&t>0&&(t--,n()),r.key==="ArrowRight"&&t<e.length-1&&(t++,n())};document.addEventListener("keydown",s),b._handleKey=s;let i=0;b.addEventListener("touchstart",r=>{i=r.touches[0].clientX},{passive:!0}),b.addEventListener("touchend",r=>{const d=i-r.changedTouches[0].clientX;Math.abs(d)>50&&(d>0&&t<e.length-1&&(t++,n()),d<0&&t>0&&(t--,n()))},{passive:!0})}function J(){b&&(b._handleKey&&document.removeEventListener("keydown",b._handleKey),b.remove(),b=null,document.body.style.overflow="")}let z=null;async function st(){try{const e=await fetch("/data/media.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);z=await e.json()}catch(e){console.error("Failed to load media.json:",e),z={photos:[],videos:[]}}}async function it(e){M("memory"),z||await st();const a=[...z.photos.map(t=>({...t,type:"photo"})),...z.videos.map(t=>({...t,type:"video"}))];e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-container mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">📸 MEMORY ORBIT</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">MOMENTS</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md max-w-md mx-auto">"A few moments that make GIMA... GIMA."</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4" id="memory-grid">
          ${a.map((t,n)=>`
            <div class="memory-item relative overflow-hidden rounded-lg glass-card cursor-pointer group aspect-square anim-fade-in-up" 
                 data-index="${n}" data-type="${t.type}" data-src="${t.src}" 
                 style="animation-delay: ${Math.min(n*50,1e3)}ms;">
              ${t.type==="video"?`
                <div class="w-full h-full flex items-center justify-center bg-surface-container">
                  <div class="text-center">
                    <svg class="w-10 h-10 mx-auto text-tertiary/50 mb-1 group-hover:text-tertiary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <span class="font-label-caps text-label-caps text-on-surface-variant/50">VIDEO</span>
                  </div>
                </div>
              `:`
                <img src="${t.src}" alt="" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                <div class="w-full h-full items-center justify-center bg-surface-container hidden">
                  <span class="text-outline text-3xl">✦</span>
                </div>
              `}
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span class="font-label-caps text-label-caps text-on-surface/80">${t.type==="video"?"▶ PLAY":"✦ VIEW"}</span>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="text-center mt-12 anim-fade-in anim-delay-1500">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${a.length} MOMENTS CAPTURED</p>
        </div>
      </div>
    </div>
  `,ge("memory-orbit")||E(10,"memory-orbit"),e.querySelectorAll(".memory-item").forEach(t=>{t.addEventListener("click",()=>{const n=parseInt(t.dataset.index),s=a.map(i=>({src:i.src,type:i.type}));nt(s,n)})})}const v=[{id:"awakening",title:"THE AWAKENING REALM",subtitle:"Chapter 21 — The Birthday Quest",unlockText:"CHAPTER UNLOCKED!",panels:[{bg:"from-purple-900/30 via-surface to-surface",shape:"sphere",shapeColor:"rgba(168, 130, 255, 0.3)",text:"In the vast cosmos of another year, a new light begins to stir...",speaker:null},{bg:"from-purple-900/20 via-tertiary-container/10 to-surface",shape:"rings",shapeColor:"rgba(168, 130, 255, 0.2)",text:'The universe whispers: "Today, we celebrate a soul of kindness."',speaker:"Narrator"},{bg:"from-purple-900/20 via-surface to-surface",shape:"burst",shapeColor:"rgba(255, 179, 173, 0.3)",text:"And so the Birthday Quest begins — a journey through 21 realms of wonder.",speaker:null,levelUp:!0}]},{id:"speed",title:"THE SPEED REALM",subtitle:"Racing Through Memories",unlockText:"NEW CHAPTER!",panels:[{bg:"from-green-900/30 via-surface to-surface",shape:"lines",shapeColor:"rgba(130, 220, 160, 0.3)",text:"Through the corridors of time, memories flash like streaks of light.",speaker:"Narrator"},{bg:"from-green-900/20 via-surface to-surface",shape:"particles",shapeColor:"rgba(130, 220, 160, 0.2)",text:"Games played, songs sung, pages turned, chapters read...",speaker:null},{bg:"from-green-900/20 via-tertiary-container/10 to-surface",shape:"trail",shapeColor:"rgba(212, 175, 55, 0.3)",text:"Every moment a stepping stone, every challenge overcome with grace.",speaker:"Narrator",levelUp:!0}]},{id:"fairytale",title:"THE FAIRYTALE REALM",subtitle:"Where Dreams Take Shape",unlockText:"FINAL CHAPTER!",panels:[{bg:"from-pink-900/30 via-surface to-surface",shape:"stars",shapeColor:"rgba(255, 179, 173, 0.3)",text:"In this realm, kindness is the magic that opens every door.",speaker:"Narrator"},{bg:"from-pink-900/20 via-surface to-surface",shape:"glow",shapeColor:"rgba(255, 179, 173, 0.2)",text:'"You have taught me that strength does not necessarily lie in loudness."',speaker:"The Stars"},{bg:"from-pink-900/20 via-gold/10 to-surface",shape:"crown",shapeColor:"rgba(212, 175, 55, 0.4)",text:"And with every year, the story grows more beautiful.",speaker:null,isFinal:!0}]}];let f=0,h=0,K=!1,te=new Set;function rt(e,a){return`${e}-${a}`}function lt(e){M("manhua"),f=0,h=0,K=ge("manhua-realm"),te=new Set,e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-2xl mx-auto">
        <div class="text-center mb-8 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">📖 MANHUA REALM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">CHAPTER 21</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">THE BIRTHDAY QUEST</p>
        </div>

        <div id="chapter-selector" class="flex gap-2 justify-center mb-10 anim-fade-in-up anim-delay-200">
          ${v.map((a,t)=>`
            <button data-chapter-btn="${t}"
              class="chapter-tab px-4 py-2 rounded-full font-label-caps text-label-caps tracking-wider transition-all duration-300 border
              ${t===f?"bg-tertiary/20 border-tertiary/40 text-tertiary scale-105":"bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10"}">
              ${a.title.replace("THE ","").replace(" REALM","")}
            </button>
          `).join("")}
        </div>

        <div id="chapter-header" class="mb-6 anim-fade-in-up anim-delay-300"></div>

        <div id="comic-viewport" class="relative overflow-hidden rounded-2xl border border-white/5 bg-surface-container/20 mb-8" style="min-height: 320px;">
          <div id="panel-container" class="transition-transform duration-500 ease-out"></div>
          <div id="unlock-overlay" class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-500 z-20">
            <div class="unlock-badge text-center">
              <p class="font-headline-md text-headline-md text-gold drop-shadow-[0_0_20px_rgba(212,175,55,0.6)] tracking-wider"></p>
            </div>
          </div>
        </div>

        <div id="panel-nav" class="flex items-center justify-between mb-6">
          <button id="prev-panel" class="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container/40 border border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-300 font-label-caps text-label-caps tracking-wider disabled:opacity-30 disabled:pointer-events-none">
            <span class="text-lg">←</span> PREV
          </button>
          <div id="panel-dots" class="flex gap-2"></div>
          <button id="next-panel" class="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container/40 border border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-300 font-label-caps text-label-caps tracking-wider disabled:opacity-30 disabled:pointer-events-none">
            NEXT <span class="text-lg">→</span>
          </button>
        </div>

        <div id="progress-bar" class="w-full h-1 bg-surface-container/40 rounded-full overflow-hidden mb-16">
          <div id="progress-fill" class="h-full bg-gradient-to-r from-tertiary to-gold rounded-full transition-all duration-500 ease-out" style="width: 0%"></div>
        </div>

        <div id="completion-banner" class="hidden"></div>
      </div>
    </div>
  `,Ee(),ke(),$e(),Te(),ft(),K||E(10,"manhua-realm")}function Ee(){const e=v[f],a=document.getElementById("chapter-header");a.innerHTML=`
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-tertiary/10 border border-tertiary/20 flex items-center justify-center text-tertiary font-label-caps text-label-caps">${f+1}</span>
      <div>
        <h2 class="font-headline-md text-headline-md text-on-background">${e.title}</h2>
        <p class="font-label-caps text-label-caps text-on-surface-variant">${e.subtitle}</p>
      </div>
    </div>
  `}function ke(){const a=v[f].panels[h],t=document.getElementById("panel-container"),n=rt(f,h),s=!te.has(n);s&&te.add(n),t.innerHTML=`
    <div class="manhua-panel relative overflow-hidden cursor-pointer group active:scale-[0.98] transition-transform duration-200"
         id="active-panel" style="min-height: 320px;">
      <div class="absolute inset-0 bg-gradient-to-br ${a.bg} pointer-events-none"></div>
      <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
           style="background: radial-gradient(circle at center, rgba(212,175,55,0.06) 0%, transparent 70%);"></div>
      <div class="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none"></div>
      <div class="relative p-8 md:p-10 min-h-[320px] flex flex-col justify-between">
        <div class="absolute top-6 right-6 w-28 h-28 pointer-events-none opacity-60 group-hover:opacity-80 transition-opacity duration-300">
          ${mt(a.shape,a.shapeColor)}
        </div>
        <div class="relative z-10 max-w-lg">
          ${a.speaker?`<p class="font-label-caps text-label-caps text-tertiary mb-3 tracking-wider">${a.speaker.toUpperCase()}</p>`:""}
          <p class="font-body-lg text-body-lg text-on-surface leading-relaxed ${s?"anim-text-reveal":""}">${a.text}</p>
        </div>
        ${a.levelUp?`
          <div class="absolute bottom-6 right-6 z-10 pointer-events-none">
            <span class="floating-text font-headline-md text-headline-sm text-gold drop-shadow-[0_0_12px_rgba(212,175,55,0.5)] anim-float tracking-wider">LEVEL UP!</span>
          </div>
        `:""}
        ${a.isFinal?`
          <div class="absolute bottom-6 right-6 z-10 pointer-events-none">
            <span class="floating-text font-headline-md text-headline-sm text-gold drop-shadow-[0_0_12px_rgba(212,175,55,0.5)] anim-float tracking-wider">✦ COMPLETE ✦</span>
          </div>
        `:""}
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      ${s?`<div class="absolute top-4 left-4 z-10">
        <span class="inline-block px-2 py-0.5 rounded-full bg-gold/20 border border-gold/30 text-gold text-[9px] font-label-caps tracking-wider anim-fade-in">NEW</span>
      </div>`:""}
    </div>
  `,ct(),ot()}function ot(){const e=document.getElementById("active-panel");e&&e.addEventListener("click",a=>{if(a.target.closest("#next-panel")||a.target.closest("#prev-panel")||a.target.closest("[data-chapter-btn]"))return;const t=e.getBoundingClientRect(),n=document.createElement("div");n.className="absolute pointer-events-none z-30",n.style.cssText=`left:${a.clientX-t.left}px;top:${a.clientY-t.top}px;`,n.innerHTML='<span class="absolute -translate-x-1/2 -translate-y-1/2 text-gold text-lg anim-fade-in-scale" style="animation-duration:0.4s;">✦</span>',e.appendChild(n),setTimeout(()=>n.remove(),500)})}function ct(){const e=v[f],a=document.getElementById("panel-dots");a.innerHTML=e.panels.map((t,n)=>`
    <button data-goto-panel="${n}" class="w-2 h-2 rounded-full transition-all duration-300
      ${n===h?"bg-gold w-6 shadow-[0_0_8px_rgba(212,175,55,0.5)]":"bg-white/20 hover:bg-white/40"}"></button>
  `).join("")}function $e(){const e=v[f],a=document.getElementById("prev-panel"),t=document.getElementById("next-panel"),n=f===0&&h===0,s=f===v.length-1&&h===e.panels.length-1;a.disabled=n,t.disabled=s,s?t.innerHTML='DONE <span class="text-lg">✦</span>':h===e.panels.length-1&&f<v.length-1?t.innerHTML='NEXT CH <span class="text-lg">→</span>':t.innerHTML='NEXT <span class="text-lg">→</span>'}function Te(){let e=0,a=0;v.forEach((n,s)=>{e+=n.panels.length,s<f?a+=n.panels.length:s===f&&(a+=h+1)});const t=e>0?a/e*100:0;document.getElementById("progress-fill").style.width=`${t}%`}function dt(e){if(j())return;const a=document.getElementById("unlock-overlay");a.querySelector("p").textContent=e,a.classList.remove("opacity-0"),a.classList.add("opacity-100"),setTimeout(()=>{a.classList.remove("opacity-100"),a.classList.add("opacity-0")},1200)}function B(e,a){f=e,h=a,Ee(),ke(),$e(),Te(),pt(),document.getElementById("comic-viewport").scrollIntoView({behavior:"smooth",block:"nearest"});const n=v[f];h===0&&f>0&&dt(n.unlockText),f===v.length-1&&h===n.panels.length-1?Me():ut()}function Me(){const e=document.getElementById("completion-banner");e.classList.remove("hidden"),e.innerHTML=`
    <div class="glass-card rounded-xl p-8 text-center border border-gold/20 anim-fade-in-scale relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(circle at 50% 30%, rgba(212,175,55,0.08) 0%, transparent 60%);"></div>
      <div class="relative z-10">
        <div class="text-5xl mb-4 anim-float">🎉</div>
        <p class="font-label-caps text-label-caps text-gold tracking-[0.3em] mb-3">CHAPTER COMPLETE</p>
        <p class="font-headline-md text-headline-md text-on-background mb-2">+21 YEARS UNLOCKED</p>
        <p class="text-on-surface-variant text-sm mb-6">You have traversed all realms of the Birthday Quest.</p>
        ${K?`
          <div class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold/10 border border-gold/20">
            <span class="text-gold font-label-caps text-label-caps tracking-wider">✦ BONUS CLAIMED ✦</span>
          </div>
        `:`
          <button id="claim-bonus-btn" class="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gold/20 border border-gold/40 text-gold font-label-caps text-label-caps tracking-wider hover:bg-gold/30 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <span class="text-lg">🌟</span> CLAIM BONUS STARS
          </button>
        `}
      </div>
    </div>
  `;const a=document.getElementById("claim-bonus-btn");a&&a.addEventListener("click",()=>{E(21,"manhua-realm")&&(K=!0,Me())})}function ut(){const e=document.getElementById("completion-banner");e.classList.add("hidden"),e.innerHTML=""}function pt(){document.querySelectorAll("[data-chapter-btn]").forEach(e=>{parseInt(e.dataset.chapterBtn,10)===f?e.className=e.className.replace("bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10","bg-tertiary/20 border-tertiary/40 text-tertiary scale-105"):e.className=e.className.replace("bg-tertiary/20 border-tertiary/40 text-tertiary scale-105","bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10")})}function ft(){document.getElementById("prev-panel").addEventListener("click",()=>{if(h>0)B(f,h-1);else if(f>0){const t=v[f-1];B(f-1,t.panels.length-1)}}),document.getElementById("next-panel").addEventListener("click",()=>{const t=v[f];h<t.panels.length-1?B(f,h+1):f<v.length-1&&B(f+1,0)}),document.getElementById("panel-dots").addEventListener("click",t=>{const n=t.target.closest("[data-goto-panel]");n&&B(f,parseInt(n.dataset.gotoPanel,10))}),document.querySelectorAll("[data-chapter-btn]").forEach(t=>{t.addEventListener("click",()=>{B(parseInt(t.dataset.chapterBtn,10),0)})}),document.getElementById("comic-viewport").addEventListener("click",t=>{if(t.target.closest("#next-panel")||t.target.closest("#prev-panel")||t.target.closest("[data-chapter-btn]")||t.target.closest("[data-goto-panel]"))return;const n=t.currentTarget.getBoundingClientRect(),s=t.clientX-n.left;s>n.width*.6?document.getElementById("next-panel").click():s<n.width*.4&&document.getElementById("prev-panel").click()});let e=0;const a=document.getElementById("comic-viewport");a.addEventListener("touchstart",t=>{e=t.touches[0].clientX},{passive:!0}),a.addEventListener("touchend",t=>{const n=e-t.changedTouches[0].clientX;Math.abs(n)>50&&(n>0?document.getElementById("next-panel").click():document.getElementById("prev-panel").click())},{passive:!0}),document.addEventListener("keydown",t=>{document.getElementById("comic-viewport")&&(t.key==="ArrowRight"||t.key==="ArrowDown"?(t.preventDefault(),document.getElementById("next-panel").click()):(t.key==="ArrowLeft"||t.key==="ArrowUp")&&(t.preventDefault(),document.getElementById("prev-panel").click()))})}function mt(e,a){switch(e){case"sphere":return`<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${a}, transparent); filter: blur(8px);"></div>`;case"rings":return`
        <div class="w-full h-full flex items-center justify-center">
          <div class="w-20 h-20 rounded-full border-2 opacity-40" style="border-color: ${a};"></div>
          <div class="absolute w-16 h-16 rounded-full border opacity-30" style="border-color: ${a}; transform: rotateX(60deg);"></div>
        </div>
      `;case"burst":return`<div class="w-full h-full" style="background: radial-gradient(circle, ${a}, transparent 70%); filter: blur(12px);"></div>`;case"lines":return`
        <div class="w-full h-full flex flex-col justify-center gap-2">
          ${[...Array(5)].map((t,n)=>`<div class="h-0.5 rounded-full" style="background: ${a}; width: ${60+Math.random()*40}%; opacity: ${.2+n*.1};"></div>`).join("")}
        </div>
      `;case"particles":return`
        <div class="w-full h-full relative">
          ${[...Array(8)].map((t,n)=>`<div class="absolute w-1 h-1 rounded-full anim-star-twinkle" style="background: ${a}; left: ${Math.random()*100}%; top: ${Math.random()*100}%; animation-delay: ${n*.3}s;"></div>`).join("")}
        </div>
      `;case"trail":return`<div class="w-full h-full" style="background: linear-gradient(90deg, transparent, ${a}); filter: blur(6px);"></div>`;case"stars":return`
        <div class="w-full h-full relative">
          ${[...Array(6)].map((t,n)=>`<div class="absolute text-sm" style="left: ${Math.random()*100}%; top: ${Math.random()*100}%; opacity: 0.5;">✦</div>`).join("")}
        </div>
      `;case"glow":return`<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${a}, transparent 60%); filter: blur(16px);"></div>`;case"crown":return`
        <div class="w-full h-full flex items-center justify-center">
          <div class="text-4xl opacity-50">👑</div>
        </div>
      `;default:return`<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${a}, transparent);"></div>`}}let C=null;async function bt(){try{const e=await fetch("/data/music.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);C=await e.json()}catch(e){console.error("Failed to load music.json:",e),C=[]}}async function gt(e){M("fm"),C||await bt(),Ye(C),e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-lg mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎧 GIMA FM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">PLAYLIST</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">"Songs for your universe."</p>
        </div>

        <div class="space-y-3" id="fm-playlist">
          ${C.map((a,t)=>`
            <button class="fm-track w-full glass-card rounded-xl p-4 flex items-center gap-4 text-left hover:bg-surface-container-high/50 transition-all duration-300 group anim-fade-in-up"
                    data-index="${t}" style="animation-delay: ${t*100}ms;" aria-label="Play ${a.title} by ${a.artist}">
              <div class="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                <span class="text-xl opacity-60 group-hover:opacity-100 transition-opacity">🎵</span>
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div class="flex items-end gap-0.5 h-4">
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0s;height:4px"></span>
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0.2s;height:8px"></span>
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0.4s;height:6px"></span>
                  </div>
                </div>
              </div>
              <div class="min-w-0 flex-1">
                <p class="font-body-md text-body-md text-on-surface truncate">${a.title}</p>
                <p class="font-label-caps text-label-caps text-on-surface-variant truncate">${a.artist}</p>
              </div>
              <span class="text-on-surface-variant/30 group-hover:text-tertiary transition-colors text-lg">▶</span>
            </button>
          `).join("")}
        </div>

        <div class="mt-12 text-center anim-fade-in anim-delay-1000">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${C.length} TRACKS</p>
        </div>
      </div>
    </div>
  `,e.querySelectorAll(".fm-track").forEach(a=>{a.addEventListener("click",()=>{const t=parseInt(a.dataset.index);_(t),ye(),e.querySelectorAll(".fm-track").forEach(n=>n.classList.remove("ring-1","ring-tertiary/30")),a.classList.add("ring-1","ring-tertiary/30")})})}const Z={warm:{bg:"rgba(255, 179, 173, 0.08)",border:"rgba(255, 179, 173, 0.2)",text:"#ffb3ad"},purple:{bg:"rgba(168, 130, 255, 0.08)",border:"rgba(168, 130, 255, 0.2)",text:"#a882ff"},blue:{bg:"rgba(130, 180, 255, 0.08)",border:"rgba(130, 180, 255, 0.2)",text:"#82b4ff"},green:{bg:"rgba(130, 220, 160, 0.08)",border:"rgba(130, 220, 160, 0.2)",text:"#82dca0"},gold:{bg:"rgba(212, 175, 55, 0.08)",border:"rgba(212, 175, 55, 0.2)",text:"#d4af37"},rose:{bg:"rgba(255, 130, 160, 0.08)",border:"rgba(255, 130, 160, 0.2)",text:"#ff82a0"},silver:{bg:"rgba(192, 192, 192, 0.08)",border:"rgba(192, 192, 192, 0.2)",text:"#c0c0c0"}};function ht(e){const a=Z[e.accent]||Z.silver,t=document.createElement("article");t.className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02]",t.style.borderLeft=`3px solid ${a.border}`,t.setAttribute("role","button"),t.setAttribute("tabindex","0"),t.setAttribute("aria-label",`Message from ${e.name}`);const n=e.name.charAt(0).toUpperCase(),s=e.category==="family"?"FAMILY":"FRIEND",i=e.role||"";return t.innerHTML=`
    <div class="p-5 flex items-start gap-4">
      <div class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold" style="background: ${a.bg}; border: 1px solid ${a.border}; color: ${a.text};">
        ${n}
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 mb-1">
          <h3 class="font-headline-md text-base font-semibold text-on-background truncate">${e.name}</h3>
          <span class="text-xs font-label-caps tracking-wider px-2 py-0.5 rounded-full" style="background: ${a.bg}; color: ${a.text};">${s}</span>
        </div>
        ${i?`<p class="font-label-caps text-label-caps text-on-surface-variant mb-1">${i}</p>`:""}
        <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">${e.message.split(`
`)[0]}</p>
      </div>
      <span class="text-xl flex-shrink-0 opacity-40">${e.icon||"✦"}</span>
    </div>
  `,t}function ce(e){const a=Z[e.accent]||Z.silver,t=document.createElement("div");t.id="message-modal",t.className="fixed inset-0 z-[100] flex items-center justify-center p-4",t.setAttribute("role","dialog"),t.setAttribute("aria-label",`Message from ${e.name}`),t.setAttribute("aria-modal","true");const n=e.message.replace(/\n/g,"<br>");return t.innerHTML=`
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" data-close="true"></div>
    <div class="relative z-10 glass-card rounded-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 anim-portal-open" style="border-top: 2px solid ${a.border};">
      <button data-close class="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-high/80 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm" aria-label="Close">✕</button>
      <div class="flex items-center gap-3 mb-6">
        <div class="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold" style="background: ${a.bg}; border: 1px solid ${a.border}; color: ${a.text};">
          ${e.name.charAt(0)}
        </div>
        <div>
          <h2 class="font-headline-md text-headline-md text-on-background">${e.name}</h2>
          ${e.role?`<p class="font-label-caps text-label-caps text-on-surface-variant">${e.role}</p>`:""}
        </div>
      </div>
      <div class="font-body-lg text-body-lg text-on-surface leading-relaxed whitespace-pre-line" style="color: ${a.text}22;">
        <p class="text-on-surface-variant leading-relaxed">${n}</p>
      </div>
      <div class="mt-6 pt-4 border-t border-white/5 text-center">
        <span class="text-2xl">${e.icon||"✦"}</span>
      </div>
    </div>
  `,t.querySelectorAll("[data-close]").forEach(s=>{s.addEventListener("click",()=>t.remove())}),t.addEventListener("click",s=>{(s.target===t||s.target.dataset.close!==void 0)&&t.remove()}),document.addEventListener("keydown",function s(i){i.key==="Escape"&&(t.remove(),document.removeEventListener("keydown",s))}),t}let L=null;async function xt(){try{const e=await fetch("/data/wishes.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);L=await e.json()}catch(e){console.error("Failed to load wishes.json:",e),L=[]}}async function vt(e){M("messages"),L||await xt();const a=L.filter(n=>n.category==="family"),t=L.filter(n=>n.category==="friends");e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">💌 MESSAGES FROM HOME</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">WISHES</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md max-w-md mx-auto">"Words from the people who love you most."</p>
        </div>

        <!-- Constellation Visual -->
        <div class="relative mb-12 h-32 md:h-48 overflow-hidden anim-fade-in anim-delay-300">
          <svg class="w-full h-full" viewBox="0 0 600 200" aria-hidden="true">
            <line x1="100" y1="100" x2="200" y2="60" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="200" y1="60" x2="300" y2="120" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="300" y1="120" x2="400" y2="50" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="400" y1="50" x2="500" y2="100" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="300" y1="120" x2="500" y2="100" stroke="white" stroke-width="0.5" opacity="0.15" />
            <circle cx="100" cy="100" r="4" fill="#d4af37" opacity="0.6" />
            <circle cx="200" cy="60" r="3" fill="#a882ff" opacity="0.5" />
            <circle cx="300" cy="120" r="5" fill="#ffb3ad" opacity="0.6" />
            <circle cx="400" cy="50" r="3" fill="#82dca0" opacity="0.5" />
            <circle cx="500" cy="100" r="4" fill="#82b4ff" opacity="0.6" />
            <text x="100" y="125" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Mom</text>
            <text x="200" y="85" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Kentara</text>
            <text x="300" y="145" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Mushtara</text>
            <text x="400" y="75" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Tutu</text>
            <text x="500" y="125" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Friends</text>
          </svg>
        </div>

        <!-- Family Section -->
        <div class="mb-12 anim-fade-in-up anim-delay-500">
          <h2 class="font-label-caps text-label-caps text-on-surface-variant tracking-[0.2em] mb-6 flex items-center gap-3">
            <span class="w-8 h-px bg-white/10"></span>
            FAMILY CONSTELLATION
            <span class="w-8 h-px bg-white/10"></span>
          </h2>
          <div class="space-y-4" id="family-messages">
            ${a.map(n=>`<div data-wish-id="${n.id}" class="wish-trigger"></div>`).join("")}
          </div>
        </div>

        <!-- Friends Section -->
        <div class="mb-12 anim-fade-in-up anim-delay-700">
          <h2 class="font-label-caps text-label-caps text-on-surface-variant tracking-[0.2em] mb-6 flex items-center gap-3">
            <span class="w-8 h-px bg-white/10"></span>
            FRIENDS CLUSTER
            <span class="w-8 h-px bg-white/10"></span>
          </h2>
          <div class="space-y-4" id="friends-messages">
            ${t.map(n=>`<div data-wish-id="${n.id}" class="wish-trigger"></div>`).join("")}
          </div>
        </div>

        <div class="text-center mt-8 anim-fade-in anim-delay-1000">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${L.length} WISHES COLLECTED</p>
        </div>
      </div>
    </div>
  `,document.querySelectorAll(".wish-trigger").forEach(n=>{const s=L.find(r=>r.id===n.dataset.wishId);if(!s)return;const i=ht(s);n.replaceWith(i),i.addEventListener("click",()=>{document.body.appendChild(ce(s))}),i.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),document.body.appendChild(ce(s)))})})}function yt(e){M("secret-planet"),N().secretPlanetDiscovered?Ie(e):wt(e)}function wt(e){var a;e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative" id="secret-planet-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-64 h-64 rounded-full bg-tertiary/5 blur-[80px] anim-glow-pulse"></div>
      </div>

      <div class="glass-card rounded-xl p-8 md:p-12 flex flex-col items-center text-center max-w-sm w-full mx-auto relative overflow-hidden anim-portal-open">
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-tertiary/10 rounded-full blur-2xl"></div>
        <div class="w-48 h-48 mb-8 relative flex items-center justify-center" id="planet-silhouette">
          <div class="w-32 h-32 rounded-full bg-surface-container-highest border border-white/5 flex items-center justify-center" style="filter: brightness(0.3) drop-shadow(0 0 20px rgba(255, 179, 173, 0.3));">
            <span class="text-4xl opacity-30">?</span>
          </div>
        </div>
        <h1 class="font-display-lg text-headline-lg-mobile tracking-tighter text-on-background mb-4">???</h1>
        <p class="font-label-caps text-label-caps text-tertiary mb-8 tracking-widest">REWARD: 30 STARS</p>
        <button id="investigate-btn" class="portal-btn bg-surface-container-highest text-tertiary border border-white/10 w-full" aria-label="Investigate the anomaly">
          <span class="flex items-center justify-center gap-2">
            🔍 INVESTIGATE ANOMALY
          </span>
        </button>
      </div>
    </div>
  `,(a=document.getElementById("investigate-btn"))==null||a.addEventListener("click",()=>{const t=document.getElementById("planet-silhouette");if(t){const n=t.querySelector("div");n&&(n.style.filter="brightness(1) drop-shadow(0 0 40px rgba(255, 179, 173, 0.8))",n.style.transition="filter 1.5s ease-in-out")}setTimeout(()=>{je(),E(30,"secret-planet"),Ie(e)},1500)})}function Ie(e){e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-md mx-auto">
        <div class="text-center w-full mb-8 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary mb-2 anim-glow-pulse tracking-[0.3em]">YOU FOUND THE SECRET PLANET 👀</p>
          <h1 class="font-display-lg text-headline-lg-mobile tracking-tighter text-on-background text-shadow-glow">THE GREAT CAT & RAT ARCHIVES 🐱🐀</h1>
        </div>

        <!-- Header Image -->
        <div class="w-full h-48 md:h-64 rounded-xl overflow-hidden glass-card relative mb-8 anim-fade-in-scale anim-delay-300">
          <div class="absolute inset-0 bg-gradient-to-br from-tertiary/20 via-surface to-surface"></div>
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="flex items-center gap-6">
              <div class="text-5xl">🐱</div>
              <div class="text-2xl text-tertiary/40">❤️</div>
              <div class="text-5xl">🐀</div>
            </div>
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
        </div>

        <!-- CAT VS RAT Section -->
        <div class="glass-card rounded-xl p-6 relative overflow-hidden mb-6 border-l-4 border-l-tertiary anim-fade-in-up anim-delay-500">
          <h2 class="font-headline-md text-headline-md text-on-background mb-4 flex items-center gap-3">
            <span class="text-tertiary">⚔️</span>
            CAT VS. RAT
          </h2>
          <p class="font-body-md text-body-md text-on-surface-variant mb-6">
            Initial diplomatic relations between the feline and rodent sectors were fraught with tension, tactical ambushes, and territorial disputes over the warmth of the central reactor core.
          </p>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-surface-container rounded-lg p-4 flex flex-col items-center justify-center text-center border border-white/5">
              <span class="text-2xl mb-2">🐾</span>
              <span class="font-label-caps text-label-caps text-on-surface">Tactical Superiority</span>
            </div>
            <div class="bg-surface-container rounded-lg p-4 flex flex-col items-center justify-center text-center border border-white/5">
              <span class="text-2xl mb-2">💨</span>
              <span class="font-label-caps text-label-caps text-on-surface">Evasive Maneuvers</span>
            </div>
          </div>
        </div>

        <!-- Transition -->
        <div class="flex justify-center py-4 anim-fade-in anim-delay-700">
          <div class="w-[1px] h-16 bg-gradient-to-b from-tertiary to-transparent relative">
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-tertiary shadow-glow-tertiary"></div>
          </div>
        </div>

        <!-- CLOSE SIBLINGS Section -->
        <div class="glass-card rounded-xl p-6 relative overflow-hidden mb-8 border-r-4 border-r-tertiary anim-fade-in-up anim-delay-1000">
          <div class="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl"></div>
          <h2 class="font-headline-md text-headline-md text-on-background mb-4 flex items-center gap-3 justify-end">
            CLOSE SIBLINGS ❤️
            <span class="text-tertiary">❤️</span>
          </h2>
          <p class="font-body-md text-body-md text-on-surface-variant mb-6 text-right">
            Archival records confirm a paradigm shift. Hostilities ceased, replaced by an unbreakable bond, shared rations, and synchronized sleep cycles in the zero-g habitation pods.
          </p>
          <div class="w-full h-40 rounded-lg overflow-hidden border border-white/10 relative">
            <div class="absolute inset-0 bg-gradient-to-tr from-tertiary/10 via-surface to-surface"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="flex items-center gap-4">
                <div class="text-3xl">🐱</div>
                <div class="w-16 h-px bg-gradient-to-r from-tertiary/50 to-tertiary/50"></div>
                <div class="text-3xl">❤️</div>
                <div class="w-16 h-px bg-gradient-to-r from-tertiary/50 to-tertiary/50"></div>
                <div class="text-3xl">🐀</div>
              </div>
            </div>
            <div class="absolute inset-0 bg-gradient-to-tr from-surface/80 to-transparent"></div>
            <div class="absolute bottom-3 left-4">
              <span class="font-label-caps text-label-caps text-tertiary">STATUS: INSEPARABLE</span>
            </div>
          </div>
        </div>

        <div class="text-center mt-8 anim-fade-in anim-delay-1500">
          <p class="font-body-md text-body-md text-on-surface-variant italic">
            "After years of unnecessary sibling warfare, a peace treaty was eventually signed."
          </p>
        </div>
      </div>
    </div>
  `}function Et(e){M("home"),e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden" id="home-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-4 h-4 rounded-full bg-white/80 shadow-[0_0_30px_10px_rgba(255,255,255,0.3)] anim-glow-pulse"></div>
      </div>

      <div class="text-center relative z-10 max-w-lg mx-auto space-y-8" id="home-content">
        <div class="anim-fade-in-up anim-delay-500">
          <div class="w-16 h-16 mx-auto mb-8 rounded-full border border-white/20 flex items-center justify-center" style="background: radial-gradient(circle, rgba(30,60,120,0.4), rgba(10,10,10,0.8));">
            <div class="w-8 h-8 rounded-full" style="background: radial-gradient(circle at 30% 30%, #4a90d9, #1a5c3a 40%, #c2a64e 60%, #8b6f47);"></div>
          </div>
        </div>

        <div class="anim-fade-in-up anim-delay-1000">
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">21 YEARS.</h1>
        </div>

        <div class="anim-fade-in-up anim-delay-1500">
          <p class="font-headline-md text-headline-md text-on-surface-variant">COUNTLESS MEMORIES.</p>
        </div>

        <div class="anim-fade-in-up anim-delay-2000">
          <p class="font-headline-md text-headline-md text-on-surface-variant">SO MANY PEOPLE CHEERING FOR YOU.</p>
        </div>

        <div class="anim-fade-in-up anim-delay-2500">
          <p class="font-body-lg text-body-lg text-on-surface-variant italic">AND THIS IS ONLY THE BEGINNING.</p>
        </div>

        <div class="pt-8 anim-fade-in-up anim-delay-3000">
          <div class="w-12 h-px bg-white/20 mx-auto mb-8"></div>
          <h2 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background text-shadow-glow mb-4">HAPPY 21ST BIRTHDAY, GIMA ❤️</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">
            "From your family, your friends, and everyone lucky enough to know you."
          </p>
        </div>
      </div>
    </div>
  `}const Le=[{id:"bubble-pop",label:"Birthday Bubble Pop",icon:"🫧",desc:"Pop the bubbles!"},{id:"word-challenge",label:"Word Challenge",icon:"🔤",desc:"Unscramble the word"},{id:"sudoku",label:"Birthday Sudoku",icon:"🔢",desc:"Fill the grid"},{id:"ball-sort",label:"Ball Sort",icon:"🎱",desc:"Sort the colors"},{id:"pics-word",label:"4 Pics 1 Word",icon:"🖼️",desc:"Guess the word"},{id:"maze",label:"Birthday Maze",icon:"🏁",desc:"Find the exit"}];function kt(e){M("arcade"),e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎮 GIMA'S ARCADE</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">CHOOSE A GAME</h1>
          <p class="font-body-md text-body-md text-on-surface-variant">Earn Birthday Stars by completing games!</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          ${Le.map((a,t)=>`
            <button class="arcade-card glass-card rounded-xl p-6 text-center hover:scale-105 transition-all duration-300 group anim-fade-in-up"
                    data-game="${a.id}" style="animation-delay: ${t*100}ms;" aria-label="Play ${a.label}">
              <span class="text-4xl mb-3 block group-hover:scale-110 transition-transform">${a.icon}</span>
              <h3 class="font-body-md text-body-md text-on-surface mb-1">${a.label}</h3>
              <p class="font-label-caps text-label-caps text-on-surface-variant">${a.desc}</p>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
  `,e.querySelectorAll(".arcade-card").forEach(a=>{a.addEventListener("click",()=>{$(`arcade/${a.dataset.game}`)})})}function $t(e,a){var n;const t=Le.find(s=>s.id===a);if(!t){$("arcade");return}return e.innerHTML=`
    <div class="min-h-screen px-5 py-8 md:px-16 lg:px-32" id="game-container">
      <div class="max-w-lg mx-auto">
        <div class="flex items-center justify-between mb-8">
          <button id="back-btn" class="portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface-variant text-xs px-4 py-2">← BACK</button>
          <div class="text-center">
            <span class="text-2xl">${t.icon}</span>
            <h2 class="font-label-caps text-label-caps text-on-surface">${t.label}</h2>
          </div>
          <div class="w-20"></div>
        </div>
        <div id="game-area"></div>
      </div>
    </div>
  `,(n=document.getElementById("back-btn"))==null||n.addEventListener("click",()=>$("arcade")),document.getElementById("game-area")}function Tt(e){if(!e)return;const a=["#ffb3ad","#d4af37","#a882ff","#82dca0","#82b4ff","#ff82a0"];let t=0;const n=15;e.innerHTML=`
    <div class="text-center mb-6">
      <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">POP ${n} BUBBLES</p>
      <p class="font-body-md text-body-md text-on-surface">Score: <span id="bp-score" class="text-tertiary font-bold">0</span> / ${n}</p>
    </div>
    <div id="bp-field" class="relative w-full h-80 md:h-96 rounded-xl overflow-hidden bg-surface-container border border-white/5"></div>
    <div id="bp-complete" class="hidden text-center mt-6 anim-fade-in-scale">
      <p class="text-4xl mb-4">🫧</p>
      <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
      <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
    </div>
  `;const s=document.getElementById("bp-field"),i=document.getElementById("bp-score"),r=document.getElementById("bp-complete");function d(){if(t>=n)return;const c=document.createElement("button"),o=Math.random()*30+30,u=a[Math.floor(Math.random()*a.length)],x=Math.random()*(s.offsetWidth-o),w=Math.random()*3e3+2e3;c.className="absolute rounded-full cursor-pointer transition-transform hover:scale-110 active:scale-90",c.style.cssText=`
      width: ${o}px; height: ${o}px;
      left: ${x}px; bottom: -${o}px;
      background: radial-gradient(circle at 30% 30%, ${u}cc, ${u}66);
      box-shadow: 0 0 ${o/3}px ${u}40;
    `,c.setAttribute("aria-label","Pop bubble"),c.addEventListener("click",()=>{j()?c.remove():c.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.5)",opacity:0}],{duration:200,fill:"forwards"}).finished.then(()=>c.remove()),t++,i.textContent=t,t>=n&&(O("bubble-pop")||(E(5,"bubble-pop"),P("bubble-pop")),r.classList.remove("hidden"))}),s.appendChild(c),j()?(c.style.transition=`bottom ${w}ms linear`,requestAnimationFrame(()=>{c.style.bottom=`${s.offsetHeight+o}px`})):c.animate([{transform:"translateY(0)",opacity:.8},{transform:`translateY(-${s.offsetHeight+o*2}px)`,opacity:.3}],{duration:w,easing:"linear",fill:"forwards"}),setTimeout(()=>c.remove(),w+100)}const l=setInterval(()=>{if(t>=n){clearInterval(l);return}d()},j()?500:400);for(let c=0;c<5;c++)setTimeout(d,c*200)}const G=[{word:"BIRTHDAY",hint:"Today we celebrate this!"},{word:"GIMA",hint:"The birthday girl!"},{word:"UNIVERSE",hint:"This is GIMA's ___"},{word:"CELEBRATE",hint:"What we're doing right now"},{word:"NINETEEN",hint:"The magic number"},{word:"KINDNESS",hint:"One of GIMA's defining traits"}];function Mt(e){if(!e)return;let a=0,t=0;function n(i){const r=i.split("");for(let d=r.length-1;d>0;d--){const l=Math.floor(Math.random()*(d+1));[r[d],r[l]]=[r[l],r[d]]}return r.join("")===i&&i.length>1&&([r[0],r[1]]=[r[1],r[0]]),r.join("")}function s(){const i=G[a],r=n(i.word);e.innerHTML=`
      <div class="text-center mb-8">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">WORD ${a+1} OF ${G.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${t}</span></p>
      </div>

      <div class="glass-card rounded-xl p-6 mb-6">
        <p class="font-label-caps text-label-caps text-tertiary mb-4">HINT: ${i.hint}</p>
        <div class="flex flex-wrap justify-center gap-2 mb-6">
          ${r.split("").map((u,x)=>`
            <span class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-surface-container-highest border border-white/10 flex items-center justify-center font-headline-md text-lg text-on-background">${u}</span>
          `).join("")}
        </div>
        <div class="flex flex-col items-center gap-4">
          <input id="wc-input" type="text" maxlength="${i.word.length}" autocomplete="off" autocapitalize="characters" placeholder="Type your answer..."
                 class="w-full max-w-xs bg-surface-container border border-white/10 rounded-lg px-4 py-3 text-center font-headline-md text-lg text-on-background placeholder:text-on-surface-variant/30 focus:outline-none focus:border-tertiary/50 transition-colors" aria-label="Your answer" />
          <button id="wc-submit" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary px-6 py-2">SUBMIT</button>
        </div>
        <p id="wc-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
      </div>
    `;const d=document.getElementById("wc-input"),l=document.getElementById("wc-submit"),c=document.getElementById("wc-feedback");function o(){d.value.trim().toUpperCase()===i.word?(t++,c.textContent="✅ Correct!",c.className="mt-4 font-body-md text-body-md text-center h-6 text-green-400",setTimeout(()=>{a++,a>=G.length?(O("word-challenge")||(E(5,"word-challenge"),P("word-challenge")),e.innerHTML=`
              <div class="text-center anim-fade-in-scale">
                <p class="text-4xl mb-4">🔤</p>
                <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${t} / ${G.length}</p>
                <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
              </div>
            `):s()},800)):(c.textContent="❌ Try again!",c.className="mt-4 font-body-md text-body-md text-center h-6 text-tertiary",d.value="",d.focus())}l.addEventListener("click",o),d.addEventListener("keydown",u=>{u.key==="Enter"&&o()})}s()}const It=[{grid:[[1,0,0,4],[0,4,1,0],[0,1,4,0],[4,0,0,1]],solution:[[1,3,2,4],[2,4,1,3],[3,1,4,2],[4,2,3,1]]}];function Lt(e){var s;if(!e)return;const a=It[0],t=a.grid.map(i=>[...i]),n=a.solution;e.innerHTML=`
    <div class="text-center mb-6">
      <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FILL THE 4×4 GRID</p>
      <p class="font-body-sm text-sm text-on-surface-variant">Each row, column, and 2×2 box must contain 1-4 (no repeats)</p>
    </div>
    <div class="flex justify-center mb-6">
      <div class="grid grid-cols-4 gap-1 w-fit" id="sudoku-grid">
        ${t.map((i,r)=>i.map((d,l)=>{const c=a.grid[r][l]!==0;return`<input type="number" min="1" max="5" value="${d||""}" 
            ${c?"disabled":""} data-row="${r}" data-col="${l}"
            class="w-14 h-14 md:w-16 md:h-16 text-center font-headline-md text-lg rounded-lg border transition-colors
            ${c?"bg-surface-container-high border-white/10 text-on-background cursor-default":"bg-surface-container border-white/5 text-tertiary focus:outline-none focus:border-tertiary/50"}" 
            aria-label="Row ${r+1}, Column ${l+1}" />`}).join("")).join("")}
      </div>
    </div>
    <div class="text-center">
      <button id="sudoku-check" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary px-6 py-2">CHECK</button>
      <p id="sudoku-feedback" class="mt-4 font-body-md text-body-md h-6"></p>
    </div>
  `,(s=document.getElementById("sudoku-check"))==null||s.addEventListener("click",()=>{const i=e.querySelectorAll('input[type="number"]');let r=!0;const d=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];if(i.forEach(o=>{const u=parseInt(o.dataset.row),x=parseInt(o.dataset.col),w=parseInt(o.value);if(!w||w<1||w>4){r=!1;return}d[u][x]=w}),!r){document.getElementById("sudoku-feedback").textContent="Fill all cells with numbers 1-4.",document.getElementById("sudoku-feedback").className="mt-4 font-body-md text-body-md h-6 text-tertiary";return}let l=!0;for(let o=0;o<4;o++)for(let u=0;u<4;u++)d[o][u]!==n[o][u]&&(l=!1);const c=document.getElementById("sudoku-feedback");l?(c.textContent="✅ Perfect!",c.className="mt-4 font-body-md text-body-md h-6 text-green-400",O("sudoku")||(E(5,"sudoku"),P("sudoku")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🔢</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},800)):(c.textContent="❌ Not quite right. Try again!",c.className="mt-4 font-body-md text-body-md h-6 text-tertiary")})}const de=["#ffb3ad","#a882ff","#82dca0","#d4af37"];function At(e){if(!e)return;let a=s(),t=null,n=0;function s(){const l=[...de,...de];for(let c=l.length-1;c>0;c--){const o=Math.floor(Math.random()*(c+1));[l[c],l[o]]=[l[o],l[c]]}return[l.slice(0,3),l.slice(3,6),l.slice(6,8),[]]}function i(){return a.every(l=>l.length===0?!0:l.length!==4?!1:l.every(c=>c===l[0]))}function r(){e.innerHTML=`
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">SORT THE BALLS BY COLOR</p>
        <p class="font-body-md text-body-md text-on-surface">Moves: <span class="text-tertiary font-bold">${n}</span></p>
      </div>
      <div class="flex justify-center gap-3 md:gap-4 mb-6" id="bs-tubes">
        ${a.map((l,c)=>`
          <div class="flex flex-col items-center gap-0 cursor-pointer" data-tube="${c}" aria-label="Tube ${c+1}">
            <div class="w-16 md:w-20 h-48 md:h-56 rounded-b-xl border border-white/10 bg-surface-container flex flex-col-reverse items-center justify-start p-1 gap-1 ${t===c?"border-tertiary/50 shadow-glow-tertiary":""}">
              ${l.map((o,u)=>`
                <div class="w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer transition-all duration-200 hover:scale-110" 
                     style="background: radial-gradient(circle at 30% 30%, ${o}, ${o}99); box-shadow: 0 0 8px ${o}40;"
                     data-ball="${u}" aria-label="Ball"></div>
              `).join("")}
            </div>
            <span class="font-label-caps text-label-caps text-on-surface-variant/40 mt-2">${c+1}</span>
          </div>
        `).join("")}
      </div>
    `,e.querySelectorAll("[data-tube]").forEach(l=>{l.addEventListener("click",()=>d(parseInt(l.dataset.tube)))}),i()&&(O("ball-sort")||(E(5,"ball-sort"),P("ball-sort")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🎱</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">SORTED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${n}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},300))}function d(l){if(t===null)a[l].length>0&&(t=l,r());else{if(t===l){t=null,r();return}const c=a[t],o=a[l],u=c[c.length-1];o.length===0||o[o.length-1]===u?o.length<4?(o.push(c.pop()),n++,t=null,r()):(t=null,r()):(a[l].length>0?t=l:t=null,r())}}r()}const W=[{images:["🎵","🎂","🎁","🌟"],answer:"BIRTHDAY",options:["BIRTHDAY","CELEBRATE","PARTY","GIFT"]},{images:["🎮","🎯","🏆","⭐"],answer:"ARCADE",options:["GAMES","ARCADE","PLAY","SPORT"]},{images:["📖","✨","🐉","⚔️"],answer:"MANHUA",options:["NOVEL","COMIC","MANHUA","STORY"]},{images:["🎵","🎧","🎤","🎶"],answer:"MUSIC",options:["SOUND","MUSIC","SING","BEAT"]}];function St(e){if(!e)return;let a=0,t=0;function n(){const s=W[a];e.innerHTML=`
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">PUZZLE ${a+1} OF ${W.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${t}</span></p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-6 max-w-xs mx-auto">
        ${s.images.map(i=>`
          <div class="glass-card rounded-xl aspect-square flex items-center justify-center text-4xl md:text-5xl border border-white/5">
            ${i}
          </div>
        `).join("")}
      </div>

      <div class="flex flex-wrap justify-center gap-3" id="pw-options">
        ${s.options.map(i=>`
          <button class="pw-option portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface px-4 py-2 text-sm" data-option="${i}">${i}</button>
        `).join("")}
      </div>

      <p id="pw-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
    `,e.querySelectorAll(".pw-option").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.option,d=document.getElementById("pw-feedback");r===s.answer?(t++,d.textContent="✅ Correct!",d.className="mt-4 font-body-md text-body-md text-center h-6 text-green-400",e.querySelectorAll(".pw-option").forEach(l=>l.classList.add("opacity-30","pointer-events-none")),i.classList.remove("opacity-30"),i.classList.add("ring-2","ring-green-400"),setTimeout(()=>{a++,a>=W.length?(O("pics-word")||(E(5,"pics-word"),P("pics-word")),e.innerHTML=`
                <div class="text-center anim-fade-in-scale">
                  <p class="text-4xl mb-4">🖼️</p>
                  <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                  <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${t} / ${W.length}</p>
                  <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
                </div>
              `):n()},800)):(d.textContent="❌ Try again!",d.className="mt-4 font-body-md text-body-md text-center h-6 text-tertiary",i.classList.add("opacity-30","pointer-events-none"))})})}n()}const I=7;function Bt(e){if(!e)return;const a=Ct(I,I);let t={r:0,c:0};const n={r:I-1,c:I-1};let s=0;function i(){var l,c,o,u;e.innerHTML=`
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FIND THE EXIT 🏁</p>
        <p class="font-body-md text-body-md text-on-surface">Moves: <span class="text-tertiary font-bold">${s}</span></p>
      </div>
      <div class="flex justify-center mb-4">
        <div class="grid gap-0.5 w-fit" style="grid-template-columns: repeat(${I}, 1fr);" id="maze-grid">
          ${a.map((x,w)=>x.map((Ae,ae)=>{const ne=w===t.r&&ae===t.c,Se=w===n.r&&ae===n.c,U=Ae;return`<div class="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative ${[U.n?"border-t":"",U.s?"border-b":"",U.e?"border-r":"",U.w?"border-l":""].filter(Boolean).join(" ")} border-white/20 bg-surface-container">
              ${ne?'<div class="w-6 h-6 md:w-7 md:h-7 rounded-full bg-tertiary shadow-glow-tertiary"></div>':""}
              ${Se&&!ne?'<span class="text-lg">🏁</span>':""}
            </div>`}).join("")).join("")}
        </div>
      </div>
      <div class="flex justify-center gap-2 mt-4">
        <button id="maze-up" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move up">↑</button>
      </div>
      <div class="flex justify-center gap-2">
        <button id="maze-left" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move left">←</button>
        <button id="maze-down" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move down">↓</button>
        <button id="maze-right" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move right">→</button>
      </div>
    `,(l=document.getElementById("maze-up"))==null||l.addEventListener("click",()=>r("n")),(c=document.getElementById("maze-left"))==null||c.addEventListener("click",()=>r("w")),(o=document.getElementById("maze-down"))==null||o.addEventListener("click",()=>r("s")),(u=document.getElementById("maze-right"))==null||u.addEventListener("click",()=>r("e"))}function r(l){if(!a[t.r][t.c][l]){const o=t.r+(l==="s"?1:l==="n"?-1:0),u=t.c+(l==="e"?1:l==="w"?-1:0);o>=0&&o<I&&u>=0&&u<I&&(t={r:o,c:u},s++,i(),d())}}function d(){t.r===n.r&&t.c===n.c&&(O("maze")||(E(5,"maze"),P("maze")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🏁</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">ESCAPED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${s}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},300))}document.addEventListener("keydown",function l(c){if(!document.getElementById("maze-grid")){document.removeEventListener("keydown",l);return}const o={ArrowUp:"n",ArrowDown:"s",ArrowLeft:"w",ArrowRight:"e"};o[c.key]&&(c.preventDefault(),r(o[c.key]))}),i()}function Ct(e,a){const t=[];for(let i=0;i<e;i++){t[i]=[];for(let r=0;r<a;r++)t[i][r]={n:!0,s:!0,e:!0,w:!0,visited:!1}}const n=[],s=t[0][0];for(s.visited=!0,n.push({r:0,c:0});n.length>0;){const{r:i,c:r}=n[n.length-1],d=[];if(i>0&&!t[i-1][r].visited&&d.push({r:i-1,c:r,dir:"n"}),i<e-1&&!t[i+1][r].visited&&d.push({r:i+1,c:r,dir:"s"}),r<a-1&&!t[i][r+1].visited&&d.push({r:i,c:r+1,dir:"e"}),r>0&&!t[i][r-1].visited&&d.push({r:i,c:r-1,dir:"w"}),d.length===0)n.pop();else{const l=d[Math.floor(Math.random()*d.length)],c={n:"s",s:"n",e:"w",w:"e"};t[i][r][l.dir]=!1,t[l.r][l.c][c[l.dir]]=!1,t[l.r][l.c].visited=!0,n.push({r:l.r,c:l.c})}}return t}const g=document.getElementById("main-content");Be();ze();_e();let ue=[];be(e=>{const a=e.milestones.filter(t=>!ue.includes(t));a.length>0&&a.forEach(t=>De(t)),ue=[...e.milestones]});const pe={"bubble-pop":Tt,"word-challenge":Mt,sudoku:Lt,"ball-sort":At,"pics-word":St,maze:Bt};function jt(e){g.style.opacity="0",g.style.transform="scale(0.98)",g.style.transition="opacity 0.3s ease, transform 0.3s ease",setTimeout(()=>{if(g.innerHTML="",e==="welcome")oe(g),y(e);else if(e==="hub")Ke(g),y(e);else if(e==="birthday")et(g),y(e);else if(e==="memory")it(g),y(e);else if(e==="manhua")lt(g),y(e);else if(e==="fm")gt(g),y(e);else if(e==="messages")vt(g),y(e);else if(e==="secret-planet")yt(g),y(e);else if(e==="home")Et(g),y(e);else if(e==="arcade")kt(g),y(e);else if(e.startsWith("arcade/")){const a=e.split("/")[1],t=$t(g,a);y("arcade"),t&&pe[a]&&pe[a](t)}else oe(g);requestAnimationFrame(()=>{g.style.opacity="1",g.style.transform="scale(1)"}),window.scrollTo(0,0)},150)}Re(jt);let fe;window.addEventListener("resize",()=>{clearTimeout(fe),fe=setTimeout(()=>{const e=Ne();y(e)},250)});document.addEventListener("keydown",e=>{e.key==="s"&&e.shiftKey&&e.ctrlKey&&$("secret-planet")});
