/* E-Bus Pass - language switcher (shared) */
(() => {
  const STORAGE_KEY = 'ebus-language';
  const LANGS = {
    en: { label: 'English', native: 'English', htmlLang: 'en', gt: 'en' },
    hi: { label: 'Hindi',   native: 'हिन्दी',  htmlLang: 'hi', gt: 'hi' },
    mr: { label: 'Marathi', native: 'मराठी',   htmlLang: 'mr', gt: 'mr' },
    ta: { label: 'Tamil',   native: 'தமிழ்',    htmlLang: 'ta', gt: 'ta' },
    te: { label: 'Telugu',  native: 'తెలుగు',  htmlLang: 'te', gt: 'te' },
    kn: { label: 'Kannada', native: 'ಕನ್ನಡ',   htmlLang: 'kn', gt: 'kn' },
    bn: { label: 'Bengali', native: 'বাংলা',    htmlLang: 'bn', gt: 'bn' },
  };

  // Shared UI chrome translations (kept as a fast/local overlay for nav/sidebar labels)
  const T = {
    hi: { 'Home':'होम','About':'हमारे बारे में','Apply & Pay':'आवेदन और भुगतान','Categories':'श्रेणियाँ','Feedback':'प्रतिक्रिया','Contact Us':'संपर्क करें','Account':'खाता','Preferences':'प्राथमिकताएँ','My Passes':'मेरे पास','Saved Places':'सहेजे गए स्थान','Payment Methods':'भुगतान विधियाँ','Account Settings':'खाता सेटिंग्स','Change Language':'भाषा बदलें','Switch City':'शहर बदलें','Notifications':'सूचनाएँ','Active Pass':'सक्रिय पास','Logout':'लॉग आउट','Sign out':'साइन आउट','Skip to main content':'मुख्य सामग्री पर जाएँ','Open profile menu':'प्रोफ़ाइल मेनू खोलें','Close profile menu':'प्रोफ़ाइल मेनू बंद करें' },
    mr: { 'Home':'मुख्यपृष्ठ','About':'आमच्याबद्दल','Apply & Pay':'अर्ज आणि पेमेंट','Categories':'श्रेणी','Feedback':'अभिप्राय','Contact Us':'संपर्क करा','Account':'खाते','Preferences':'प्राधान्ये','My Passes':'माझे पास','Saved Places':'जतन केलेली ठिकाणे','Payment Methods':'पेमेंट पद्धती','Account Settings':'खाते सेटिंग्ज','Change Language':'भाषा बदला','Switch City':'शहर बदला','Notifications':'सूचना','Active Pass':'सक्रिय पास','Logout':'लॉग आउट','Sign out':'साइन आउट','Skip to main content':'मुख्य मजकुरावर जा','Open profile menu':'प्रोफाइल मेनू उघडा','Close profile menu':'प्रोफाइल मेनू बंद करा' },
    ta: { 'Home':'முகப்பு','About':'எங்களை பற்றி','Apply & Pay':'விண்ணப்பித்து செலுத்து','Categories':'வகைகள்','Feedback':'கருத்து','Contact Us':'எங்களை தொடர்பு கொள்ள','Account':'கணக்கு','Preferences':'விருப்பங்கள்','My Passes':'என் பாஸ்கள்','Saved Places':'சேமித்த இடங்கள்','Payment Methods':'கட்டண முறைகள்','Account Settings':'கணக்கு அமைப்புகள்','Change Language':'மொழியை மாற்று','Switch City':'நகரத்தை மாற்று','Notifications':'அறிவிப்புகள்','Active Pass':'செயலில் உள்ள பாஸ்','Logout':'வெளியேறு','Sign out':'வெளியேறு','Skip to main content':'முக்கிய உள்ளடக்கத்திற்கு செல்ல','Open profile menu':'சுயவிவர மெனுவை திற','Close profile menu':'சுயவிவர மெனுவை மூடு' },
    te: { 'Home':'హోమ్','About':'మా గురించి','Apply & Pay':'దరఖాస్తు & చెల్లింపు','Categories':'వర్గాలు','Feedback':'అభిప్రాయం','Contact Us':'మమ్మల్ని సంప్రదించండి','Account':'ఖాతా','Preferences':'ప్రాధాన్యతలు','My Passes':'నా పాస్‌లు','Saved Places':'సేవ్ చేసిన స్థలాలు','Payment Methods':'చెల్లింపు పద్ధతులు','Account Settings':'ఖాతా సెట్టింగ్‌లు','Change Language':'భాష మార్చు','Switch City':'నగరం మార్చు','Notifications':'నోటిఫికేషన్లు','Active Pass':'యాక్టివ్ పాస్','Logout':'లాగ్ అవుట్','Sign out':'సైన్ అవుట్','Skip to main content':'ప్రధాన కంటెంట్‌కు వెళ్లండి','Open profile menu':'ప్రొఫైల్ మెనూ తెరవండి','Close profile menu':'ప్రొఫైల్ మెనూ మూసివేయండి' },
    kn: { 'Home':'ಮುಖಪುಟ','About':'ನಮ್ಮ ಬಗ್ಗೆ','Apply & Pay':'ಅರ್ಜಿ & ಪಾವತಿ','Categories':'ವರ್ಗಗಳು','Feedback':'ಪ್ರತಿಕ್ರಿಯೆ','Contact Us':'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ','Account':'ಖಾತೆ','Preferences':'ಆದ್ಯತೆಗಳು','My Passes':'ನನ್ನ ಪಾಸ್‌ಗಳು','Saved Places':'ಉಳಿಸಿದ ಸ್ಥಳಗಳು','Payment Methods':'ಪಾವತಿ ವಿಧಾನಗಳು','Account Settings':'ಖಾತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು','Change Language':'ಭಾಷೆ ಬದಲಿಸಿ','Switch City':'ನಗರ ಬದಲಿಸಿ','Notifications':'ಅಧಿಸೂಚನೆಗಳು','Active Pass':'ಸಕ್ರಿಯ ಪಾಸ್','Logout':'ಲಾಗ್ ಔಟ್','Sign out':'ಸೈನ್ ಔಟ್','Skip to main content':'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ','Open profile menu':'ಪ್ರೊಫೈಲ್ ಮೆನು ತೆರೆಯಿರಿ','Close profile menu':'ಪ್ರೊಫೈಲ್ ಮೆನು ಮುಚ್ಚಿರಿ' },
    bn: { 'Home':'হোম','About':'আমাদের সম্পর্কে','Apply & Pay':'আবেদন ও পেমেন্ট','Categories':'বিভাগসমূহ','Feedback':'মতামত','Contact Us':'যোগাযোগ করুন','Account':'অ্যাকাউন্ট','Preferences':'পছন্দসমূহ','My Passes':'আমার পাস','Saved Places':'সংরক্ষিত স্থান','Payment Methods':'পেমেন্ট পদ্ধতি','Account Settings':'অ্যাকাউন্ট সেটিংস','Change Language':'ভাষা পরিবর্তন করুন','Switch City':'শহর পরিবর্তন করুন','Notifications':'বিজ্ঞপ্তি','Active Pass':'সক্রিয় পাস','Logout':'লগ আউট','Sign out':'সাইন আউট','Skip to main content':'মূল বিষয়বস্তুতে যান','Open profile menu':'প্রোফাইল মেনু খুলুন','Close profile menu':'প্রোফাইল মেনু বন্ধ করুন' }
  };

  function getLang() {
    try { const v = localStorage.getItem(STORAGE_KEY); if (v && LANGS[v]) return v; } catch (_) {}
    // also respect an existing googtrans cookie if present
    const m = document.cookie.match(/(?:^|; )googtrans=\/en\/([^;]+)/);
    if (m && LANGS[m[1]]) return m[1];
    return 'en';
  }
  function setLang(code) {
    if (!LANGS[code]) return;
    try { localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
    applyLang(code);
    applyGoogleTranslate(code);
  }
  function t(code, text) {
    if (code === 'en') return null;
    const map = T[code] || {};
    return Object.prototype.hasOwnProperty.call(map, text) ? map[text] : null;
  }

  function applyLang(code) {
    const lang = LANGS[code] ? code : 'en';
    const meta = LANGS[lang];
    document.documentElement.lang = meta.htmlLang;

    // Translate shared chrome by exact text match (trimmed). Store original in data-i18n-orig.
    const selectors = [
      'nav[aria-label="Primary Navigation"] a span[data-design-text-token="label-lg"]',
      'nav[aria-label="Primary Navigation"] a > span:not(.material-symbols-outlined)',
      'nav[aria-label="Mobile Navigation"] a span:not(.material-symbols-outlined)',
      'nav[aria-label="Mobile Navigation"] a',
      '#profile-sidebar [aria-label="Account menu"] > p',
      '#profile-sidebar [aria-label="Preference menu"] > p',
      '#profile-sidebar .profile-menu-item > span:nth-of-type(2)',
      '#profile-sidebar [data-profile-action] > span:nth-of-type(2)',
      '#profile-sidebar [data-submenu-target="profile-language-submenu"] > span.flex-1 > span:first-child',
      '#profile-sidebar a[href="switch-city.html"] > span.flex-1 > span:first-child',
      '#profile-sidebar a[href="my-passes.html"] > span:nth-of-type(2)',
      '#profile-sidebar a[href="account-settings.html"] > span:nth-of-type(2)',
      '#profile-sidebar a[href="apply.html#payment"] > span:nth-of-type(2)',
      '#profile-sidebar a[href="about.html#updates"] > span:nth-of-type(2)',
      '#profile-sidebar .bg-brand-blue span[data-design-text-token="label-md"]',
      'a[href="#main-content"]'
    ];
    const seen = new Set();
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (seen.has(el)) return;
        const simple = el.children.length === 0;
        if (!simple) return;
        const current = el.textContent.trim();
        if (!current) return;
        if (!el.dataset.i18nOrig) el.dataset.i18nOrig = current;
        const orig = el.dataset.i18nOrig;
        const translated = t(lang, orig);
        el.textContent = translated || orig;
        // Prevent Google Translate from double-translating our controlled chrome labels
        if (lang !== 'en' && translated) el.classList.add('notranslate');
        else if (lang === 'en') el.classList.remove('notranslate');
        seen.add(el);
      });
    });

    // Translate aria-label/title for common controls
    document.querySelectorAll('[aria-label],[title]').forEach(el => {
      ['aria-label','title'].forEach(attr => {
        const v = el.getAttribute(attr);
        if (!v) return;
        const key = 'i18nOrig' + attr.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
        if (!el.dataset[key]) el.dataset[key] = v;
        const orig = el.dataset[key];
        const translated = t(lang, orig);
        if (translated || lang === 'en') el.setAttribute(attr, translated || orig);
      });
    });

    // Update the language value label and active option state
    const valueEl = document.getElementById('profile-language-value');
    if (valueEl) {
      valueEl.textContent = meta.native + (lang === 'en' ? '' : ' (' + meta.label + ')');
      valueEl.classList.add('notranslate');
      valueEl.dataset.i18nOrig = valueEl.textContent;
    }
    document.querySelectorAll('[data-language-option]').forEach(btn => {
      const btnCode = btn.dataset.langCode || (btn.dataset.languageOption === 'English' ? 'en' : null);
      const isActive = btnCode === lang;
      btn.classList.toggle('bg-light-surface-container-low', isActive);
      btn.classList.toggle('text-light-primary', isActive);
      btn.classList.toggle('font-semibold', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.documentElement.dataset.language = lang;
    window.dispatchEvent(new CustomEvent('ebus:languagechange', { detail: { code: lang, label: meta.label, native: meta.native } }));
  }

  // --- Full-page content translation via Google Translate (hidden widget) ---
  // This makes the whole page content change language, not just the chrome.
  function injectGtStyles() {
    if (document.getElementById('ebus-gt-style')) return;
    const style = document.createElement('style');
    style.id = 'ebus-gt-style';
    style.textContent = `
      /* Hide Google Translate default UI but keep translation functional */
      .goog-te-banner-frame, .goog-te-balloon-frame, #goog-gt-tt, .goog-tooltip, .goog-tooltip:hover { display: none !important; }
      .goog-te-banner-frame.skiptranslate { display: none !important; }
      body { top: 0 !important; }
      .skiptranslate iframe { visibility: hidden !important; height: 0 !important; }
      #google_translate_element { position: absolute !important; left: -9999px !important; height: 0 !important; overflow: hidden !important; }
      html.translated-ltr body, html.translated-rtl body { top: 0 !important; }
      .goog-text-highlight { background: transparent !important; box-shadow: none !important; }
      /* Keep our own fixed header positioned correctly when GT is active */
      font { vertical-align: inherit !important; }
    `;
    document.head.appendChild(style);
  }

  function setGoogTransCookie(code) {
    const val = '/en/' + (code === 'en' ? 'en' : code);
    // set for current path and root
    document.cookie = 'googtrans=' + val + ';path=/';
    document.cookie = 'googtrans=' + val + ';path=/;SameSite=Lax';
    // also try setting on hostname (helps when served from a domain)
    try {
      const host = location.hostname;
      if (host && host !== 'localhost') {
        document.cookie = 'googtrans=' + val + ';path=/;domain=' + host;
        document.cookie = 'googtrans=' + val + ';path=/;domain=.' + host;
      }
    } catch (_) {}
  }

  function clearGoogTransCookie() {
    const expires = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'googtrans=;path=/;' + expires;
    document.cookie = 'googtrans=/en/en;path=/';
    try {
      const host = location.hostname;
      if (host && host !== 'localhost') {
        document.cookie = 'googtrans=;path=/;domain=' + host + ';' + expires;
        document.cookie = 'googtrans=;path=/;domain=.' + host + ';' + expires;
      }
    } catch (_) {}
  }

  function ensureGtContainer() {
    if (document.getElementById('google_translate_element')) return;
    const div = document.createElement('div');
    div.id = 'google_translate_element';
    div.setAttribute('aria-hidden', 'true');
    document.body.appendChild(div);
  }

  let gtReady = false;
  let gtPending = null;

  function loadGoogleTranslate() {
    if (window.__ebusGtLoading || window.google && window.google.translate) return;
    window.__ebusGtLoading = true;
    ensureGtContainer();
    window.googleTranslateElementInit = function() {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,hi,mr,ta,te,kn,bn',
          autoDisplay: false,
        }, 'google_translate_element');
        gtReady = true;
        if (gtPending) { const p = gtPending; gtPending = null; triggerGtCombo(p); }
      } catch (_) {}
    };
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    s.onerror = function() { /* offline/file:// fallback: chrome overlay still applied */ };
    document.head.appendChild(s);
  }

  function triggerGtCombo(code) {
    const combo = document.querySelector('.goog-te-combo');
    if (!combo) {
      // widget not ready yet; retry a few times
      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        const c = document.querySelector('.goog-te-combo');
        if (c) { clearInterval(timer); setComboValue(c, code); }
        else if (tries > 40) { clearInterval(timer); /* give up silently; cookie will apply on next load */ }
      }, 250);
      return;
    }
    setComboValue(combo, code);
  }

  function setComboValue(combo, code) {
    const target = (code === 'en') ? 'en' : code;
    if (combo.value === target) return;
    combo.value = target;
    combo.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function applyGoogleTranslate(code) {
    injectGtStyles();
    ensureGtContainer();
    setGoogTransCookie(code);
    // Mark elements that should not be translated (names, IDs, codes) via class
    markNoTranslate();

    if (code === 'en') {
      // Reset to English: clear cookie and reset combo if present
      clearGoogTransCookie();
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        // Google's "restore" is selecting empty/original in some builds, but 'en' works with includedLanguages
        combo.value = 'en';
        combo.dispatchEvent(new Event('change', { bubbles: true }));
        // Some GT builds need a reload-to-original; if still translated, force reload once
        setTimeout(() => {
        if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl') || document.querySelector('html.translated-ltr, html.translated-rtl')) {
          // fallback: clear and reload to show original
          clearGoogTransCookie();
          try {
            if (sessionStorage.getItem('ebus-lang-reloading') === '1') { sessionStorage.removeItem('ebus-lang-reloading'); return; }
            sessionStorage.setItem('ebus-lang-reloading', '1');
          } catch(_){}
          location.reload();
        } else {
          try { sessionStorage.removeItem('ebus-lang-reloading'); } catch(_){}
        }
      }, 500);
      } else {
        // No widget loaded and we want English: if page was previously translated by cookie, reload clean
        if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
          clearGoogTransCookie();
          location.reload();
        }
      }
      return;
    }

    // For non-English, load widget and trigger
    if (window.google && window.google.translate && document.querySelector('.goog-te-combo')) {
      triggerGtCombo(code);
    } else {
      gtPending = code;
      loadGoogleTranslate();
      // also retry trigger after load
      const start = Date.now();
      const poll = setInterval(() => {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) { clearInterval(poll); triggerGtCombo(code); }
        else if (Date.now() - start > 12000) { clearInterval(poll); }
      }, 300);
    }
  }

  function markNoTranslate() {
    // Keep IDs/codes/emails/phones/numbers from being mangled
    const selectors = [
      '#header-profile-id', '#profile-sidebar-id', '#profile-footer-id',
      '#header-profile-name', '#profile-sidebar-title',
      '.font-mono', '[data-design-text-token="mono-sm"]', '[data-design-text-token="mono-md"]',
      'input[type="email"]', 'input[type="tel"]', 'input[type="number"]', 'input[type="date"]'
    ];
    selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => el.classList.add('notranslate')));
    // Don't translate the language selector's own native labels (we control them)
    document.querySelectorAll('[data-language-option]').forEach(el => el.classList.add('notranslate'));
  }

  // Wire up option buttons
  function bindOptions() {
    document.querySelectorAll('[data-language-option]').forEach(btn => {
      if (btn.dataset.langBound === '1') return;
      btn.dataset.langBound = '1';
      btn.addEventListener('click', (e) => {
        e.stopImmediatePropagation();
        const code = btn.dataset.langCode || 'en';
        setLang(code);
        const toast = document.getElementById('profile-toast') || document.getElementById('toast');
        if (toast) {
          const meta = LANGS[code];
          toast.textContent = 'Language changed to ' + meta.native;
          toast.classList.remove('opacity-0', 'translate-y-2');
          toast.classList.add('opacity-100', 'translate-y-0');
          clearTimeout(window.__ebusLangToastTimer);
          window.__ebusLangToastTimer = setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', 'translate-y-2');
          }, 2200);
        }
      }, { capture: false });
    });
  }

  function init() {
    bindOptions();
    markNoTranslate();
    injectGtStyles();
    const lang = getLang();
    applyLang(lang);
    // Auto-apply full page translation if a non-English language was previously chosen
    if (lang !== 'en') {
      // delay slightly to let page settle
      setTimeout(() => applyGoogleTranslate(lang), 50);
    } else {
      // ensure cookie is clean for english
      clearGoogTransCookie();
      try { sessionStorage.removeItem('ebus-lang-reloading'); } catch(_){}
      ensureGtContainer();
      loadGoogleTranslate(); // preload so switching is instant
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.ebusI18n = { setLang, getLang, applyLang, LANGS };
})();
