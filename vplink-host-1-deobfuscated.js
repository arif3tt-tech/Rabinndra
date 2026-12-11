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
        (()=>{document.cookie="adcadg=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="eonudb=insurance,online_colleges,study_abroad,finance,loan; path=/; max-age=3600;";document.cookie="user_in=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";document.cookie="user_eiop1=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";["adOverlay","ggd-container","block-cont-1"].forEach(i=>{let e=document.getElementById(i);if(e)e.remove()});let g=document.getElementById("gcont");if(g)g.style.position="static";try{if(typeof counter!=="undefined")clearInterval(counter);if(typeof monitor!=="undefined")clearInterval(monitor)}catch(e){}let run=(i,el)=>{try{window.count=-1;if(typeof timer==="function")timer();if(typeof counter!=="undefined")clearInterval(counter)}catch(e){}el.style.display="block";let t=el.matches("a,button")?el:(el.querySelector("a,button")||el);let a=t.closest("a");if(a)a.removeAttribute("target");if(i==="cross-snp2"){document.cookie="_uocat=value; path=/; max-age=86400";if(a&&a.href){location.href=a.href;return}}if(i==="btn7"){let b1=document.getElementById("btn1");if(b1)b1.removeAttribute("target");t.click();return}let o=window.open;window.open=u=>{location.href=u};try{t.click()}finally{window.open=o}};for(let i of["tp-snp2","cross-snp2"]){let el=document.getElementById(i);if(el){run(i,el);return}}for(let i of["btn7","cs-block-snp","getlink","btn1","btn6"]){let el=document.getElementById(i);if(el){if(window.__bmT)return;window.__bmT=1;showStyledCountdown(15,()=>run(i,el),()=>{window.__bmT=0});return}}let gl=document.querySelector("a.get-link");if(gl&&gl.href&&gl.href.startsWith("http"))location.href=gl.href})();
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

    // Automatic engine selection: known domains first, then exclusive page markers.
    const host = location.hostname.toLowerCase().replace(/^www\./, '');
    const domainMatches = (domains) => domains.some(x => host === x || host.endsWith('.' + x));
    const vpDomains = ['vplink.in', 'vplinks.in', 'vplink.com', 'vplinks.com'];
    const aroDomains = ['arlinks.in', 'arolinks.com'];
    const labelMatch = (labels) => host.split('.').some(x => labels.includes(x));

    let autoStarted = false;
    let autoObserver = null;
    let autoTimeout = null;

    // UI is generated from JavaScript; no standalone HTML file is required.
    const ensureUiStyles = () => {
        if (d.getElementById('__rab_ui_styles')) return;
        const style = d.createElement('style');
        style.id = '__rab_ui_styles';
        style.textContent = `
          .rab-ui-overlay{position:fixed;inset:0;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px;z-index:2147483647}
          .rab-ui-modal{position:relative;width:100%;max-width:420px;padding:26px 24px 28px;border-radius:26px;background:linear-gradient(135deg,rgba(160,40,255,.55) 0,rgba(160,40,255,0) 22%),linear-gradient(315deg,rgba(160,40,255,.5) 0,rgba(160,40,255,0) 16%),radial-gradient(circle at 50% 0,#14061f 0,#05010a 70%);border:2px solid #a53cff;box-shadow:0 0 22px rgba(165,60,255,.55),inset 0 0 28px rgba(140,40,255,.25);overflow:hidden;color:#fff;font-family:"Segoe UI",Roboto,Arial,sans-serif;box-sizing:border-box}
          .rab-ui-modal:before,.rab-ui-modal:after{content:"";position:absolute;width:120px;height:14px;background:linear-gradient(90deg,transparent,rgba(190,90,255,.7),transparent);transform:rotate(-45deg);pointer-events:none}
          .rab-ui-modal:before{top:34px;left:-26px}.rab-ui-modal:after{bottom:30px;right:-26px}
          .rab-ui-close{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:2px solid #b44cff;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;z-index:2;display:flex;align-items:center;justify-content:center}
          .rab-ui-logo{text-align:center;margin-top:6px}.rab-ui-logo svg{width:100px;height:70px;display:block;margin:0 auto}
          .rab-ui-title{font-size:44px;font-weight:800;font-style:italic;letter-spacing:-1px;line-height:1;margin-top:2px;background:linear-gradient(180deg,#fff 30%,#bbb);-webkit-background-clip:text;background-clip:text;color:transparent}
          .rab-ui-title span{background:linear-gradient(180deg,#c06bff,#8a1fff);-webkit-background-clip:text;background-clip:text;color:transparent;margin-left:6px}
          .rab-ui-divider{display:flex;align-items:center;gap:14px;margin:20px 6px 16px}.rab-ui-divider i{flex:1;height:2px;background:linear-gradient(90deg,#7a2cff,#c9a2ff 60%,transparent)}.rab-ui-divider i:last-child{background:linear-gradient(270deg,#7a2cff,#c9a2ff 60%,transparent)}.rab-ui-divider svg{width:30px;height:24px;flex:none}
          .rab-ui-select{display:flex;align-items:center;justify-content:center;gap:14px;font-size:24px;font-weight:800;margin-bottom:18px;text-align:center}.rab-ui-select svg{width:34px;height:34px;flex:none}
          .rab-ui-btn{position:relative;display:flex;align-items:center;justify-content:space-between;width:100%;height:64px;margin-top:16px;padding:0 22px;border-radius:20px;color:#fff;text-decoration:none;font-size:24px;font-weight:800;cursor:pointer;border:2px solid;transition:transform .15s;box-sizing:border-box}.rab-ui-btn:active{transform:scale(.97)}.rab-ui-btn span{position:absolute;left:0;right:0;text-align:center;pointer-events:none}.rab-ui-btn svg{width:30px;height:30px;flex:none}.rab-ui-btn .rab-ui-arrow{width:22px;height:22px}
          .rab-ui-btn.vp{background:linear-gradient(180deg,#5a1fb8 0,#2a0b5c 55%,#3a128a 100%);border-color:#a53cff;box-shadow:0 0 14px rgba(165,60,255,.6),inset 0 0 18px rgba(190,110,255,.45)}
          .rab-ui-btn.aro{background:linear-gradient(180deg,#7a0010 0,#2a0005 55%,#4a000a 100%);border-color:#ff1a2e;box-shadow:0 0 14px rgba(255,26,46,.65),inset 0 0 18px rgba(255,70,80,.5)}
          .rab-ui-count{font-size:64px;font-weight:800;text-align:center;line-height:1.05;margin:12px 0 8px;color:#fff;text-shadow:0 0 18px rgba(165,60,255,.7);font-variant-numeric:tabular-nums}
          .rab-ui-sub{font-size:15px;font-weight:700;letter-spacing:2px;text-align:center;color:#c9a2ff}
          @media(max-width:380px){.rab-ui-modal{padding:22px 18px 24px}.rab-ui-title{font-size:38px}.rab-ui-select{font-size:20px}.rab-ui-btn{font-size:21px}}
        `;
        (d.head || d.documentElement).appendChild(style);
    };

    const logoMarkup = '<div class="rab-ui-logo"><svg viewBox="0 0 100 70" fill="none"><path d="M10 48c-8-12 12-26 40-24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M92 26c8 12-12 26-40 24" stroke="#ddd" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M56 2 30 40h18l-6 28 28-40H52z" fill="#8f1fff"/></svg><div class="rab-ui-title">Shortner<span>3.0</span></div></div>';
    const dividerMarkup = '<div class="rab-ui-divider"><i></i><svg viewBox="0 0 30 24" fill="#b44cff"><path d="M2 6l6 6 7-10 7 10 6-6-3 16H5z"/><rect x="5" y="20" width="20" height="3" rx="1"/></svg><i></i></div>';
    const selectIconMarkup = '<svg viewBox="0 0 34 34" fill="none" stroke="#9a35ff" stroke-width="3" stroke-linecap="round"><circle cx="17" cy="17" r="9"/><circle cx="17" cy="17" r="3" fill="#9a35ff"/><path d="M17 2v7M17 25v7M2 17h7M25 17h7"/></svg>';
    const linkIconMarkup = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
    const arrowMarkup = '<svg class="rab-ui-arrow" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg>';

    const showManualMenu = () => {
        if (d.getElementById('__rab_manual_menu')) return;
        ensureUiStyles();
        const overlay = d.createElement('div');
        overlay.id = '__rab_manual_menu';
        overlay.className = 'rab-ui-overlay';
        overlay.innerHTML = `<div class="rab-ui-modal" role="dialog" aria-modal="true" aria-label="Select target">
          <button class="rab-ui-close" type="button" aria-label="Close">&#10005;</button>
          ${logoMarkup}
          ${dividerMarkup}
          <div class="rab-ui-select">${selectIconMarkup}SELECT TARGET:</div>
          <a class="rab-ui-btn vp" href="#" id="rab-ui-vplink">${linkIconMarkup}<span>VPLINK</span>${arrowMarkup}</a>
          <a class="rab-ui-btn aro" href="#" id="rab-ui-arolink">${linkIconMarkup}<span>AROLINK</span>${arrowMarkup}</a>
        </div>`;
        (d.body || d.documentElement).appendChild(overlay);
        const cleanup = () => { overlay.remove(); };
        overlay.querySelector('.rab-ui-close').addEventListener('click', cleanup);
        overlay.querySelector('#rab-ui-vplink').addEventListener('click', (e) => { e.preventDefault(); cleanup(); runVplink(); });
        overlay.querySelector('#rab-ui-arolink').addEventListener('click', (e) => { e.preventDefault(); cleanup(); runArolink(); });
    };

    const showStyledCountdown = (seconds, onDone, onCancel) => {
        ensureUiStyles();
        const overlay = d.createElement('div');
        overlay.id = '__rab_timer_overlay';
        overlay.className = 'rab-ui-overlay';
        overlay.innerHTML = `<div class="rab-ui-modal" role="dialog" aria-modal="true" aria-label="Automatic continue countdown">
          <button class="rab-ui-close" type="button" aria-label="Cancel">&#10005;</button>
          ${logoMarkup}
          ${dividerMarkup}
          <div class="rab-ui-select">${selectIconMarkup}PLEASE WAIT</div>
          <div class="rab-ui-count"></div>
          <div class="rab-ui-sub">AUTO CONTINUE</div>
        </div>`;
        (d.body || d.documentElement).appendChild(overlay);
        const count = overlay.querySelector('.rab-ui-count');
        const close = overlay.querySelector('.rab-ui-close');
        let interval = null;
        let stopped = false;
        const finish = (cancelled) => {
            if (stopped) return;
            stopped = true;
            if (interval) clearInterval(interval);
            overlay.remove();
            if (cancelled) { if (onCancel) onCancel(); }
            else if (onDone) onDone();
        };
        close.addEventListener('click', () => finish(true));
        const end = Date.now() + seconds * 1000;
        const tick = () => {
            const left = Math.ceil((end - Date.now()) / 1000);
            if (left <= 0) { count.textContent = 'Running...'; finish(false); }
            else count.textContent = left + 's';
        };
        tick();
        interval = setInterval(tick, 250);
    };

    const inspectEngine = () => {
        if (autoStarted) return true;
        const vpHost = domainMatches(vpDomains) || labelMatch(['vplink', 'vplinks']);
        const aroHost = domainMatches(aroDomains) || labelMatch(['arlink', 'arlinks', 'arolink', 'arolinks']);
        let engine = '';

        if (vpHost !== aroHost) {
            engine = vpHost ? 'vplink' : 'arolink';
        } else if (!vpHost && !aroHost) {
            const vpMarker = !!(
                d.getElementById('tp-snp2') ||
                d.getElementById('cs-block-snp') ||
                d.getElementById('getlink') ||
                d.querySelector('a.get-link')
            );
            const aroMarker = !!(
                d.getElementById('ce-wait1') ||
                d.getElementById('ce-time') ||
                d.getElementById('startCountdownBtn') ||
                d.getElementById('link1s-time')
            );
            if (vpMarker !== aroMarker) engine = vpMarker ? 'vplink' : 'arolink';
        }

        if (!engine) return false;
        autoStarted = true;
        if (autoObserver) autoObserver.disconnect();
        if (autoTimeout) clearTimeout(autoTimeout);
        if (engine === 'vplink') runVplink();
        else runArolink();
        return true;
    };

    if (!inspectEngine()) {
        autoObserver = new MutationObserver(inspectEngine);
        autoObserver.observe(d.documentElement, { childList: true, subtree: true });
        autoTimeout = setTimeout(() => {
            if (!inspectEngine()) {
                if (autoObserver) autoObserver.disconnect();
                showManualMenu();
            }
        }, 10000);
    }
})();
        
}
    // Decoded application payload ends here.
  } catch (e) {}
})();
