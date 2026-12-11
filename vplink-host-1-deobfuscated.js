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
        (()=>{document.cookie="adcadg=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="eonudb=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="user_in=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";document.cookie="user_eiop1=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";["adOverlay","ggd-container","block-cont-1"].forEach(i=>{let e=document.getElementById(i);if(e)e.remove()});let g=document.getElementById("gcont");if(g)g.style.position="static";try{if(typeof counter!=="undefined")clearInterval(counter);if(typeof monitor!=="undefined")clearInterval(monitor)}catch(e){}let run=(i,el)=>{try{window.count=-1;if(typeof timer==="function")timer();if(typeof counter!=="undefined")clearInterval(counter)}catch(e){}el.style.display="block";let t=el.matches("a,button")?el:(el.querySelector("a,button")||el);let a=t.closest("a");if(a)a.removeAttribute("target");if(i==="cross-snp2"){document.cookie="_uocat=value; path=/; max-age=86400";if(a&&a.href){location.href=a.href;return}}if(i==="btn7"){let b1=document.getElementById("btn1");if(b1)b1.removeAttribute("target");t.click();return}let o=window.open;window.open=u=>{location.href=u};try{t.click()}finally{window.open=o}};for(let i of["tp-snp2","cross-snp2"]){let el=document.getElementById(i);if(el){run(i,el);return}}for(let i of["btn7","cs-block-snp","getlink","btn1","btn6"]){let el=document.getElementById(i);if(el){if(window.__bmT)return;window.__bmT=1;let d=document.createElement("div"),s=document.createElement("div"),n=document.createElement("div");d.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(10,12,16,0.97);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:lime;font-family:sans-serif;text-align:center";s.style.cssText="font-size:20px;color:white;opacity:0.8";s.textContent="Please wait...";n.style.cssText="font-size:72px;font-weight:bold";d.append(s,n);document.body.style.overflow="hidden";document.body.appendChild(d);let end=Date.now()+70000,iv,tick=()=>{let left=Math.ceil((end-Date.now())/1000);if(left<=0){clearInterval(iv);s.textContent="";n.style.fontSize="40px";n.textContent="Running...";run(i,el)}else n.textContent=left+"s"};tick();iv=setInterval(tick,250);return}}let gl=document.querySelector("a.get-link");if(gl&&gl.href&&gl.href.startsWith("http"))location.href=gl.href})();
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

    const modal = d.createElement("div");
    modal.id = "__rabindra_vp_aro_modal";
    modal.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.85);z-index:2147483647;display:flex;justify-content:center;align-items:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";

    const card = d.createElement("div");
    card.style.cssText = "background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px 20px;width:90%;max-width:360px;box-shadow:0 20px 40px rgba(0,0,0,0.8);text-align:center;box-sizing:border-box;";

    card.innerHTML = '<div style="font-size:18px;font-weight:800;color:#f8fafc;letter-spacing:1px;margin-bottom:6px;">RABINDRA BYPASS</div><div style="font-size:12px;font-weight:600;color:#94a3b8;letter-spacing:0.5px;margin-bottom:20px;">CHOOSE BYPASS ENGINE:</div><button id="__btn_vplink" style="width:100%;background:#0284c7;color:#ffffff;border:none;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;margin-bottom:12px;box-shadow:0 4px 14px rgba(2,132,199,0.3);">VPLINK</button><button id="__btn_arolink" style="width:100%;background:#10b981;border:none;color:#ffffff;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;box-shadow:0 4px 14px rgba(16,185,129,0.3);">AROLINK</button>';

    modal.appendChild(card);
    (d.body || d.documentElement).appendChild(modal);

    d.getElementById("__btn_vplink").onclick = () => {
        modal.remove();
        runVplink();
    };

    d.getElementById("__btn_arolink").onclick = () => {
        modal.remove();
        runArolink();
    };
})();
        
}
    // Decoded application payload ends here.
  } catch (e) {}
})();
