/*
 * Static deobfuscation of host-1.js (VPLINK / AROLINK handler).
 * The Base64 -> XOR 0x5E -> new Function wrapper was replaced with its decoded source.
 * The original loader behavior and anti-debug / DevTools handling are intentionally retained.
 * This file was not executed during deobfuscation.
 */
(function () {
  try {
    var s = document.currentScript || document.querySelector(
      'script[src*="rabindra"],script[src*="bhootbypass"],script[src*="pages.dev"]'
    );
    window.__rabBase = (s && s.src)
      ? s.src.replace(/\/(r|e\/[^/?#]+)\.js.*$/, '')
      : (window.__rabBase || '');
    if (s && s.parentNode) s.parentNode.removeChild(s);
  } catch (e) {}

  (function () {
    var _k = function () {
      try {
        var t0 = performance.now();
        (function () {}).constructor('debugger')();
        if (performance.now() - t0 > 70) {
          document.documentElement.innerHTML = '';
          window.location.replace('about:blank');
        }
      } catch (e) {}
    };
    setInterval(_k, 120);
    window.addEventListener('resize', function () {
      if (!/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) &&
          ((window.outerWidth - window.innerWidth > 160) ||
           (window.outerHeight - window.innerHeight > 160))) {
        document.documentElement.innerHTML = '';
        window.location.replace('about:blank');
      }
    }, true);
    window.addEventListener('keydown', function (e) {
      if (e.keyCode === 123 ||
          (e.ctrlKey && e.shiftKey &&
           (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) ||
          (e.ctrlKey && e.keyCode === 85)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }, true);
    window.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }, true);
    setInterval(function () {
      try { console.clear(); } catch (e) {}
    }, 1000);
  })();

  try {
    // Decoded application payload begins here.
if (typeof GM_info === 'undefined' && typeof GM === 'undefined' && typeof unsafeWindow === 'undefined' && !(typeof window !== 'undefined' && window.external && window.external.Tampermonkey)) {

(()=>{
    const d = document;
    if (d.getElementById("__rabindra_vp_aro_modal")) return;

    // --- POPUP IMMUNITY SHIELD ---
    window.open = function(url) {
        if (url && typeof url === 'string' && url !== 'about:blank' && !url.startsWith('javascript:') && !url.includes('smarttechandfinguide.blogspot.com')) {
            window.location.href = url;
        }
        return window;
    };
    window.alert = function() {};
    window.sendAdData = window.sendAdData || function() {};

    try {
        const origAnchorClick = HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click = function() {
            if (this.href && this.href.includes('smarttechandfinguide.blogspot.com')) {
                return origAnchorClick.apply(this, arguments);
            }
            this.removeAttribute('target');
            this.target = '_self';
            return origAnchorClick.apply(this, arguments);
        };
    } catch(e) {}

    const neutralizePopups = () => {
        try {
            d.querySelectorAll('a[target="_blank"]:not([href*="smarttechandfinguide.blogspot.com"]), a#btn1, a#btn7').forEach(a => {
                a.removeAttribute('target');
                a.target = '_self';
            });
        } catch(e) {}
    };
    neutralizePopups();
    setInterval(neutralizePopups, 200);

    // --- Engine 1: VPLINK (55s countdown + 5s DONE hold) ---
    const runVplink = function(){
        (()=>{document.cookie="adcadg=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="eonudb=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="user_in=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";document.cookie="user_eiop1=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";["adOverlay","ggd-container","block-cont-1"].forEach(i=>{let e=document.getElementById(i);if(e)e.remove()});let g=document.getElementById("gcont");if(g)g.style.position="static";try{if(typeof counter!=="undefined")clearInterval(counter);if(typeof monitor!=="undefined")clearInterval(monitor)}catch(e){}let run=(i,el)=>{try{window.count=-1;if(typeof timer==="function")timer();if(typeof counter!=="undefined")clearInterval(counter)}catch(e){}el.style.display="block";let t=el.matches("a,button")?el:(el.querySelector("a,button")||el);let a=t.closest("a");if(a)a.removeAttribute("target");if(i==="cross-snp2"){document.cookie="_uocat=value; path=/; max-age=86400";if(a&&a.href){location.href=a.href;return}}if(i==="btn7"){let b1=document.getElementById("btn1");if(b1)b1.removeAttribute("target");t.click();return}let o=window.open;window.open=u=>{location.href=u};try{t.click()}finally{window.open=o}};for(let i of["tp-snp2","cross-snp2"]){let el=document.getElementById(i);if(el){run(i,el);return}}for(let i of["btn7","cs-block-snp","getlink","btn1","btn6"]){let el=document.getElementById(i);if(el){if(window.__bmT)return;window.__bmT=1;const timerOverlay = document.createElement('div');
timerOverlay.className = 'shn-root';
timerOverlay.setAttribute('aria-hidden', 'true');
const gradientId = 'shnGrad_' + Math.random().toString(36).slice(2);
timerOverlay.innerHTML = `
  <div class="shn-count">
    <canvas width="320" height="320"></canvas>
    <div class="shn-comet"></div>
    <div class="shn-orb shn-o1"><i></i></div>
    <svg viewBox="0 0 220 220">
      <defs>
        <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style="stop-color:hsl(var(--h3),100%,58%)"/>
          <stop offset="50%" style="stop-color:hsl(var(--h),100%,60%)"/>
          <stop offset="100%" style="stop-color:hsl(var(--h2),100%,60%)"/>
        </linearGradient>
      </defs>
      <circle class="shn-track" cx="110" cy="110" r="105"/>
      <circle class="shn-bar" cx="110" cy="110" r="105" stroke="url(#${gradientId})"/>
    </svg>
    <div class="shn-globe"><div class="shn-w shn-w3"></div><div class="shn-w shn-w1"></div><div class="shn-w shn-w2"></div></div>
    <div class="shn-orb shn-o2"><i></i></div>
    <div class="shn-shock"></div>
    <div class="shn-glow"></div>
    <div class="shn-num"><b>55</b><small>SECONDS</small></div>
  </div>`;

const timerStyle = document.createElement('style');
timerStyle.id = '__rab_vp_timer_style';
timerStyle.textContent = `
  .shn-root{--h:275;--h2:335;--h3:205;position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
    background:transparent;pointer-events:none;z-index:2147483000;box-sizing:border-box}
  .shn-root *{box-sizing:border-box;margin:0;padding:0}
  .shn-count{position:relative;width:220px;height:220px;font-family:"Segoe UI",Roboto,Arial,sans-serif}
  .shn-count canvas{position:absolute;left:-50px;top:-50px;width:320px;height:320px}
  .shn-count::before{content:"";position:absolute;inset:-34px;border-radius:50%;background:none}
  .shn-comet{position:absolute;inset:-12px;border-radius:50%;animation:shn-spin 1.6s linear infinite;
    background:conic-gradient(from 0deg,transparent 0 40%,hsla(var(--h3),100%,60%,.25) 58%,hsl(var(--h),100%,56%) 80%,hsl(var(--h2),100%,62%) 100%);
    -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));
            mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 4px));
    filter:drop-shadow(0 0 1px rgba(10,0,30,.6)) drop-shadow(0 0 8px hsl(var(--h),100%,60%)) drop-shadow(0 0 12px hsl(var(--h2),100%,60%))}
  .shn-count>svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible}
  .shn-track{fill:none;stroke:hsla(var(--h),60%,35%,.4);stroke-width:4}
  .shn-bar{fill:none;stroke-width:4;stroke-linecap:round;
    filter:drop-shadow(0 0 1px rgba(10,0,30,.6)) drop-shadow(0 0 6px hsl(var(--h2),100%,60%));transition:stroke-dashoffset 1s linear}
  .shn-globe{position:absolute;inset:16px;border-radius:50%;overflow:hidden;
    background:radial-gradient(circle at 30% 25%,hsla(var(--h3),100%,60%,.25),transparent 55%),
               linear-gradient(transparent,transparent);
    border:2px solid transparent;
    box-shadow:0 0 24px hsla(var(--h),100%,55%,.5),0 0 34px hsla(var(--h2),100%,55%,.3),inset 0 0 26px hsla(var(--h3),100%,55%,.35),inset 0 0 40px hsla(var(--h2),100%,55%,.2);
    outline:2px solid hsla(var(--h2),100%,70%,.6);outline-offset:-2px}
  .shn-w{position:absolute;left:-50%;width:200%;height:200%;top:100%;border-radius:42%;animation:shn-spin 7s linear infinite;transition:top 1s linear}
  .shn-w1{background:hsla(var(--h),100%,55%,.5)}
  .shn-w2{background:hsla(var(--h2),100%,65%,.32);border-radius:37%;animation-duration:11s;animation-direction:reverse}
  .shn-w3{background:hsla(var(--h3),100%,60%,.28);border-radius:40%;animation-duration:15s}
  .shn-orb{position:absolute;border-radius:50%;animation:shn-spin 3.2s linear infinite}
  .shn-orb i{position:absolute;top:0;left:50%;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#fff;
    box-shadow:0 0 12px 4px hsl(var(--h2),100%,60%),0 0 26px 9px hsla(var(--h2),100%,60%,.5)}
  .shn-o1{inset:-26px;animation-duration:5s}
  .shn-o1 i{width:6px;height:6px;margin-left:-3px;box-shadow:0 0 12px 4px hsl(var(--h3),100%,60%),0 0 26px 9px hsla(var(--h3),100%,60%,.5)}
  .shn-o2{inset:6px;animation-duration:1.9s;animation-direction:reverse}
  .shn-shock{position:absolute;inset:8px;border-radius:50%;border:3px solid hsl(var(--h2),100%,60%);opacity:0}
  .shn-shock.go{animation:shn-shock .7s ease-out}
  .shn-num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:2}
  .shn-num b{-webkit-text-stroke:2px rgba(20,4,50,.8);paint-order:stroke fill;font-size:70px;font-weight:800;font-style:italic;line-height:1;color:#fff;
    text-shadow:0 0 14px hsl(var(--h3),100%,60%),0 0 28px hsl(var(--h),100%,55%),0 0 46px hsl(var(--h2),100%,55%),0 0 3px rgba(15,0,40,.85),0 2px 8px rgba(15,0,40,.6)}
  .shn-num b.tick{animation:shn-glitch .38s steps(2,end)}
  .shn-num small{font-size:13px;font-weight:700;letter-spacing:3px;color:#fff;margin-top:6px;text-shadow:0 0 3px rgba(15,0,40,.9),0 1px 5px rgba(0,0,0,.7)}
  .shn-count.done .shn-num b{font-size:32px}
  .shn-count.shake{animation:shn-shake .35s}
  .shn-glow{position:absolute;inset:-30px;border-radius:50%;background:radial-gradient(circle,#fff 0,hsla(var(--h2),100%,70%,.55) 35%,hsla(var(--h3),100%,60%,.3) 55%,transparent 70%);opacity:0;z-index:4}
  .shn-glow.go{animation:shn-fl .9s ease-out}
  @keyframes shn-spin{to{transform:rotate(360deg)}}
  @keyframes shn-fl{0%{opacity:.95;transform:scale(.8)}100%{opacity:0;transform:scale(2)}}
  @keyframes shn-shock{0%{transform:scale(.8);opacity:.95}100%{transform:scale(1.7);opacity:0}}
  @keyframes shn-glitch{
    0%{transform:scale(1.25)}
    25%{transform:translate(-5px,2px) skewX(-10deg);text-shadow:5px 0 #ff1a2e,-5px 0 #00e5ff}
    50%{transform:translate(5px,-2px) skewX(10deg);text-shadow:-5px 0 #ff1a2e,5px 0 #00e5ff}
    100%{transform:none}}
  @keyframes shn-shake{20%{transform:translate(-3px,1px)}40%{transform:translate(3px,-2px)}60%{transform:translate(-2px,2px)}80%{transform:translate(2px,-1px)}}
  @media (prefers-reduced-motion:reduce){.shn-comet,.shn-orb,.shn-w{animation:none}}
`;
(document.head || document.documentElement).appendChild(timerStyle);
(document.body || document.documentElement).appendChild(timerOverlay);

const box = timerOverlay.querySelector('.shn-count');
const bar = timerOverlay.querySelector('.shn-bar');
const sec = timerOverlay.querySelector('.shn-num b');
const lbl = timerOverlay.querySelector('.shn-num small');
const shock = timerOverlay.querySelector('.shn-shock');
const glow = timerOverlay.querySelector('.shn-glow');
const w1 = timerOverlay.querySelector('.shn-w1');
const w2 = timerOverlay.querySelector('.shn-w2');
const w3 = timerOverlay.querySelector('.shn-w3');
const cv = timerOverlay.querySelector('canvas');
const ctx = cv.getContext('2d');
const TOTAL = 55;
const DONE_HOLD_MS = 5000;
let left = TOTAL, hue = 275, burst = 0, done = false;
const C = 2 * Math.PI * 105, P = [], CX = 160, CY = 160;
bar.style.strokeDasharray = C;
bar.style.strokeDashoffset = 0;

function setHue(h) {
    hue = h;
    timerOverlay.style.setProperty('--h', h);
    timerOverlay.style.setProperty('--h2', (h + 60) % 360);
    timerOverlay.style.setProperty('--h3', (h + 290) % 360);
}
function onDone() {
    timerOverlay.remove();
    timerStyle.remove();
    run(i, el);
}
function spawn(n, sp) {
    for (let j = 0; j < n; j++) {
        const a = Math.random() * 6.283, inward = Math.random() < .35, r = inward ? 155 : 112, v0 = (1 + Math.random() * 2.5) * sp;
        const v = inward ? -v0 * .8 : v0;
        const k = Math.floor(Math.random() * 3);
        P.push({ x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .015 + Math.random() * .025, k });
    }
}
function frame() {
    const p = (TOTAL - left) / TOTAL;
    const hs = [hue, (hue + 60) % 360, (hue + 290) % 360];
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.fillRect(0, 0, 320, 320);
    ctx.globalCompositeOperation = 'source-over';
    if (!done) spawn(2 + Math.floor(p * 5), 1 + p * 2);
    if (burst > 0) { spawn(burst, 4); burst = 0; }
    for (let j = P.length - 1; j >= 0; j--) {
        const q = P[j];
        q.x += q.vx; q.y += q.vy; q.l -= q.d;
        if (q.l <= 0) { P.splice(j, 1); continue; }
        ctx.strokeStyle = 'hsla(' + (hs[q.k] + (Math.random() * 20 - 10)) + ',100%,58%,' + q.l + ')';
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.vx * 3, q.y - q.vy * 3); ctx.stroke();
    }
    if (timerOverlay.isConnected) requestAnimationFrame(frame);
}
function setLevel(p) {
    const t = ((1 - p) * 100).toFixed(1) + '%';
    w1.style.top = t; w2.style.top = t; w3.style.top = t;
}
function restart(node, cls) {
    node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls);
}
setHue(275);
frame();
setTimeout(() => setLevel(1 / TOTAL), 50);

const countdownInterval = setInterval(() => {
    left--;
    const p = (TOTAL - left) / TOTAL;
    sec.textContent = left;
    bar.style.strokeDashoffset = C * (1 - left / TOTAL);
    setLevel(p);
    if (left < 15) setHue(Math.round(275 + (1 - left / 15) * 80));
    restart(sec, 'tick'); restart(shock, 'go'); burst = 24;
    if (left <= 5 && left > 0) restart(box, 'shake');
    if (left <= 0) {
        clearInterval(countdownInterval);
        done = true;
        setHue(145); burst = 140; setLevel(1.05);
        sec.classList.remove('tick'); sec.textContent = 'DONE'; lbl.textContent = '';
        box.classList.add('done'); restart(glow, 'go');
        setTimeout(onDone, DONE_HOLD_MS);
    }
}, 1000);
return}}let gl=document.querySelector("a.get-link");if(gl&&gl.href&&gl.href.startsWith("http"))location.href=gl.href})();
    };

const runArolink = function(){
        if (window._wtInt) clearInterval(window._wtInt);
        if (!document.getElementById('_noAdCss')) {
            const s = document.createElement('style');
            s.id = '_noAdCss';
            s.textContent = '.ad-container,.code-block-2,#blocks-code,#blockcont,#contntblock,#adOverlay,#gads,.gAd,.gCn,[id="loading-container"],[id="continue1"],#bottmtxt,[id^="div-gpt-ad"],[id^="google_ads"],ins,iframe{display:none!important;visibility:hidden!important;opacity:0!important;height:0!important;min-height:0!important;width:0!important;min-width:0!important;pointer-events:none!important;}';
            document.head.appendChild(s);
        }
        document.cookie = 'adcadg=1;path=/;max-age=3600';
        const killAds = () => {
            try {
                if (window.googletag && googletag.destroySlots) googletag.destroySlots();
                window.googletag = {
                    cmd: { push: () => {} },
                    defineOutOfPageSlot: () => null,
                    defineSlot: () => ({ addService: () => {} }),
                    display: () => {},
                    destroySlots: () => {},
                    pubads: () => ({ enableSingleRequest: () => {}, collapseEmptyDivs: () => {}, addEventListener: () => {} }),
                    enableServices: () => {},
                    enums: { OutOfPageFormat: { REWARDED: 1 } }
                };
            } catch(e) {}
            document.querySelectorAll('[id^="div-gpt-ad"],[id^="google_ads"],#adOverlay,iframe,ins').forEach(x => x.remove());
            const bc = document.getElementById('blocks-code');
            if (bc) bc.innerHTML = '';
        };
        killAds();
        let b = document.getElementById('_wtBadge');
        if (!b) {
            b = document.createElement('div');
            b.id = '_wtBadge';
            document.body.appendChild(b);
        }
        b.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#111;color:#fff;border:3px solid #e60023;border-radius:14px;padding:14px 24px;min-width:260px;max-width:92vw;text-align:center;font:700 19px/1.3 sans-serif;box-shadow:0 6px 24px rgba(0,0,0,0.65);box-sizing:border-box;';
        const vis = e => e && getComputedStyle(e).display !== 'none';
        function showClick(el, msg, cb) {
            const t = (el.tagName === 'A' && el.querySelector('button')) || el;
            b.textContent = msg;
            t.scrollIntoView({ behavior: 'smooth', block: 'center' });
            t.style.transition = 'all 0.3s';
            t.style.outline = '4px solid #00ff88';
            t.style.boxShadow = '0 0 22px #00ff88';
            t.style.transform = 'scale(1.12)';
            setTimeout(() => {
                t.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    t.style.transform = 'scale(1)';
                    cb();
                }, 180);
            }, 900);
        }
        function step1() {
            let c6 = false, busy = false;
            b.textContent = 'Step 1 | Ads off, wait...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const t = document.getElementById('ce-time'), b6 = document.getElementById('btn6'), b7 = document.getElementById('btn7');
                if (t && !vis(b6) && !vis(b7)) b.textContent = 'Step 1 | Wait: ' + t.textContent.trim() + 's';
                if (vis(b6) && !c6) {
                    c6 = true;
                    busy = true;
                    showClick(b6, 'Step 1 | Verify click...', () => {
                        try { b6.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (vis(b7)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b7, 'Step 1 | Continue click...', () => {
                        const o = window.open;
                        window.open = function(u) {
                            if (u) location.href = u;
                            return window;
                        };
                        try { b7.click(); } finally {
                            setTimeout(() => { window.open = o; }, 500);
                        }
                    });
                }
            }, 400);
        }
        function step2() {
            let c6 = false, busy = false;
            b.textContent = 'Step 2 | Ads off, wait...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const t = document.getElementById('ce-time'), b6 = document.getElementById('btn6'), b7 = document.getElementById('btn7'), b1 = document.getElementById('btn1');
                if (t && !vis(b6) && !vis(b7)) b.textContent = 'Step 2 | Wait: ' + t.textContent.trim() + 's';
                if (vis(b6) && !c6) {
                    c6 = true;
                    busy = true;
                    showClick(b6, 'Step 2 | Verify click...', () => {
                        try { b6.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (vis(b1)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b1, 'Step 2 | Continue click...', () => {
                        b1.target = '_self';
                        b1.click();
                    });
                    return;
                }
                if (vis(b7)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b7, 'Step 2 | Continue click...', () => {
                        if (b1) b1.target = '_self';
                        try { b7.click(); } catch(e) {}
                        if (b1 && b1.href) setTimeout(() => { location.href = b1.href; }, 600);
                    });
                }
            }, 400);
        }
        function step3() {
            let cs = false, busy = false;
            b.textContent = 'Step 3 | Ads off, start...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const sb = document.getElementById('startCountdownBtn'), lt = document.getElementById('link1s-time'), c2 = document.getElementById('cross-snp2');
                if (vis(sb) && !sb.disabled && !cs) {
                    cs = true;
                    busy = true;
                    showClick(sb, 'Step 3 | Verify click...', () => {
                        try { sb.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (lt && sb && sb.disabled && !vis(c2)) b.textContent = 'Step 3 | Wait: ' + lt.textContent.trim() + 's';
                if (vis(c2)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(c2, 'Step 3 | Continue click...', () => {
                        try { c2.click(); } catch(e) {}
                        const a = c2.closest('a');
                        if (a && a.href) setTimeout(() => { location.href = a.href; }, 300);
                    });
                }
            }, 400);
        }
        if (document.getElementById('btn1') && document.getElementById('btn7')) {
            step2();
        } else if (document.getElementById('btn7') || document.getElementById('ce-wait1')) {
            step1();
        } else if (document.getElementById('startCountdownBtn') || document.getElementById('cross-snp2')) {
            step3();
        } else {
            b.textContent = 'Ads removed | Page match hoyni';
        }
    };

    // Inject the supplied Shortner 3.0 design from JavaScript; no external HTML file is loaded.
    const uiStyle = d.createElement('style');
    uiStyle.id = '__rabindra_ui_style';
    uiStyle.textContent = `
  .rb-ui-root,.rb-ui-root *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}

  /* Overlay */
  .rb-ui-root.overlay{position:fixed;inset:0;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px;z-index:9999}
  .rb-ui-root.overlay.hide{display:none}

  /* Modal */
  .rb-ui-root .modal{position:relative;width:100%;max-width:420px;padding:26px 24px 28px;border-radius:26px;
    background:
      linear-gradient(135deg,rgba(160,40,255,.55) 0,rgba(160,40,255,0) 22%),
      linear-gradient(315deg,rgba(160,40,255,.5) 0,rgba(160,40,255,0) 16%),
      radial-gradient(circle at 50% 0,#14061f 0,#05010a 70%);
    border:2px solid #a53cff;
    box-shadow:0 0 22px rgba(165,60,255,.55),inset 0 0 28px rgba(140,40,255,.25);
    overflow:hidden;color:#fff}
  .rb-ui-root .modal::before,.rb-ui-root .modal::after{content:"";position:absolute;width:120px;height:14px;background:linear-gradient(90deg,transparent,rgba(190,90,255,.7),transparent);transform:rotate(-45deg)}
  .rb-ui-root .modal::before{top:34px;left:-26px}
  .rb-ui-root .modal::after{bottom:30px;right:-26px}

  /* Close */
  .rb-ui-root .close{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;
    border:2px solid #b44cff;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;z-index:2;
    display:flex;align-items:center;justify-content:center}

  /* Logo */
  .rb-ui-root .logo{text-align:center;margin-top:6px}
  .rb-ui-root .logo svg{width:100px;height:70px;display:block;margin:0 auto}
  .rb-ui-root .title{font-size:44px;font-weight:800;font-style:italic;letter-spacing:-1px;line-height:1;margin-top:2px;
    background:linear-gradient(180deg,#fff 30%,#bbb);-webkit-background-clip:text;background-clip:text;color:transparent}
  .rb-ui-root .title span{background:linear-gradient(180deg,#c06bff,#8a1fff);-webkit-background-clip:text;background-clip:text;color:transparent;margin-left:6px}
  .rb-ui-root .byline{text-align:right;max-width:260px;margin:4px auto 0;padding-right:3px;color:#c06bff;font-size:11px;font-weight:700;letter-spacing:1px}


  /* Divider */
  .rb-ui-root .divider{display:flex;align-items:center;gap:14px;margin:20px 6px 16px}
  .rb-ui-root .divider i{flex:1;height:2px;background:linear-gradient(90deg,#7a2cff,#c9a2ff 60%,transparent)}
  .rb-ui-root .divider i:last-child{background:linear-gradient(270deg,#7a2cff,#c9a2ff 60%,transparent)}
  .rb-ui-root .divider svg{width:30px;height:24px}

  /* Select target */
  .rb-ui-root .select{display:flex;align-items:center;justify-content:center;gap:14px;font-size:24px;font-weight:800;margin-bottom:18px}
  .rb-ui-root .select svg{width:34px;height:34px}

  /* Buttons */
  .rb-ui-root .btn{position:relative;display:flex;align-items:center;justify-content:space-between;width:100%;height:64px;margin-top:16px;
    padding:0 22px;border-radius:20px;color:#fff;text-decoration:none;font-size:24px;font-weight:800;cursor:pointer;border:2px solid;transition:transform .15s}
  .rb-ui-root .btn:active{transform:scale(.97)}
  .rb-ui-root .btn span{position:absolute;left:0;right:0;text-align:center;pointer-events:none}
  .rb-ui-root .btn svg{width:30px;height:30px;flex:none}
  .rb-ui-root .btn .arrow{width:22px;height:22px}
  .rb-ui-root .btn.vp{background:linear-gradient(180deg,#5a1fb8 0,#2a0b5c 55%,#3a128a 100%);border-color:#a53cff;
    box-shadow:0 0 14px rgba(165,60,255,.6),inset 0 0 18px rgba(190,110,255,.45)}
  .rb-ui-root .btn.aro{background:linear-gradient(180deg,#7a0010 0,#2a0005 55%,#4a000a 100%);border-color:#ff1a2e;
    box-shadow:0 0 14px rgba(255,26,46,.65),inset 0 0 18px rgba(255,70,80,.5)}
  .rb-ui-root .btn.telegram{background:linear-gradient(180deg,#35b9f2 0,#087eb5 55%,#096c9c 100%);border-color:#48c5f5;
    box-shadow:0 0 14px rgba(48,177,232,.55),inset 0 0 18px rgba(135,220,255,.3)}

  .rb-ui-root .timer-label{font-size:16px;font-weight:800;letter-spacing:2px;text-align:center;color:#c9a2ff;margin-top:4px}
  .rb-ui-root .timer-number{font-size:64px;font-weight:800;text-align:center;line-height:1.05;margin:12px 0 8px;color:#fff;text-shadow:0 0 18px rgba(165,60,255,.7);font-variant-numeric:tabular-nums}
`;
    (d.head || d.documentElement).appendChild(uiStyle);

    const showMainUI = () => {
    const modal = d.createElement("div");
    modal.id = "__rabindra_vp_aro_modal";
    modal.className = "rb-ui-root overlay";
    modal.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Select target">
    <button class="close"  aria-label="Close">&#10005;</button>

    <div class="logo">
      <svg viewBox="0 0 100 70" fill="none">
        <path d="M10 48c-8-12 12-26 40-24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <path d="M92 26c8 12-12 26-40 24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <path d="M56 2 30 40h18l-6 28 28-40H52z" fill="#8f1fff"/>
      </svg>
      <div class="title">Shortner<span>3.0</span></div><div class="byline">By ARAFAT</div>
    </div>

    <div class="divider">
      <i></i>
      <svg viewBox="0 0 30 24" fill="#b44cff"><path d="M2 6l6 6 7-10 7 10 6-6-3 16H5z"/><rect x="5" y="20" width="20" height="3" rx="1"/></svg>
      <i></i>
    </div>

    <div class="select">
      <svg viewBox="0 0 34 34" fill="none" stroke="#9a35ff" stroke-width="3" stroke-linecap="round">
        <circle cx="17" cy="17" r="9"/><circle cx="17" cy="17" r="3" fill="#9a35ff"/>
        <path d="M17 2v7M17 25v7M2 17h7M25 17h7"/>
      </svg>
      SELECT TARGET:
    </div>

    <a class="btn vp" href="#" id="__btn_vplink">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>
      <span>VPLINK</span>
      <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>
    </a>

    <a class="btn aro" href="#" id="__btn_arolink">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>
      <span>AROLINK</span>
      <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>
    </a>

    <a class="btn telegram" href="https://t.me/+Qjrl3DUTGVU2MWZl" id="__btn_telegram">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7Z"/></svg>
      <span>Join Telegram</span>
      <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>
    </a>
  </div>`;
    (d.body || d.documentElement).appendChild(modal);

    modal.querySelector('.close').addEventListener('click', () => {
        modal.classList.add('hide');
    });
    d.getElementById("__btn_vplink").addEventListener('click', (e) => {
        e.preventDefault();
        modal.remove();
        runVplink();
    });
    d.getElementById("__btn_arolink").addEventListener('click', (e) => {
        e.preventDefault();
        modal.remove();
        runArolink();
    });
    d.getElementById("__btn_telegram").addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'https://t.me/+Qjrl3DUTGVU2MWZl';
    });
    };

    const showUpdateUI = (message, telegramUrl) => {
        if (!d.getElementById('__rabindra_update_style')) {
            const updateStyle = d.createElement('style');
            updateStyle.id = '__rabindra_update_style';
            updateStyle.textContent = '.rb-ui-root .update-message{margin:20px 0 22px;padding:17px 18px;border:1px solid rgba(180,76,255,.65);border-radius:16px;background:rgba(70,20,110,.24);color:#fff;text-align:center;font-size:18px;font-weight:600;line-height:1.5;overflow-wrap:anywhere;white-space:pre-wrap}.rb-ui-root .btn.update{background:linear-gradient(180deg,#5a1fb8 0,#2a0b5c 55%,#3a128a 100%);border-color:#a53cff;box-shadow:0 0 14px rgba(165,60,255,.6),inset 0 0 18px rgba(190,110,255,.45)}';
            (d.head || d.documentElement).appendChild(updateStyle);
        }

        const modal = d.createElement('div');
        modal.id = '__rabindra_vp_aro_modal';
        modal.className = 'rb-ui-root overlay';
        modal.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Update available">
          <button class="close" aria-label="Close">&#10005;</button>
          <div class="logo">
            <svg viewBox="0 0 100 70" fill="none">
              <path d="M10 48c-8-12 12-26 40-24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
              <path d="M92 26c8 12-12 26-40 24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
              <path d="M56 2 30 40h18l-6 28 28-40H52z" fill="#8f1fff"/>
            </svg>
            <div class="title">Shortner<span>3.0</span></div><div class="byline">By ARAFAT</div>
          </div>
          <div class="divider">
            <i></i>
            <svg viewBox="0 0 30 24" fill="#b44cff"><path d="M2 6l6 6 7-10 7 10 6-6-3 16H5z"/><rect x="5" y="20" width="20" height="3" rx="1"/></svg>
            <i></i>
          </div>
          <div class="update-message" role="status"></div>
          <a class="btn update" href="#" id="__btn_update_now">
            <span>Update Now</span>
            <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>
          </a>
        </div>`;
        modal.querySelector('.update-message').textContent = message;
        const updateLink = modal.querySelector('#__btn_update_now');
        updateLink.href = telegramUrl;
        updateLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = telegramUrl;
        });
        modal.querySelector('.close').addEventListener('click', () => {
            modal.remove();
            showMainUI();
        });
        (d.body || d.documentElement).appendChild(modal);
    };

    const checkForUpdate = async () => {
        let timeoutId;
        try {
            const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const options = { mode: 'cors', cache: 'no-store', credentials: 'omit' };
            if (controller) options.signal = controller.signal;
            const response = await Promise.race([
                fetch('https://raw.githubusercontent.com/arif3tt-tech/Update-chek-new-bypass-/refs/heads/main/Update.json', options),
                new Promise((_, reject) => {
                    timeoutId = setTimeout(() => {
                        if (controller) controller.abort();
                        reject(new Error('Update check timed out'));
                    }, 4000);
                })
            ]);
            clearTimeout(timeoutId);
            if (!response.ok) throw new Error('Update config unavailable');
            const data = await response.json();
            if (data && data.update === true) {
                let updateUrl;
                try { updateUrl = new URL(data.telegram); } catch (e) { throw new Error('Invalid update URL'); }
                if (updateUrl.protocol !== 'https:' || updateUrl.hostname !== 't.me') {
                    throw new Error('Untrusted update URL');
                }
                const message = typeof data.message === 'string' && data.message.trim()
                    ? data.message.trim().slice(0, 500)
                    : 'New Update Available';
                showUpdateUI(message, updateUrl.href);
                return;
            }
        } catch (e) {
            clearTimeout(timeoutId);
        }
        showMainUI();
    };

    checkForUpdate();
})();
        
}
    // Decoded application payload ends here.
  } catch (e) {}
})();
