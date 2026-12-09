/* E-Bus Pass - language switcher (shared) */
(() => {
  const STORAGE_KEY = 'ebus-language';
  const LANGS = {
    en: { label: 'English', native: 'English', htmlLang: 'en' },
    hi: { label: 'Hindi', native: 'हिन्दी', htmlLang: 'hi' },
    mr: { label: 'Marathi', native: 'मराठी', htmlLang: 'mr' },
    ta: { label: 'Tamil', native: 'தமிழ்', htmlLang: 'ta' },
    te: { label: 'Telugu', native: 'తెలుగు', htmlLang: 'te' },
    kn: { label: 'Kannada', native: 'ಕನ್ನಡ', htmlLang: 'kn' },
    bn: { label: 'Bengali', native: 'বাংলা', htmlLang: 'bn' },
  };

  // Shared UI chrome translations (nav/sidebar/common). Content remains in original language
  // except these common controls, which makes the switcher functional site-wide.
  const T = {
    hi: {
      'Home':'होम','About':'हमारे बारे में','Apply & Pay':'आवेदन व भुगतान','Categories':'श्रेणियाँ','Feedback':'प्रतिक्रिया','Contact Us':'संपर्क करें',
      'Account':'खाता','Preferences':'प्राथमिकताएँ','My Passes':'मेरे पास','Saved Places':'सहेजे गए स्थान','Payment Methods':'भुगतान विधियाँ','Account Settings':'खाता सेटिंग्स',
      'Change Language':'भाषा बदलें','Switch City':'शहर बदलें','Notifications':'सूचनाएँ','Active Pass':'सक्रिय पास','Logout':'लॉग आउट','Sign out':'साइन आउट',
      'Skip to main content':'मुख्य सामग्री पर जाएँ','Open profile menu':'प्रोफ़ाइल मेनू खोलें','Close profile menu':'प्रोफ़ाइल मेनू बंद करें'
    },
    mr: {
      'Home':'मुख्यपृष्ठ','About':'आमच्याबद्दल','Apply & Pay':'अर्ज आणि पेमेंट','Categories':'श्रेणी','Feedback':'अभिप्राय','Contact Us':'संपर्क करा',
      'Account':'खाते','Preferences':'प्राधान्ये','My Passes':'माझे पास','Saved Places':'जतन केलेली ठिकाणे','Payment Methods':'पेमेंट पद्धती','Account Settings':'खाते सेटिंग्ज',
      'Change Language':'भाषा बदला','Switch City':'शहर बदला','Notifications':'सूचना','Active Pass':'सक्रिय पास','Logout':'लॉग आउट','Sign out':'साइन आउट',
      'Skip to main content':'मुख्य मजकुरावर जा','Open profile menu':'प्रोफाइल मेनू उघडा','Close profile menu':'प्रोफाइल मेनू बंद करा'
    },
    ta: {
      'Home':'முகப்பு','About':'எங்களை பற்றி','Apply & Pay':'விண்ணப்பித்து செலுத்து','Categories':'வகைகள்','Feedback':'கருத்து','Contact Us':'எங்களை தொடர்பு கொள்ள',
      'Account':'கணக்கு','Preferences':'விருப்பங்கள்','My Passes':'என் பாஸ்கள்','Saved Places':'சேமித்த இடங்கள்','Payment Methods':'கட்டண முறைகள்','Account Settings':'கணக்கு அமைப்புகள்',
      'Change Language':'மொழியை மாற்று','Switch City':'நகரத்தை மாற்று','Notifications':'அறிவிப்புகள்','Active Pass':'செயலில் உள்ள பாஸ்','Logout':'வெளியேறு','Sign out':'வெளியேறு',
      'Skip to main content':'முக்கிய உள்ளடக்கத்திற்கு செல்ல','Open profile menu':'சுயவிவர மெனுவை திற','Close profile menu':'சுயவிவர மெனுவை மூடு'
    },
    te: {
      'Home':'హోమ్','About':'మా గురించి','Apply & Pay':'దరఖాస్తు & చెల్లింపు','Categories':'వర్గాలు','Feedback':'అభిప్రాయం','Contact Us':'మమ్మల్ని సంప్రదించండి',
      'Account':'ఖాతా','Preferences':'ప్రాధాన్యతలు','My Passes':'నా పాస్‌లు','Saved Places':'సేవ్ చేసిన స్థలాలు','Payment Methods':'చెల్లింపు పద్ధతులు','Account Settings':'ఖాతా సెట్టింగ్‌లు',
      'Change Language':'భాష మార్చు','Switch City':'నగరం మార్చు','Notifications':'నోటిఫికేషన్లు','Active Pass':'యాక్టివ్ పాస్','Logout':'లాగ్ అవుట్','Sign out':'సైన్ అవుట్',
      'Skip to main content':'ప్రధాన కంటెంట్‌కు వెళ్లండి','Open profile menu':'ప్రొఫైల్ మెను తెరవండి','Close profile menu':'ప్రొఫైల్ మెను మూసివేయండి'
    },
    kn: {
      'Home':'ಮುಖಪುಟ','About':'ನಮ್ಮ ಕುರಿತು','Apply & Pay':'ಅರ್ಜಿ & ಪಾವತಿ','Categories':'ವರ್ಗಗಳು','Feedback':'ಪ್ರತಿಕ್ರಿಯೆ','Contact Us':'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      'Account':'ಖಾತೆ','Preferences':'ಆದ್ಯತೆಗಳು','My Passes':'ನನ್ನ ಪಾಸ್‌ಗಳು','Saved Places':'ಉಳಿಸಿದ ಸ್ಥಳಗಳು','Payment Methods':'ಪಾವತಿ ವಿಧಾನಗಳು','Account Settings':'ಖಾತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      'Change Language':'ಭಾಷೆ ಬದಲಿಸಿ','Switch City':'ನಗರ ಬದಲಿಸಿ','Notifications':'ಅಧಿಸೂಚನೆಗಳು','Active Pass':'ಸಕ್ರಿಯ ಪಾಸ್','Logout':'ಲಾಗ್ ಔಟ್','Sign out':'ಸೈನ್ ಔಟ್',
      'Skip to main content':'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ','Open profile menu':'ಪ್ರೊಫೈಲ್ ಮೆನು ತೆರೆಯಿರಿ','Close profile menu':'ಪ್ರೊಫೈಲ್ ಮೆನು ಮುಚ್ಚಿರಿ'
    },
    bn: {
      'Home':'হোম','About':'আমাদের সম্পর্কে','Apply & Pay':'আবেদন ও পেমেন্ট','Categories':'বিভাগসমূহ','Feedback':'মতামত','Contact Us':'যোগাযোগ করুন',
      'Account':'অ্যাকাউন্ট','Preferences':'পছন্দসমূহ','My Passes':'আমার পাস','Saved Places':'সংরক্ষিত স্থান','Payment Methods':'পেমেন্ট পদ্ধতি','Account Settings':'অ্যাকাউন্ট সেটিংস',
      'Change Language':'ভাষা পরিবর্তন করুন','Switch City':'শহর পরিবর্তন করুন','Notifications':'বিজ্ঞপ্তি','Active Pass':'সক্রিয় পাস','Logout':'লগ আউট','Sign out':'সাইন আউট',
      'Skip to main content':'মূল বিষয়বস্তুতে যান','Open profile menu':'প্রোফাইল মেনু খুলুন','Close profile menu':'প্রোফাইল মেনু বন্ধ করুন'
    }
  };

  function getLang() {
    try { const v = localStorage.getItem(STORAGE_KEY); if (v && LANGS[v]) return v; } catch (_) {}
    return 'en';
  }
  function setLang(code) {
    if (!LANGS[code]) return;
    try { localStorage.setItem(STORAGE_KEY, code); } catch (_) {}
    applyLang(code);
    // Best-effort sync with backend (persists for logged-in users)
    try {
      if (window.EBusAPI && window.EBusAPI.setLanguage) {
        window.EBusAPI.setLanguage(code).catch(() => {});
      } else {
        fetch('/api/language', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ language: code }) }).catch(() => {});
      }
    } catch (_) {}
  }
  function t(code, text) {
    if (code === 'en') return null; // keep original
    const map = T[code] || {};
    return Object.prototype.hasOwnProperty.call(map, text) ? map[text] : null;
  }

  function applyLang(code) {
    const lang = LANGS[code] ? code : 'en';
    const meta = LANGS[lang];
    document.documentElement.lang = meta.htmlLang;

    // Translate shared chrome by exact text match (trimmed). We store original in data-i18n-orig.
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
        // skip elements that contain child element nodes with meaningful text we shouldn't flatten
        const own = el.childNodes.length === 1 && el.childNodes[0].nodeType === 3;
        const simple = el.children.length === 0;
        if (!simple && !own) return;
        const current = el.textContent.trim();
        if (!current) return;
        if (!el.dataset.i18nOrig) el.dataset.i18nOrig = current;
        const orig = el.dataset.i18nOrig;
        const translated = t(lang, orig);
        el.textContent = translated || orig;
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
    if (valueEl) valueEl.textContent = meta.native + (lang === 'en' ? '' : ' (' + meta.label + ')');
    document.querySelectorAll('[data-language-option]').forEach(btn => {
      const opt = btn.dataset.languageOption;
      // match by code stored in data-lang-code or by legacy label
      const btnCode = btn.dataset.langCode || (opt === 'English' ? 'en' : null);
      const isActive = btnCode === lang;
      btn.classList.toggle('bg-light-surface-container-low', isActive);
      btn.classList.toggle('text-light-primary', isActive);
      btn.classList.toggle('font-semibold', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.documentElement.dataset.language = lang;
    window.dispatchEvent(new CustomEvent('ebus:languagechange', { detail: { code: lang, label: meta.label, native: meta.native } }));
  }

  // Wire up option buttons (supports both legacy markup and upgraded markup)
  function bindOptions() {
    document.querySelectorAll('[data-language-option]').forEach(btn => {
      if (btn.dataset.langBound === '1') return;
      btn.dataset.langBound = '1';
      btn.addEventListener('click', (e) => {
        // prevent the old inline handler from also showing a conflicting toast by stopping immediate propagation
        e.stopImmediatePropagation();
        const code = btn.dataset.langCode || 'en';
        setLang(code);
        // show toast using existing toast mechanism if present
        const toast = document.getElementById('profile-toast') || document.getElementById('toast');
        if (toast) {
          const meta = LANGS[code];
          toast.textContent = (code === 'en' ? 'Language changed to ' : 'Language changed to ') + meta.native;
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

  async function syncFromServer() {
    try {
      const res = await fetch('/api/language', { credentials: 'same-origin' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.language && LANGS[data.language]) {
        try { localStorage.setItem(STORAGE_KEY, data.language); } catch (_) {}
        applyLang(data.language);
      }
    } catch (_) { /* static/offline mode */ }
  }

  function init() {
    bindOptions();
    applyLang(getLang());
    syncFromServer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // expose for debugging/manual use
  window.ebusI18n = { setLang, getLang, applyLang, LANGS };
})();
