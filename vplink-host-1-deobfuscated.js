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

    // --- Engine 1: VPLINK (New Cookie & 70s Countdown Bypass Engine) ---
    const runVplink = function(){
        (()=>{document.cookie="adcadg=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="eonudb=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="user_in=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";document.cookie="user_eiop1=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";["adOverlay","ggd-container","block-cont-1"].forEach(i=>{let e=document.getElementById(i);if(e)e.remove()});let g=document.getElementById("gcont");if(g)g.style.position="static";try{if(typeof counter!=="undefined")clearInterval(counter);if(typeof monitor!=="undefined")clearInterval(monitor)}catch(e){}let run=(i,el)=>{try{window.count=-1;if(typeof timer==="function")timer();if(typeof counter!=="undefined")clearInterval(counter)}catch(e){}el.style.display="block";let t=el.matches("a,button")?el:(el.querySelector("a,button")||el);let a=t.closest("a");if(a)a.removeAttribute("target");if(i==="cross-snp2"){document.cookie="_uocat=value; path=/; max-age=86400";if(a&&a.href){location.href=a.href;return}}if(i==="btn7"){let b1=document.getElementById("btn1");if(b1)b1.removeAttribute("target");t.click();return}let o=window.open;window.open=u=>{location.href=u};try{t.click()}finally{window.open=o}};for(let i of["tp-snp2","cross-snp2"]){let el=document.getElementById(i);if(el){run(i,el);return}}for(let i of["btn7","cs-block-snp","getlink","btn1","btn6"]){let el=document.getElementById(i);if(el){if(window.__bmT)return;window.__bmT=1;const timerOverlay=document.createElement("div");timerOverlay.id="__rab_vp_timer_overlay";timerOverlay.className="rb-ui-root overlay";timerOverlay.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="VPLINK countdown"><div class="logo"><svg viewBox="0 0 100 70" fill="none"><path d="M10 48c-8-12 12-26 40-24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M92 26c8 12-12 26-40 24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M56 2 30 40h18l-6 28 28-40H52z" fill="#8f1fff"/></svg><div class="title">Shortner<span>3.0</span></div></div><div class="divider"><i></i><svg viewBox="0 0 30 24" fill="#b44cff"><path d="M2 6l6 6 7-10 7 10 6-6-3 16H5z"/><rect x="5" y="20" width="20" height="3" rx="1"/></svg><i></i></div><div class="select">PLEASE WAIT</div><div class="timer-number"></div><div class="timer-label">AUTO CONTINUE</div></div>`;const timerCard=timerOverlay.querySelector(".modal"),s=timerOverlay.querySelector(".timer-label"),n=timerOverlay.querySelector(".timer-number");document.body.style.overflow="hidden";document.body.appendChild(timerOverlay);let end=Date.now()+20000,iv,tick=()=>{let left=Math.ceil((end-Date.now())/1000);if(left<=0){clearInterval(iv);s.textContent="RUNNING...";n.textContent="";run(i,el)}else n.textContent=left+"s"};tick();iv=setInterval(tick,250);return}}let gl=document.querySelector("a.get-link");if(gl&&gl.href&&gl.href.startsWith("http"))location.href=gl.href})();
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

  .rb-ui-root .timer-label{font-size:16px;font-weight:800;letter-spacing:2px;text-align:center;color:#c9a2ff;margin-top:4px}
  .rb-ui-root .timer-number{font-size:64px;font-weight:800;text-align:center;line-height:1.05;margin:12px 0 8px;color:#fff;text-shadow:0 0 18px rgba(165,60,255,.7);font-variant-numeric:tabular-nums}
`;
    (d.head || d.documentElement).appendChild(uiStyle);

    const modal = d.createElement("div");
    modal.id = "__rabindra_vp_aro_modal";
    modal.className = "rb-ui-root overlay";
    modal.innerHTML = `<div class="rb-ui-root overlay" id="__rabindra_vp_aro_modal">
  <div class="modal" role="dialog" aria-modal="true" aria-label="Select target">
    <button class="close"  aria-label="Close">&#10005;</button>

    <div class="logo">
      <svg viewBox="0 0 100 70" fill="none">
        <path d="M10 48c-8-12 12-26 40-24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <path d="M92 26c8 12-12 26-40 24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/>
        <path d="M56 2 30 40h18l-6 28 28-40H52z" fill="#8f1fff"/>
      </svg>
      <div class="title">Shortner<span>3.0</span></div>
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
  </div>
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
})();
        
}
    // Decoded application payload ends here.
  } catch (e) {}
})();
