(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const oe="gima-universe-state",q={stars:0,starSources:[],unlockedSections:["welcome","hub"],secretPlanetDiscovered:!1,visitedSections:[],gamesCompleted:[],milestones:[]};let p=null,U=[];function E(){try{const e=localStorage.getItem(oe);if(e){const a=JSON.parse(e);p={...q,...a}}else p={...q}}catch{p={...q}}}function L(){try{localStorage.setItem(oe,JSON.stringify(p))}catch{}}function O(){U.forEach(e=>e(p))}function ye(){return p||E(),p}function C(){return p||E(),p}function ce(e){return U.push(e),()=>{U=U.filter(a=>a!==e)}}function y(e,a){return p||E(),p.starSources.includes(a)?!1:(p.stars+=e,p.starSources.push(a),L(),O(),ke(),!0)}function de(e){return p||E(),p.starSources.includes(e)}function we(e){p||E(),p.unlockedSections.includes(e)||(p.unlockedSections.push(e),L(),O())}function k(e){p||E(),p.visitedSections.includes(e)||(p.visitedSections.push(e),L())}function j(e){p||E(),p.gamesCompleted.includes(e)||(p.gamesCompleted.push(e),L(),O())}function Ee(){p||E(),p.secretPlanetDiscovered=!0,L(),O()}function ke(){[{threshold:10,id:"milestone-10"},{threshold:20,id:"milestone-20"},{threshold:30,id:"milestone-30"}].forEach(({threshold:a,id:t})=>{p.stars>=a&&!p.milestones.includes(t)&&(p.milestones.push(t),L(),O())})}function B(e){return p||E(),p.gamesCompleted.includes(e)}let K="",ue=[];function $e(e){ue.push(e),window.addEventListener("hashchange",Q),Q()}function Q(){const e=window.location.hash.slice(1)||"welcome";e!==K&&(K=e,ue.forEach(a=>a(e)))}function w(e){window.location.hash=e}function Me(){return K||window.location.hash.slice(1)||"welcome"}const pe=[{id:"birthday",label:"Birthday Core",icon:"🌟",angle:0},{id:"memory",label:"Memory Orbit",icon:"📸",angle:45},{id:"manhua",label:"Manhua Realm",icon:"📖",angle:90},{id:"arcade",label:"Arcade",icon:"🎮",angle:135},{id:"fm",label:"Gima FM",icon:"🎧",angle:180},{id:"messages",label:"Messages",icon:"💌",angle:225},{id:"home",label:"Home",icon:"🌍",angle:315}];function h(e){const a=document.getElementById("constellation-nav");a&&a.remove();const t=document.createElement("nav");t.id="constellation-nav",t.setAttribute("aria-label","Universe navigation"),t.className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none";const n=document.createElement("div");n.className="pointer-events-auto pb-4 pt-2 md:pb-6 md:pt-4",n.style.cssText="background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 70%, transparent 100%);";const i=window.innerWidth<768;n.innerHTML=i?Te(e):Ae(e),t.appendChild(n),document.body.appendChild(t),t.querySelectorAll("[data-nav-btn]").forEach(s=>{s.addEventListener("click",r=>{r.preventDefault();const d=s.dataset.navBtn;w(d)})})}function fe(e,a){return e===a||e.startsWith(a+"/")}function Te(e){return`
    <div class="flex items-start justify-around px-2 max-w-sm mx-auto">
      ${pe.slice(0,5).map(n=>{const i=fe(e,n.id);return`
      <button data-nav-btn="${n.id}" aria-label="${n.label}" aria-current="${i?"page":"false"}"
        class="flex flex-col items-center gap-1 min-w-0 flex-1 transition-all duration-300 ${i?"scale-110":"opacity-60 hover:opacity-100"}">
        <span class="text-xl ${i?"drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]":""}">${n.icon}</span>
        <span class="text-[9px] font-label-caps text-label-caps tracking-wider truncate w-full text-center">${n.label.split(" ")[0]}</span>
        ${i?'<span class="w-1 h-1 rounded-full bg-gold shadow-[0_0_6px_rgba(212,175,55,0.8)]"></span>':""}
      </button>
    `}).join("")}
    </div>
    <div class="flex justify-center mt-1">
      <button data-nav-btn="home" aria-label="Home" class="text-xs opacity-50 hover:opacity-100 transition-opacity">
        <span class="text-lg">🌍</span>
      </button>
    </div>
  `}function Ae(e){return`
    <div class="flex items-center justify-center gap-2 px-6 max-w-4xl mx-auto">
      ${[...pe.slice(0,6),{id:"home",label:"Home",icon:"🌍",angle:315}].map(n=>{const i=fe(e,n.id);return`
      <button data-nav-btn="${n.id}" aria-label="${n.label}" aria-current="${i?"page":"false"}"
        class="group flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300 ${i?"bg-surface-container-high/80 shadow-glow-gold":"hover:bg-surface-container/60"}">
        <span class="text-lg transition-transform duration-300 group-hover:scale-110 ${i?"drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]":""}">${n.icon}</span>
        <span class="font-label-caps text-label-caps tracking-wider ${i?"text-gold":"text-on-surface-variant group-hover:text-on-surface"}">${n.label}</span>
        ${i?'<span class="w-1.5 h-1.5 rounded-full bg-gold shadow-glow-gold"></span>':""}
      </button>
    `}).join('<span class="w-px h-4 bg-white/10 mx-1"></span>')}
    </div>
  `}let F=null,J=null;function Se(){const e=document.getElementById("star-badge-root");e&&(e.innerHTML=`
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
  `,F=document.getElementById("star-badge"),ee(),ce(()=>ee()))}function ee(){const e=C();if(!F)return;const a=document.getElementById("star-count");a&&(a.textContent=e.stars),e.stars>0&&(F.classList.remove("opacity-0","pointer-events-none"),F.classList.add("opacity-100"))}function Ie(e){C();const t={"milestone-10":{icon:"🌟",title:"10 STARS!",desc:"A special memory has been unlocked in Memory Orbit."},"milestone-20":{icon:"💫",title:"20 STARS!",desc:"A hidden message has been revealed."},"milestone-30":{icon:"👑",title:"30 STARS!",desc:"You unlocked the final surprise!"}}[e];if(!t)return;const n=document.getElementById("star-milestone"),i=document.getElementById("milestone-icon"),s=document.getElementById("milestone-title"),r=document.getElementById("milestone-desc");n&&i&&s&&r&&(i.textContent=t.icon,s.textContent=t.title,r.textContent=t.desc,n.style.opacity="1",n.style.pointerEvents="auto",clearTimeout(J),J=setTimeout(()=>{n.style.opacity="0",n.style.pointerEvents="none"},5e3))}let f=null,I=[],v=0,T=!1,A=null,N=null;function Le(){N=document.getElementById("audio-player-root"),N&&je()}function Ce(e){I=e}function je(){N&&(N.innerHTML=`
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
  `)}function me(){const e=document.getElementById("audio-player");e&&(e.classList.remove("opacity-0","translate-y-4","pointer-events-none"),e.classList.add("opacity-100","translate-y-0","pointer-events-auto"))}function P(e){if(!I.length||!N)return;v=e;const a=I[v];Be(a),Re(a.src),me()}function Be(e){const a=document.getElementById("ap-title"),t=document.getElementById("ap-artist");a&&(a.textContent=e.title),t&&(t.textContent=e.artist)}function Re(e){var t,n,i;f&&(f.pause(),A&&clearInterval(A)),f=new Audio,f.src=e,f.preload="metadata",f.addEventListener("loadedmetadata",()=>{const s=document.getElementById("ap-duration");s&&(s.textContent=te(f.duration))}),f.addEventListener("timeupdate",()=>{const s=document.getElementById("ap-progress"),r=document.getElementById("ap-current");s&&f.duration&&(s.style.width=`${f.currentTime/f.duration*100}%`),r&&(r.textContent=te(f.currentTime))}),f.addEventListener("ended",()=>{v<I.length-1?P(v+1):(T=!1,W())}),f.addEventListener("error",()=>{v<I.length-1&&P(v+1)}),f.play().then(()=>{T=!0,W(),be()}).catch(()=>{T=!1,W()}),(t=document.getElementById("ap-play"))==null||t.addEventListener("click",He),(n=document.getElementById("ap-prev"))==null||n.addEventListener("click",Ne),(i=document.getElementById("ap-next"))==null||i.addEventListener("click",Pe);const a=document.getElementById("ap-progress-wrap");a==null||a.addEventListener("click",s=>{if(!f.duration)return;const r=a.getBoundingClientRect(),d=(s.clientX-r.left)/r.width;f.currentTime=d*f.duration})}function He(){f&&(T?(f.pause(),T=!1,A&&clearInterval(A)):f.play().then(()=>{T=!0,be()}).catch(()=>{}),W())}function Ne(){v>0&&P(v-1)}function Pe(){v<I.length-1&&P(v+1)}function W(){const e=document.getElementById("ap-play");e&&(e.textContent=T?"⏸":"▶")}function be(){A&&clearInterval(A);const e=document.querySelectorAll("#ap-visualizer span");A=setInterval(()=>{e.forEach(a=>{const t=Math.random()*14+2;a.style.height=`${t}px`})},200)}function te(e){if(!e||isNaN(e))return"0:00";const a=Math.floor(e/60),t=Math.floor(e%60);return`${a}:${t.toString().padStart(2,"0")}`}function ae(e){const a=C();if(a.visitedSections.length>0&&a.unlockedSections.includes("hub")){w("hub");return}e.innerHTML=`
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
        <p class="font-label-caps text-label-caps text-on-surface-variant/30 tracking-widest">HAPPY 19TH BIRTHDAY</p>
      </div>
    </div>
  `;const t=document.getElementById("welcome-content");requestAnimationFrame(()=>{t.style.transition="opacity 0.8s ease, transform 0.8s ease",t.style.opacity="1",t.style.transform="scale(1)"});const n=document.getElementById("enter-btn");n==null||n.addEventListener("click",()=>{we("hub");const i=document.getElementById("welcome-page");i?(i.style.transition="opacity 0.6s ease, transform 0.6s ease",i.style.opacity="0",i.style.transform="scale(1.05)",setTimeout(()=>w("hub"),600)):w("hub")})}function Oe(){const e=C(),a=[{id:"birthday",label:"Birthday Core",icon:"🌟",desc:"Celebrate!",color:"#ffb3ad"},{id:"memory",label:"Memory Orbit",icon:"📸",desc:"Moments",color:"#c0c0c0"},{id:"manhua",label:"Manhua Realm",icon:"📖",desc:"Read",color:"#a882ff"},{id:"arcade",label:"Gima's Arcade",icon:"🎮",desc:"Play",color:"#82dca0"},{id:"fm",label:"Gima FM",icon:"🎧",desc:"Listen",color:"#82b4ff"},{id:"messages",label:"Messages From Home",icon:"💌",desc:"Read",color:"#d4af37"}];return e.secretPlanetDiscovered?a.push({id:"secret-planet",label:"Secret Planet",icon:"👀",desc:"Found!",color:"#ffb3ad"}):a.push({id:"secret-planet",label:"???",icon:"❓",desc:"??",color:"#444748"}),a}function ze(e){k("hub"),e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative">
      <div class="text-center mb-16 anim-fade-in-up">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🌟 HAPPY 19TH BIRTHDAY, GIMA 🎂</p>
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
  `,De(),Ye(e)}function De(){const e=document.getElementById("constellation-nodes"),a=document.getElementById("constellation-lines");if(!e||!a)return;const t=e.offsetWidth,n=e.offsetHeight,i=t/2,s=n/2,r=Math.min(t,n)*.35,d=Oe(),l=d.map((o,u)=>{const x=u/d.length*Math.PI*2-Math.PI/2;return{...o,x:i+Math.cos(x)*r,y:s+Math.sin(x)*r,angle:x}});let c="";l.forEach((o,u)=>{const x=l[(u+1)%l.length];c+=`<line x1="${o.x}" y1="${o.y}" x2="${x.x}" y2="${x.y}" stroke="white" stroke-width="1" opacity="0.15" />`}),c+=`<circle cx="${i}" cy="${s}" r="3" fill="white" opacity="0.3" />`,l.forEach(o=>{c+=`<line x1="${i}" y1="${s}" x2="${o.x}" y2="${o.y}" stroke="white" stroke-width="0.5" opacity="0.08" />`}),a.innerHTML=c,e.innerHTML="",l.forEach(o=>{const u=document.createElement("button");u.dataset.navigate=o.id,u.className="absolute flex flex-col items-center gap-2 group transition-all duration-300 hover:scale-110",u.style.cssText=`left: ${o.x}px; top: ${o.y}px; transform: translate(-50%, -50%);`,u.setAttribute("aria-label",o.label),u.innerHTML=`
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
    `)}function Ye(e){e.querySelectorAll("[data-navigate]").forEach(a=>{a.addEventListener("click",t=>{t.preventDefault();const n=a.dataset.navigate;w(n)})})}let D=null;function R(){return D===null&&(D=window.matchMedia("(prefers-reduced-motion: reduce)").matches,window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{D=e.matches})),D}function Ge(e,a,t){if(!R())for(let n=0;n<a;n++){const i=document.createElement("div"),s=t[Math.floor(Math.random()*t.length)],r=Math.random()*4+2,d=Math.random()*100,l=Math.random()*2,c=Math.random()*2+2;Object.assign(i.style,{position:"absolute",width:`${r}px`,height:`${r}px`,borderRadius:"50%",backgroundColor:s,left:`${d}%`,bottom:"0",opacity:"0.6",pointerEvents:"none"}),e.appendChild(i),i.animate([{transform:"translateY(0) scale(1)",opacity:.6},{transform:`translateY(-${Math.random()*200+100}px) scale(0)`,opacity:0}],{duration:c*1e3,delay:l*1e3,fill:"forwards"}).finished.then(()=>i.remove())}}function Ue(e){k("birthday"),e.innerHTML=`
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden" id="birthday-page">
      <div id="fireworks-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>
      <div id="confetti-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>

      <div class="text-center relative z-10 max-w-lg mx-auto" id="birthday-content">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-6 anim-fade-in-up">CELEBRATION MODE</p>

        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-4 anim-fade-in-up anim-delay-200 text-shadow-glow">
          HAPPY 19TH
        </h1>
        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-8 anim-fade-in-up anim-delay-400 text-shadow-glow">
          BIRTHDAY, GIMA!
        </h1>
        <p class="text-6xl mb-8 anim-fade-in-scale anim-delay-600">🎉</p>

        <div class="glass-card rounded-xl p-6 md:p-8 mb-8 anim-fade-in-up anim-delay-700">
          <p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed italic">
            19 years of being <span class="text-tertiary">kind to a fault</span>,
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
  `,C().starSources.includes("birthday-core")||y(5,"birthday-core"),R()||(Fe(),We(),Ge(document.getElementById("fireworks-container"),20,["#ffb3ad","#d4af37","#c0c0c0","#a882ff"]))}function Fe(){const e=document.getElementById("fireworks-container");if(!e)return;const a=["#ffb3ad","#d4af37","#c0c0c0","#a882ff","#82dca0"];function t(){const i=Math.random()*100,s=Math.random()*40+10,r=a[Math.floor(Math.random()*a.length)];for(let d=0;d<12;d++){const l=document.createElement("div"),c=d/12*Math.PI*2,o=Math.random()*60+30;l.style.cssText=`
        position: absolute;
        left: ${i}%;
        top: ${s}%;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: ${r};
        box-shadow: 0 0 6px ${r};
        pointer-events: none;
      `,e.appendChild(l),l.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${Math.cos(c)*o}px, ${Math.sin(c)*o}px) scale(0)`,opacity:0}],{duration:1e3+Math.random()*500,easing:"ease-out",fill:"forwards"}).finished.then(()=>l.remove())}}t();const n=setInterval(t,800);setTimeout(()=>clearInterval(n),6e3)}function We(){const e=document.getElementById("confetti-container");if(!e)return;const a=["#ffb3ad","#d4af37","#c0c0c0","#a882ff","#82dca0","#ff82a0"];for(let t=0;t<40;t++){const n=document.createElement("div"),i=a[Math.floor(Math.random()*a.length)],s=Math.random()*8+4,r=Math.random()*4+2;n.style.cssText=`
      position: absolute;
      left: ${Math.random()*100}%;
      top: -10px;
      width: ${s}px;
      height: ${r}px;
      background: ${i};
      border-radius: 1px;
      pointer-events: none;
    `,e.appendChild(n);const d=Math.random()*3e3+2e3,l=Math.random()*2e3,c=(Math.random()-.5)*200;n.animate([{transform:"translateY(0) translateX(0) rotate(0deg)",opacity:1},{transform:`translateY(${window.innerHeight+20}px) translateX(${c}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:d,delay:l,easing:"ease-in",fill:"forwards"}).finished.then(()=>n.remove())}}let m=null;function _e(e,a=0){V(),m=document.createElement("div"),m.id="lightbox",m.className="fixed inset-0 z-[100] flex items-center justify-center",m.setAttribute("role","dialog"),m.setAttribute("aria-label","Media viewer"),m.setAttribute("aria-modal","true");let t=a;function n(){const r=e[t],d=r.type==="video";m.innerHTML=`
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
    `,m.querySelectorAll("[data-close]").forEach(o=>{o.addEventListener("click",V)});const l=m.querySelector("[data-prev]"),c=m.querySelector("[data-next]");l&&l.addEventListener("click",o=>{o.stopPropagation(),t>0&&(t--,n())}),c&&c.addEventListener("click",o=>{o.stopPropagation(),t<e.length-1&&(t++,n())})}n(),document.body.appendChild(m),document.body.style.overflow="hidden";const i=r=>{r.key==="Escape"&&V(),r.key==="ArrowLeft"&&t>0&&(t--,n()),r.key==="ArrowRight"&&t<e.length-1&&(t++,n())};document.addEventListener("keydown",i),m._handleKey=i;let s=0;m.addEventListener("touchstart",r=>{s=r.touches[0].clientX},{passive:!0}),m.addEventListener("touchend",r=>{const d=s-r.changedTouches[0].clientX;Math.abs(d)>50&&(d>0&&t<e.length-1&&(t++,n()),d<0&&t>0&&(t--,n()))},{passive:!0})}function V(){m&&(m._handleKey&&document.removeEventListener("keydown",m._handleKey),m.remove(),m=null,document.body.style.overflow="")}let H=null;async function qe(){try{H=await(await fetch("/data/media.json")).json()}catch{H={photos:[],videos:[]}}}async function Ve(e){k("memory"),H||await qe();const a=[...H.photos.map(t=>({...t,type:"photo"})),...H.videos.map(t=>({...t,type:"video"}))];e.innerHTML=`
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
  `,de("memory-orbit")||y(10,"memory-orbit"),e.querySelectorAll(".memory-item").forEach(t=>{t.addEventListener("click",()=>{const n=parseInt(t.dataset.index),i=a.map(s=>({src:s.src,type:s.type}));_e(i,n)})})}const Ke=[{id:"awakening",title:"THE AWAKENING REALM",subtitle:"Chapter 19 — The Birthday Quest",panels:[{bg:"from-purple-900/30 via-surface to-surface",shape:"sphere",shapeColor:"rgba(168, 130, 255, 0.3)",text:"In the vast cosmos of another year, a new light begins to stir...",speaker:null},{bg:"from-purple-900/20 via-tertiary-container/10 to-surface",shape:"rings",shapeColor:"rgba(168, 130, 255, 0.2)",text:'The universe whispers: "Today, we celebrate a soul of kindness."',speaker:"Narrator"},{bg:"from-purple-900/20 via-surface to-surface",shape:"burst",shapeColor:"rgba(255, 179, 173, 0.3)",text:"And so the Birthday Quest begins — a journey through 19 realms of wonder.",speaker:null}]},{id:"speed",title:"THE SPEED REALM",subtitle:"Racing Through Memories",panels:[{bg:"from-green-900/30 via-surface to-surface",shape:"lines",shapeColor:"rgba(130, 220, 160, 0.3)",text:"Through the corridors of time, memories flash like streaks of light.",speaker:"Narrator"},{bg:"from-green-900/20 via-surface to-surface",shape:"particles",shapeColor:"rgba(130, 220, 160, 0.2)",text:"Games played, songs sung, pages turned, chapters read...",speaker:null},{bg:"from-green-900/20 via-tertiary-container/10 to-surface",shape:"trail",shapeColor:"rgba(212, 175, 55, 0.3)",text:"Every moment a stepping stone, every challenge overcome with grace.",speaker:"Narrator"}]},{id:"fairytale",title:"THE FAIRYTALE REALM",subtitle:"Where Dreams Take Shape",panels:[{bg:"from-pink-900/30 via-surface to-surface",shape:"stars",shapeColor:"rgba(255, 179, 173, 0.3)",text:"In this realm, kindness is the magic that opens every door.",speaker:"Narrator"},{bg:"from-pink-900/20 via-surface to-surface",shape:"glow",shapeColor:"rgba(255, 179, 173, 0.2)",text:'"You have taught me that strength does not necessarily lie in loudness."',speaker:"The Stars"},{bg:"from-pink-900/20 via-gold/10 to-surface",shape:"crown",shapeColor:"rgba(212, 175, 55, 0.4)",text:"And with every year, the story grows more beautiful.",speaker:null}]}];function Xe(e){k("manhua"),e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-2xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">📖 MANHUA REALM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">CHAPTER 19</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">THE BIRTHDAY QUEST</p>
        </div>

        <div id="manhua-chapters" class="space-y-16">
          ${Ke.map((a,t)=>`
            <div class="manhua-chapter anim-fade-in-up" style="animation-delay: ${t*200}ms;">
              <div class="flex items-center gap-3 mb-6">
                <span class="w-8 h-8 rounded-full bg-tertiary/10 border border-tertiary/20 flex items-center justify-center text-tertiary font-label-caps text-label-caps">${t+1}</span>
                <div>
                  <h2 class="font-headline-md text-headline-md text-on-background">${a.title}</h2>
                  <p class="font-label-caps text-label-caps text-on-surface-variant">${a.subtitle}</p>
                </div>
              </div>

              <div class="space-y-4">
                ${a.panels.map((n,i)=>`
                  <div class="manhua-panel glass-card rounded-xl overflow-hidden relative border border-white/5" style="animation-delay: ${(t*3+i)*100}ms;">
                    <div class="absolute inset-0 bg-gradient-to-br ${n.bg} pointer-events-none"></div>
                    <div class="relative p-6 md:p-8 min-h-[160px] flex flex-col justify-between">
                      <div class="absolute top-4 right-4 w-24 h-24 pointer-events-none opacity-60">
                        ${Ze(n.shape,n.shapeColor)}
                      </div>
                      <div class="relative z-10">
                        ${n.speaker?`<p class="font-label-caps text-label-caps text-tertiary mb-3 tracking-wider">${n.speaker.toUpperCase()}</p>`:""}
                        <p class="font-body-lg text-body-lg text-on-surface leading-relaxed max-w-md">${n.text}</p>
                      </div>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <div class="mt-16 text-center glass-card rounded-xl p-8 anim-fade-in-scale anim-delay-1000">
          <p class="font-label-caps text-label-caps text-gold tracking-[0.3em] mb-4">CHAPTER COMPLETE</p>
          <p class="font-headline-md text-headline-md text-on-background mb-2">REWARD: +19 YEARS UNLOCKED</p>
          <p class="text-4xl">🎉</p>
        </div>
      </div>
    </div>
  `,de("manhua-realm")||y(10,"manhua-realm")}function Ze(e,a){switch(e){case"sphere":return`<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${a}, transparent); filter: blur(8px);"></div>`;case"rings":return`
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
      `;default:return`<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${a}, transparent);"></div>`}}let S=null;async function Qe(){try{S=await(await fetch("/data/music.json")).json()}catch{S=[]}}async function Je(e){k("fm"),S||await Qe(),Ce(S),e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-lg mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎧 GIMA FM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">PLAYLIST</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">"Songs for your universe."</p>
        </div>

        <div class="space-y-3" id="fm-playlist">
          ${S.map((a,t)=>`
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
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${S.length} TRACKS</p>
        </div>
      </div>
    </div>
  `,e.querySelectorAll(".fm-track").forEach(a=>{a.addEventListener("click",()=>{const t=parseInt(a.dataset.index);P(t),me(),e.querySelectorAll(".fm-track").forEach(n=>n.classList.remove("ring-1","ring-tertiary/30")),a.classList.add("ring-1","ring-tertiary/30")})})}const _={warm:{bg:"rgba(255, 179, 173, 0.08)",border:"rgba(255, 179, 173, 0.2)",text:"#ffb3ad"},purple:{bg:"rgba(168, 130, 255, 0.08)",border:"rgba(168, 130, 255, 0.2)",text:"#a882ff"},blue:{bg:"rgba(130, 180, 255, 0.08)",border:"rgba(130, 180, 255, 0.2)",text:"#82b4ff"},green:{bg:"rgba(130, 220, 160, 0.08)",border:"rgba(130, 220, 160, 0.2)",text:"#82dca0"},gold:{bg:"rgba(212, 175, 55, 0.08)",border:"rgba(212, 175, 55, 0.2)",text:"#d4af37"},rose:{bg:"rgba(255, 130, 160, 0.08)",border:"rgba(255, 130, 160, 0.2)",text:"#ff82a0"},silver:{bg:"rgba(192, 192, 192, 0.08)",border:"rgba(192, 192, 192, 0.2)",text:"#c0c0c0"}};function et(e){const a=_[e.accent]||_.silver,t=document.createElement("article");t.className="glass-card rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02]",t.style.borderLeft=`3px solid ${a.border}`,t.setAttribute("role","button"),t.setAttribute("tabindex","0"),t.setAttribute("aria-label",`Message from ${e.name}`);const n=e.name.charAt(0).toUpperCase(),i=e.category==="family"?"FAMILY":"FRIEND",s=e.role||"";return t.innerHTML=`
    <div class="p-5 flex items-start gap-4">
      <div class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold" style="background: ${a.bg}; border: 1px solid ${a.border}; color: ${a.text};">
        ${n}
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 mb-1">
          <h3 class="font-headline-md text-base font-semibold text-on-background truncate">${e.name}</h3>
          <span class="text-xs font-label-caps tracking-wider px-2 py-0.5 rounded-full" style="background: ${a.bg}; color: ${a.text};">${i}</span>
        </div>
        ${s?`<p class="font-label-caps text-label-caps text-on-surface-variant mb-1">${s}</p>`:""}
        <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">${e.message.split(`
`)[0]}</p>
      </div>
      <span class="text-xl flex-shrink-0 opacity-40">${e.icon||"✦"}</span>
    </div>
  `,t}function ne(e){const a=_[e.accent]||_.silver,t=document.createElement("div");t.id="message-modal",t.className="fixed inset-0 z-[100] flex items-center justify-center p-4",t.setAttribute("role","dialog"),t.setAttribute("aria-label",`Message from ${e.name}`),t.setAttribute("aria-modal","true");const n=e.message.replace(/\n/g,"<br>");return t.innerHTML=`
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
  `,t.querySelectorAll("[data-close]").forEach(i=>{i.addEventListener("click",()=>t.remove())}),t.addEventListener("click",i=>{(i.target===t||i.target.dataset.close!==void 0)&&t.remove()}),document.addEventListener("keydown",function i(s){s.key==="Escape"&&(t.remove(),document.removeEventListener("keydown",i))}),t}let M=null;async function tt(){try{M=await(await fetch("/data/wishes.json")).json()}catch{M=[]}}async function at(e){k("messages"),M||await tt();const a=M.filter(n=>n.category==="family"),t=M.filter(n=>n.category==="friends");e.innerHTML=`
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
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${M.length} WISHES COLLECTED</p>
        </div>
      </div>
    </div>
  `,document.querySelectorAll(".wish-trigger").forEach(n=>{const i=M.find(r=>r.id===n.dataset.wishId);if(!i)return;const s=et(i);n.replaceWith(s),s.addEventListener("click",()=>{document.body.appendChild(ne(i))}),s.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),document.body.appendChild(ne(i)))})})}function nt(e){k("secret-planet"),C().secretPlanetDiscovered?xe(e):st(e)}function st(e){var a;e.innerHTML=`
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
  `,(a=document.getElementById("investigate-btn"))==null||a.addEventListener("click",()=>{const t=document.getElementById("planet-silhouette");if(t){const n=t.querySelector("div");n&&(n.style.filter="brightness(1) drop-shadow(0 0 40px rgba(255, 179, 173, 0.8))",n.style.transition="filter 1.5s ease-in-out")}setTimeout(()=>{Ee(),y(30,"secret-planet"),xe(e)},1500)})}function xe(e){e.innerHTML=`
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
  `}function it(e){k("home"),e.innerHTML=`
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
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">19 YEARS.</h1>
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
          <h2 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background text-shadow-glow mb-4">HAPPY 19TH BIRTHDAY, GIMA ❤️</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">
            "From your family, your friends, and everyone lucky enough to know you."
          </p>
        </div>
      </div>
    </div>
  `}const he=[{id:"bubble-pop",label:"Birthday Bubble Pop",icon:"🫧",desc:"Pop the bubbles!"},{id:"word-challenge",label:"Word Challenge",icon:"🔤",desc:"Unscramble the word"},{id:"sudoku",label:"Birthday Sudoku",icon:"🔢",desc:"Fill the grid"},{id:"ball-sort",label:"Ball Sort",icon:"🎱",desc:"Sort the colors"},{id:"pics-word",label:"4 Pics 1 Word",icon:"🖼️",desc:"Guess the word"},{id:"maze",label:"Birthday Maze",icon:"🏁",desc:"Find the exit"}];function rt(e){k("arcade"),e.innerHTML=`
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎮 GIMA'S ARCADE</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">CHOOSE A GAME</h1>
          <p class="font-body-md text-body-md text-on-surface-variant">Earn Birthday Stars by completing games!</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          ${he.map((a,t)=>`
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
  `,e.querySelectorAll(".arcade-card").forEach(a=>{a.addEventListener("click",()=>{w(`arcade/${a.dataset.game}`)})})}function lt(e,a){var n;const t=he.find(i=>i.id===a);if(!t){w("arcade");return}return e.innerHTML=`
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
  `,(n=document.getElementById("back-btn"))==null||n.addEventListener("click",()=>w("arcade")),document.getElementById("game-area")}function ot(e){if(!e)return;const a=["#ffb3ad","#d4af37","#a882ff","#82dca0","#82b4ff","#ff82a0"];let t=0;const n=15;e.innerHTML=`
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
  `;const i=document.getElementById("bp-field"),s=document.getElementById("bp-score"),r=document.getElementById("bp-complete");function d(){if(t>=n)return;const c=document.createElement("button"),o=Math.random()*30+30,u=a[Math.floor(Math.random()*a.length)],x=Math.random()*(i.offsetWidth-o),g=Math.random()*3e3+2e3;c.className="absolute rounded-full cursor-pointer transition-transform hover:scale-110 active:scale-90",c.style.cssText=`
      width: ${o}px; height: ${o}px;
      left: ${x}px; bottom: -${o}px;
      background: radial-gradient(circle at 30% 30%, ${u}cc, ${u}66);
      box-shadow: 0 0 ${o/3}px ${u}40;
    `,c.setAttribute("aria-label","Pop bubble"),c.addEventListener("click",()=>{R()?c.remove():c.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.5)",opacity:0}],{duration:200,fill:"forwards"}).finished.then(()=>c.remove()),t++,s.textContent=t,t>=n&&(B("bubble-pop")||(y(5,"bubble-pop"),j("bubble-pop")),r.classList.remove("hidden"))}),i.appendChild(c),R()?(c.style.transition=`bottom ${g}ms linear`,requestAnimationFrame(()=>{c.style.bottom=`${i.offsetHeight+o}px`})):c.animate([{transform:"translateY(0)",opacity:.8},{transform:`translateY(-${i.offsetHeight+o*2}px)`,opacity:.3}],{duration:g,easing:"linear",fill:"forwards"}),setTimeout(()=>c.remove(),g+100)}const l=setInterval(()=>{if(t>=n){clearInterval(l);return}d()},R()?500:400);for(let c=0;c<5;c++)setTimeout(d,c*200)}const Y=[{word:"BIRTHDAY",hint:"Today we celebrate this!"},{word:"GIMA",hint:"The birthday girl!"},{word:"UNIVERSE",hint:"This is GIMA's ___"},{word:"CELEBRATE",hint:"What we're doing right now"},{word:"NINETEEN",hint:"The magic number"},{word:"KINDNESS",hint:"One of GIMA's defining traits"}];function ct(e){if(!e)return;let a=0,t=0;function n(s){const r=s.split("");for(let d=r.length-1;d>0;d--){const l=Math.floor(Math.random()*(d+1));[r[d],r[l]]=[r[l],r[d]]}return r.join("")===s&&s.length>1&&([r[0],r[1]]=[r[1],r[0]]),r.join("")}function i(){const s=Y[a],r=n(s.word);e.innerHTML=`
      <div class="text-center mb-8">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">WORD ${a+1} OF ${Y.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${t}</span></p>
      </div>

      <div class="glass-card rounded-xl p-6 mb-6">
        <p class="font-label-caps text-label-caps text-tertiary mb-4">HINT: ${s.hint}</p>
        <div class="flex flex-wrap justify-center gap-2 mb-6">
          ${r.split("").map((u,x)=>`
            <span class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-surface-container-highest border border-white/10 flex items-center justify-center font-headline-md text-lg text-on-background">${u}</span>
          `).join("")}
        </div>
        <div class="flex flex-col items-center gap-4">
          <input id="wc-input" type="text" maxlength="${s.word.length}" autocomplete="off" autocapitalize="characters" placeholder="Type your answer..."
                 class="w-full max-w-xs bg-surface-container border border-white/10 rounded-lg px-4 py-3 text-center font-headline-md text-lg text-on-background placeholder:text-on-surface-variant/30 focus:outline-none focus:border-tertiary/50 transition-colors" aria-label="Your answer" />
          <button id="wc-submit" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary px-6 py-2">SUBMIT</button>
        </div>
        <p id="wc-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
      </div>
    `;const d=document.getElementById("wc-input"),l=document.getElementById("wc-submit"),c=document.getElementById("wc-feedback");function o(){d.value.trim().toUpperCase()===s.word?(t++,c.textContent="✅ Correct!",c.className="mt-4 font-body-md text-body-md text-center h-6 text-green-400",setTimeout(()=>{a++,a>=Y.length?(B("word-challenge")||(y(5,"word-challenge"),j("word-challenge")),e.innerHTML=`
              <div class="text-center anim-fade-in-scale">
                <p class="text-4xl mb-4">🔤</p>
                <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${t} / ${Y.length}</p>
                <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
              </div>
            `):i()},800)):(c.textContent="❌ Try again!",c.className="mt-4 font-body-md text-body-md text-center h-6 text-tertiary",d.value="",d.focus())}l.addEventListener("click",o),d.addEventListener("keydown",u=>{u.key==="Enter"&&o()})}i()}const dt=[{grid:[[1,0,0,4],[0,4,1,0],[0,1,4,0],[4,0,0,1]],solution:[[1,3,2,4],[2,4,1,3],[3,1,4,2],[4,2,3,1]]}];function ut(e){var i;if(!e)return;const a=dt[0],t=a.grid.map(s=>[...s]),n=a.solution;e.innerHTML=`
    <div class="text-center mb-6">
      <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FILL THE 4×4 GRID</p>
      <p class="font-body-sm text-sm text-on-surface-variant">Each row, column, and 2×2 box must contain 1-4 (no repeats)</p>
    </div>
    <div class="flex justify-center mb-6">
      <div class="grid grid-cols-4 gap-1 w-fit" id="sudoku-grid">
        ${t.map((s,r)=>s.map((d,l)=>{const c=a.grid[r][l]!==0;return`<input type="number" min="1" max="5" value="${d||""}" 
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
  `,(i=document.getElementById("sudoku-check"))==null||i.addEventListener("click",()=>{const s=e.querySelectorAll('input[type="number"]');let r=!0;const d=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];if(s.forEach(o=>{const u=parseInt(o.dataset.row),x=parseInt(o.dataset.col),g=parseInt(o.value);if(!g||g<1||g>4){r=!1;return}d[u][x]=g}),!r){document.getElementById("sudoku-feedback").textContent="Fill all cells with numbers 1-4.",document.getElementById("sudoku-feedback").className="mt-4 font-body-md text-body-md h-6 text-tertiary";return}let l=!0;for(let o=0;o<4;o++)for(let u=0;u<4;u++)d[o][u]!==n[o][u]&&(l=!1);const c=document.getElementById("sudoku-feedback");l?(c.textContent="✅ Perfect!",c.className="mt-4 font-body-md text-body-md h-6 text-green-400",B("sudoku")||(y(5,"sudoku"),j("sudoku")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🔢</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},800)):(c.textContent="❌ Not quite right. Try again!",c.className="mt-4 font-body-md text-body-md h-6 text-tertiary")})}const se=["#ffb3ad","#a882ff","#82dca0","#d4af37"];function pt(e){if(!e)return;let a=i(),t=null,n=0;function i(){const l=[...se,...se];for(let c=l.length-1;c>0;c--){const o=Math.floor(Math.random()*(c+1));[l[c],l[o]]=[l[o],l[c]]}return[l.slice(0,3),l.slice(3,6),l.slice(6,8),[]]}function s(){return a.every(l=>l.length===0?!0:l.length!==4?!1:l.every(c=>c===l[0]))}function r(){e.innerHTML=`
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
    `,e.querySelectorAll("[data-tube]").forEach(l=>{l.addEventListener("click",()=>d(parseInt(l.dataset.tube)))}),s()&&(B("ball-sort")||(y(5,"ball-sort"),j("ball-sort")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🎱</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">SORTED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${n}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},300))}function d(l){if(t===null)a[l].length>0&&(t=l,r());else{if(t===l){t=null,r();return}const c=a[t],o=a[l],u=c[c.length-1];o.length===0||o[o.length-1]===u?o.length<4?(o.push(c.pop()),n++,t=null,r()):(t=null,r()):(a[l].length>0?t=l:t=null,r())}}r()}const G=[{images:["🎵","🎂","🎁","🌟"],answer:"BIRTHDAY",options:["BIRTHDAY","CELEBRATE","PARTY","GIFT"]},{images:["🎮","🎯","🏆","⭐"],answer:"ARCADE",options:["GAMES","ARCADE","PLAY","SPORT"]},{images:["📖","✨","🐉","⚔️"],answer:"MANHUA",options:["NOVEL","COMIC","MANHUA","STORY"]},{images:["🎵","🎧","🎤","🎶"],answer:"MUSIC",options:["SOUND","MUSIC","SING","BEAT"]}];function ft(e){if(!e)return;let a=0,t=0;function n(){const i=G[a];e.innerHTML=`
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">PUZZLE ${a+1} OF ${G.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${t}</span></p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-6 max-w-xs mx-auto">
        ${i.images.map(s=>`
          <div class="glass-card rounded-xl aspect-square flex items-center justify-center text-4xl md:text-5xl border border-white/5">
            ${s}
          </div>
        `).join("")}
      </div>

      <div class="flex flex-wrap justify-center gap-3" id="pw-options">
        ${i.options.map(s=>`
          <button class="pw-option portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface px-4 py-2 text-sm" data-option="${s}">${s}</button>
        `).join("")}
      </div>

      <p id="pw-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
    `,e.querySelectorAll(".pw-option").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.option,d=document.getElementById("pw-feedback");r===i.answer?(t++,d.textContent="✅ Correct!",d.className="mt-4 font-body-md text-body-md text-center h-6 text-green-400",e.querySelectorAll(".pw-option").forEach(l=>l.classList.add("opacity-30","pointer-events-none")),s.classList.remove("opacity-30"),s.classList.add("ring-2","ring-green-400"),setTimeout(()=>{a++,a>=G.length?(B("pics-word")||(y(5,"pics-word"),j("pics-word")),e.innerHTML=`
                <div class="text-center anim-fade-in-scale">
                  <p class="text-4xl mb-4">🖼️</p>
                  <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                  <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${t} / ${G.length}</p>
                  <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
                </div>
              `):n()},800)):(d.textContent="❌ Try again!",d.className="mt-4 font-body-md text-body-md text-center h-6 text-tertiary",s.classList.add("opacity-30","pointer-events-none"))})})}n()}const $=7;function mt(e){if(!e)return;const a=bt($,$);let t={r:0,c:0};const n={r:$-1,c:$-1};let i=0;function s(){var l,c,o,u;e.innerHTML=`
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FIND THE EXIT 🏁</p>
        <p class="font-body-md text-body-md text-on-surface">Moves: <span class="text-tertiary font-bold">${i}</span></p>
      </div>
      <div class="flex justify-center mb-4">
        <div class="grid gap-0.5 w-fit" style="grid-template-columns: repeat(${$}, 1fr);" id="maze-grid">
          ${a.map((x,g)=>x.map((ge,X)=>{const Z=g===t.r&&X===t.c,ve=g===n.r&&X===n.c,z=ge;return`<div class="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative ${[z.n?"border-t":"",z.s?"border-b":"",z.e?"border-r":"",z.w?"border-l":""].filter(Boolean).join(" ")} border-white/20 bg-surface-container">
              ${Z?'<div class="w-6 h-6 md:w-7 md:h-7 rounded-full bg-tertiary shadow-glow-tertiary"></div>':""}
              ${ve&&!Z?'<span class="text-lg">🏁</span>':""}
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
    `,(l=document.getElementById("maze-up"))==null||l.addEventListener("click",()=>r("n")),(c=document.getElementById("maze-left"))==null||c.addEventListener("click",()=>r("w")),(o=document.getElementById("maze-down"))==null||o.addEventListener("click",()=>r("s")),(u=document.getElementById("maze-right"))==null||u.addEventListener("click",()=>r("e"))}function r(l){if(!a[t.r][t.c][l]){const o=t.r+(l==="s"?1:l==="n"?-1:0),u=t.c+(l==="e"?1:l==="w"?-1:0);o>=0&&o<$&&u>=0&&u<$&&(t={r:o,c:u},i++,s(),d())}}function d(){t.r===n.r&&t.c===n.c&&(B("maze")||(y(5,"maze"),j("maze")),setTimeout(()=>{e.innerHTML=`
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🏁</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">ESCAPED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${i}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `},300))}document.addEventListener("keydown",function l(c){if(!document.getElementById("maze-grid")){document.removeEventListener("keydown",l);return}const o={ArrowUp:"n",ArrowDown:"s",ArrowLeft:"w",ArrowRight:"e"};o[c.key]&&(c.preventDefault(),r(o[c.key]))}),s()}function bt(e,a){const t=[];for(let s=0;s<e;s++){t[s]=[];for(let r=0;r<a;r++)t[s][r]={n:!0,s:!0,e:!0,w:!0,visited:!1}}const n=[],i=t[0][0];for(i.visited=!0,n.push({r:0,c:0});n.length>0;){const{r:s,c:r}=n[n.length-1],d=[];if(s>0&&!t[s-1][r].visited&&d.push({r:s-1,c:r,dir:"n"}),s<e-1&&!t[s+1][r].visited&&d.push({r:s+1,c:r,dir:"s"}),r<a-1&&!t[s][r+1].visited&&d.push({r:s,c:r+1,dir:"e"}),r>0&&!t[s][r-1].visited&&d.push({r:s,c:r-1,dir:"w"}),d.length===0)n.pop();else{const l=d[Math.floor(Math.random()*d.length)],c={n:"s",s:"n",e:"w",w:"e"};t[s][r][l.dir]=!1,t[l.r][l.c][c[l.dir]]=!1,t[l.r][l.c].visited=!0,n.push({r:l.r,c:l.c})}}return t}const b=document.getElementById("main-content");ye();Se();Le();let ie=[];ce(e=>{const a=e.milestones.filter(t=>!ie.includes(t));a.length>0&&a.forEach(t=>Ie(t)),ie=[...e.milestones]});const re={"bubble-pop":ot,"word-challenge":ct,sudoku:ut,"ball-sort":pt,"pics-word":ft,maze:mt};function xt(e){b.style.opacity="0",b.style.transform="scale(0.98)",b.style.transition="opacity 0.3s ease, transform 0.3s ease",setTimeout(()=>{if(b.innerHTML="",e==="welcome")ae(b),h(e);else if(e==="hub")ze(b),h(e);else if(e==="birthday")Ue(b),h(e);else if(e==="memory")Ve(b),h(e);else if(e==="manhua")Xe(b),h(e);else if(e==="fm")Je(b),h(e);else if(e==="messages")at(b),h(e);else if(e==="secret-planet")nt(b),h(e);else if(e==="home")it(b),h(e);else if(e==="arcade")rt(b),h(e);else if(e.startsWith("arcade/")){const a=e.split("/")[1],t=lt(b,a);h("arcade"),t&&re[a]&&re[a](t)}else ae(b);requestAnimationFrame(()=>{b.style.opacity="1",b.style.transform="scale(1)"}),window.scrollTo(0,0)},150)}$e(xt);let le;window.addEventListener("resize",()=>{clearTimeout(le),le=setTimeout(()=>{const e=Me();h(e)},250)});document.addEventListener("keydown",e=>{e.key==="s"&&e.shiftKey&&e.ctrlKey&&w("secret-planet")});
