function Component({ globalState, setGlobalState, api }) {
  const [lang] = useLang(globalState, setGlobalState);
  const dirAttr = lang === 'ar' ? 'rtl' : 'ltr';
  const textAlignDir = lang === 'ar' ? 'right' : 'left';

  const TITLE_FONTS = [
    { key: 'fraunces',          label: 'Fraunces',          family: "'Fraunces', Georgia, serif",          script: 'en' },
    { key: 'playfair',          label: 'Playfair',          family: "'Playfair Display', Georgia, serif",  script: 'en' },
    { key: 'dm_serif',          label: 'DM Serif',          family: "'DM Serif Display', Georgia, serif",  script: 'en' },
    { key: 'bodoni',            label: 'Bodoni',            family: "'Bodoni Moda', Georgia, serif",       script: 'en' },
    { key: 'inter',             label: 'Inter',             family: "'Inter', system-ui, sans-serif",      script: 'en' },
    { key: 'cinzel',            label: 'Cinzel',            family: "'Cinzel', serif",                       script: 'en' },
    { key: 'cormorant',         label: 'Cormorant',         family: "'Cormorant Garamond', serif",           script: 'en' },
    { key: 'marcellus',         label: 'Marcellus',         family: "'Marcellus', serif",                    script: 'en' },
    { key: 'libre_bodoni',      label: 'Libre Bodoni',      family: "'Libre Bodoni', serif",                 script: 'en' },
    { key: 'abril',             label: 'Abril',             family: "'Abril Fatface', display",              script: 'en' },
    { key: 'yeseva',            label: 'Yeseva',            family: "'Yeseva One', display",                 script: 'en' },
    { key: 'lobster',           label: 'Lobster',           family: "'Lobster', display",                    script: 'en' },
    { key: 'pacifico',          label: 'Pacifico',          family: "'Pacifico', cursive",                   script: 'en' },
    { key: 'great_vibes',       label: 'Great Vibes',       family: "'Great Vibes', cursive",                script: 'en' },
    { key: 'italianno',         label: 'Italianno',         family: "'Italianno', cursive",                  script: 'en' },
    { key: 'pinyon',            label: 'Pinyon',            family: "'Pinyon Script', cursive",              script: 'en' },
    { key: 'sacramento',        label: 'Sacramento',        family: "'Sacramento', cursive",                 script: 'en' },
    { key: 'allura',            label: 'Allura',            family: "'Allura', cursive",                     script: 'en' },
    { key: 'tangerine',         label: 'Tangerine',         family: "'Tangerine', cursive",                  script: 'en' },
    { key: 'dancing',           label: 'Dancing',           family: "'Dancing Script', cursive",             script: 'en' },
    { key: 'parisienne',        label: 'Parisienne',        family: "'Parisienne', cursive",                 script: 'en' },
    { key: 'alex_brush',        label: 'Alex Brush',        family: "'Alex Brush', cursive",                 script: 'en' },
    { key: 'thmanyah_serif',    label: 'ثمانية دسبلي',         family: "'Thmanyah Serif Display', serif",     script: 'ar' },
    { key: 'thmanyah_sans',     label: 'ثمانية سانس',          family: "'Thmanyah Sans', sans-serif",         script: 'ar' },
    { key: 'amiri',             label: 'أميري',             family: "'Amiri', 'Tajawal', serif",            script: 'ar' },
    { key: 'aref',              label: 'عارف رقعة',         family: "'Aref Ruqaa', serif",                  script: 'ar' },
    { key: 'aref_ink',          label: 'رقعة حبر',         family: "'Aref Ruqaa Ink', serif",              script: 'ar' },
    { key: 'reem_kufi',         label: 'ريم كوفي',          family: "'Reem Kufi', serif",                   script: 'ar' },
    { key: 'reem_kufi_fun',     label: 'ريم لعوب',          family: "'Reem Kufi Fun', serif",               script: 'ar' },
    { key: 'el_messiri',        label: 'المصيري',          family: "'El Messiri', serif",                  script: 'ar' },
    { key: 'jomhuria',          label: 'جمهورية',         family: "'Jomhuria', display",                  script: 'ar' },
    { key: 'rakkas',            label: 'رقّاص',             family: "'Rakkas', display",                    script: 'ar' },
    { key: 'lalezar',           label: 'لاله‌زار',          family: "'Lalezar', cursive",                   script: 'ar' },
    { key: 'lemonada',          label: 'ليمونادا',          family: "'Lemonada', cursive",                  script: 'ar' },
    { key: 'mirza',             label: 'ميرزا',             family: "'Mirza', serif",                       script: 'ar' },
    { key: 'gulzar',            label: 'گلزار',             family: "'Gulzar', serif",                      script: 'ar' },
    { key: 'marhey',            label: 'مرحى',              family: "'Marhey', cursive",                    script: 'ar' },
    { key: 'cairo',             label: 'القاهرة',          family: "'Cairo', sans-serif",                  script: 'ar' },
    { key: 'tajawal',           label: 'تجوال',             family: "'Tajawal', sans-serif",                script: 'ar' },
    { key: 'almarai',           label: 'المراعي',          family: "'Almarai', sans-serif",                script: 'ar' },
    { key: 'lateef',            label: 'لطيف',              family: "'Lateef', serif",                      script: 'ar' },
    { key: 'markazi',           label: 'مركزي',             family: "'Markazi Text', serif",                script: 'ar' },
    { key: 'reem_kufi_ink',     label: 'ريم حبر',          family: "'Reem Kufi Ink', serif",               script: 'ar' },
    { key: 'qahiri',            label: 'قاهري',             family: "'Qahiri', serif",                      script: 'ar' },
    { key: 'kufam',             label: 'كوفام',              family: "'Kufam', serif",                       script: 'ar' },
    { key: 'noto_kufi',         label: 'نوتو كوفي',          family: "'Noto Kufi Arabic', serif",            script: 'ar' },
    { key: 'noto_naskh',        label: 'نوتو نسخ',           family: "'Noto Naskh Arabic', serif",           script: 'ar' },
    { key: 'noto_sans_ar',      label: 'نوتو سّنس',          family: "'Noto Sans Arabic', sans-serif",       script: 'ar' },
    { key: 'noto_nastaliq',     label: 'نوتو نستعليق',     family: "'Noto Nastaliq Urdu', serif",          script: 'ar' },
    { key: 'scheherazade',      label: 'شهرزاد',           family: "'Scheherazade New', serif",            script: 'ar' },
    { key: 'ibm_plex_ar',       label: 'IBM بلكس',         family: "'IBM Plex Sans Arabic', sans-serif",   script: 'ar' },
    { key: 'mada',              label: 'مدى',               family: "'Mada', sans-serif",                   script: 'ar' },
    { key: 'changa',            label: 'شنغا',             family: "'Changa', sans-serif",                 script: 'ar' },
    { key: 'harmattan',         label: 'هرمتان',          family: "'Harmattan', serif",                   script: 'ar' },
    { key: 'vazirmatn',         label: 'وزيرمتن',          family: "'Vazirmatn', sans-serif",              script: 'ar' },
    { key: 'readex',            label: 'ريدكس',            family: "'Readex Pro', sans-serif",             script: 'ar' },
  ];

  const COVER_CATEGORIES = [
    { key: 'engagement',    label: { en: 'Engagement',      ar: 'خطوبة' } },
    { key: 'dinner',        label: { en: 'Dinner',          ar: 'دعوة عشاء' } },
    { key: 'birthday_girl', label: { en: 'Birthday (Girl)', ar: 'ميلاد بنت' } },
    { key: 'birthday_boy',  label: { en: 'Birthday (Boy)',  ar: 'ميلاد ولد' } },
    { key: 'graduation',    label: { en: 'Graduation',      ar: 'تخرّج' } },
    { key: 'baby',          label: { en: 'New Baby',        ar: 'مولود' } },
    { key: 'aqeeqah',       label: { en: 'Aqeeqah',         ar: 'عقيقة' } },
    { key: 'iftar',         label: { en: 'Iftar',           ar: 'إفطار' } },
    { key: 'memorial',      label: { en: 'Memorial',        ar: 'عزاء' } },
    { key: 'general',       label: { en: 'Party',           ar: 'حفلة' } },
  ];
  const COVER_LIBRARY = [
    { key: 'engagement', url: '/web/content/192761' }, { key: 'engagement', url: '/web/content/192820' }, { key: 'engagement', url: '/web/content/192821' }, { key: 'engagement', url: '/web/content/192822' }, { key: 'engagement', url: '/web/content/192823' },
    { key: 'dinner', url: '/web/content/192762' }, { key: 'dinner', url: '/web/content/192816' }, { key: 'dinner', url: '/web/content/192817' }, { key: 'dinner', url: '/web/content/192818' }, { key: 'dinner', url: '/web/content/192819' },
    { key: 'birthday_girl', url: '/web/content/192760' }, { key: 'birthday_girl', url: '/web/content/192812' }, { key: 'birthday_girl', url: '/web/content/192813' }, { key: 'birthday_girl', url: '/web/content/192814' }, { key: 'birthday_girl', url: '/web/content/192815' },
    { key: 'birthday_boy', url: '/web/content/192763' }, { key: 'birthday_boy', url: '/web/content/192808' }, { key: 'birthday_boy', url: '/web/content/192809' }, { key: 'birthday_boy', url: '/web/content/192810' }, { key: 'birthday_boy', url: '/web/content/192811' },
    { key: 'graduation', url: '/web/content/192764' }, { key: 'graduation', url: '/web/content/192828' }, { key: 'graduation', url: '/web/content/192829' }, { key: 'graduation', url: '/web/content/192830' }, { key: 'graduation', url: '/web/content/192831' },
    { key: 'baby', url: '/web/content/192765' }, { key: 'baby', url: '/web/content/192804' }, { key: 'baby', url: '/web/content/192805' }, { key: 'baby', url: '/web/content/192806' }, { key: 'baby', url: '/web/content/192807' },
    { key: 'aqeeqah', url: '/web/content/192766' }, { key: 'aqeeqah', url: '/web/content/192800' }, { key: 'aqeeqah', url: '/web/content/192801' }, { key: 'aqeeqah', url: '/web/content/192802' }, { key: 'aqeeqah', url: '/web/content/192803' },
    { key: 'iftar', url: '/web/content/192767' }, { key: 'iftar', url: '/web/content/192832' }, { key: 'iftar', url: '/web/content/192833' }, { key: 'iftar', url: '/web/content/192834' }, { key: 'iftar', url: '/web/content/192835' },
    { key: 'memorial', url: '/web/content/192768' }, { key: 'memorial', url: '/web/content/192836' }, { key: 'memorial', url: '/web/content/192837' }, { key: 'memorial', url: '/web/content/192838' }, { key: 'memorial', url: '/web/content/192839' },
    { key: 'general', url: '/web/content/192769' }, { key: 'general', url: '/web/content/192824' }, { key: 'general', url: '/web/content/192825' }, { key: 'general', url: '/web/content/192826' }, { key: 'general', url: '/web/content/192827' },
  ];

  const CATEGORY_PROMPT_HINTS = {
    engagement:    'elegant Arabic engagement invitation, soft watercolor florals and gold leaves, cream paper, romantic, no text',
    dinner:        'elegant dinner invitation, sage olive branches, linen texture, sophisticated, minimal, no text',
    birthday_girl: 'sweet girl birthday invitation, pink balloons and pastel confetti, dreamy, no text',
    birthday_boy:  'playful boy birthday invitation, coral and orange balloons, festive confetti, no text',
    graduation:    'elegant graduation invitation, gold laurel wreath on deep navy, congratulatory, no text',
    baby:          'soft baby announcement invitation, pastel pink and blue, baby shoes and stars, dreamy, no text',
    aqeeqah:       'elegant aqeeqah invitation, gold Islamic arch and arabesque on cream, traditional, no text',
    iftar:         'Ramadan iftar invitation, gold crescent moon and lantern on deep purple, warm, festive, no text',
    memorial:      'dignified memorial card background, soft grey watercolor, single white rose, subdued, no text',
    general:       'festive party invitation background, coral and gold confetti and sparkles, warm, celebratory, no text',
  };

  const [title, setTitle] = React.useState('');
  const [titleFont, setTitleFont] = React.useState(lang === 'ar' ? 'amiri' : 'fraunces');
  const [honoredNames, setHonoredNames] = React.useState('');
  const [arabicBody, setArabicBody] = React.useState('');
  const [startDt, setStartDt] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [cityId, setCityId] = React.useState('');
  const [capacity, setCapacity] = React.useState('');
  const [cost, setCost] = React.useState('');
  const [deadline, setDeadline] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [isPublic, setIsPublic] = React.useState(false);
  const [effect, setEffect] = React.useState('none');
  const [theme, setTheme] = React.useState('warm_sky');
  const DEFAULT_COVER_URL = '/web/content/192760';
  const DEFAULT_COVER_KEY = 'birthday_girl';
  const [coverUrl, setCoverUrl] = React.useState(DEFAULT_COVER_URL);
  const [originalCoverUrl, setOriginalCoverUrl] = React.useState(DEFAULT_COVER_URL);
  const [coverKey, setCoverKey] = React.useState(DEFAULT_COVER_KEY);
  const [manuallyEdited, setManuallyEdited] = React.useState(false);
  const [textShapes, setTextShapes] = React.useState([]);
  const [showGenText, setShowGenText] = React.useState(false);
  const [gtTone, setGtTone] = React.useState('elegant');
  const [gtLoading, setGtLoading] = React.useState(false);
  const [gtError, setGtError] = React.useState(null);

  const SUBTITLE_BY_CATEGORY = {
    engagement:    { en: 'ENGAGEMENT',     ar: 'حفل خطوبة' },
    dinner:        { en: 'DINNER',         ar: 'دعوة عشاء' },
    birthday_girl: { en: 'BIRTHDAY PARTY', ar: 'حفلة ميلاد' },
    birthday_boy:  { en: 'BIRTHDAY PARTY', ar: 'حفلة ميلاد' },
    graduation:    { en: 'GRADUATION',     ar: 'حفل تخرج' },
    baby:          { en: 'NEW BABY',       ar: 'مولود جديد' },
    aqeeqah:       { en: 'AQEEQAH',        ar: 'عقيقة' },
    iftar:         { en: 'IFTAR',          ar: 'إفطار' },
    memorial:      { en: 'IN MEMORY',      ar: 'تأبين' },
    general:       { en: 'INVITATION',     ar: 'دعوة' },
  };
  const [coverAttId, setCoverAttId] = React.useState(null);
  const [coverB64, setCoverB64] = React.useState(null);
  const [addons, setAddons] = React.useState([]);
  const [addonValues, setAddonValues] = React.useState({});
  const [activeBottomPanel, setActiveBottomPanel] = React.useState(null);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [showBurst, setShowBurst] = React.useState(false);
  const [aiLoading, setAiLoading] = React.useState(null);
  const [aiError, setAiError] = React.useState(null);
  const [copyOpts, setCopyOpts] = React.useState(null);
  const [aiRemaining, setAiRemaining] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [showImagePicker, setShowImagePicker] = React.useState(false);
  const [imgCategory, setImgCategory] = React.useState('all');
  const [showGenerate, setShowGenerate] = React.useState(false);
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [aiResult, setAiResult] = React.useState(null);
  const fileInputRef = React.useRef(null);
  const refFileRef = React.useRef(null);
  const uploadInPickerRef = React.useRef(null);

  React.useEffect(() => {
    if (!globalState.user) {
      api.get('me').then(res => {
        if (res && res.ok && res.user) setGlobalState({ ...globalState, user: res.user });
        else window.location.hash = '#/signin';
      }).catch(() => { window.location.hash = '#/signin'; });
    }
  }, []);

  const [pinturaReady, setPinturaReady] = React.useState(!!window._pintura);
  React.useEffect(() => {
    if (window._pintura) { setPinturaReady(true); return; }
    if (!document.querySelector('link[data-pintura-css]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://esm.sh/@pqina/pintura@8/pintura.css';
      l.dataset.pinturaCss = '1';
      document.head.appendChild(l);
    }
    import('https://esm.sh/@pqina/pintura@8').then(m => { window._pintura = m; setPinturaReady(true); }).catch(err => { console.error('Pintura load failed', err); });
  }, []);

  const loadImage = (url) => new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = (err) => reject(err);
    im.src = url;
  });

  const sampleZoneBrightness = async (imageUrl) => {
    try {
      const img = await loadImage(imageUrl);
      const W = img.naturalWidth || 1024;
      const H = img.naturalHeight || 1366;
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const sample = (yStart, yEnd) => {
        const x = Math.max(0, Math.floor(W * 0.10));
        const w = Math.max(1, Math.floor(W * 0.80));
        const y = Math.max(0, Math.floor(H * yStart));
        const h = Math.max(1, Math.floor(H * (yEnd - yStart)));
        const data = ctx.getImageData(x, y, w, h).data;
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        }
        const px = data.length / 4;
        return px > 0 ? (sum / px) / 255 : 0.7;
      };
      return {
        top:    Number(sample(0.06, 0.40).toFixed(3)),
        middle: Number(sample(0.44, 0.66).toFixed(3)),
        bottom: Number(sample(0.70, 0.94).toFixed(3)),
      };
    } catch (e) { return null; }
  };

  const fetchAsDataUrl = async (url) => {
    if (!url) return url;
    if (url.startsWith('data:')) return url;
    if (typeof window !== 'undefined') {
      window._stickerCache = window._stickerCache || {};
      if (window._stickerCache[url]) return window._stickerCache[url];
    }
    try {
      const resp = await fetch(url, { credentials: 'same-origin' });
      if (!resp.ok) return url;
      const blob = await resp.blob();
      const dataUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = reject;
        fr.readAsDataURL(blob);
      });
      if (typeof window !== 'undefined') window._stickerCache[url] = dataUrl;
      return dataUrl;
    } catch (e) { return url; }
  };

  const computeAnnotations = (W, H, titleText, fontFamily, langCode, key) => {
    const trimmed = (titleText || '').trim();
    if (!trimmed) return [];
    let titlePx = Math.max(40, Math.min(96, Math.round(W * 0.075)));
    const off = document.createElement('canvas').getContext('2d');
    off.font = '700 ' + titlePx + 'px ' + fontFamily;
    while (off.measureText(trimmed).width > W * 0.86 && titlePx > 28) {
      titlePx -= 4;
      off.font = '700 ' + titlePx + 'px ' + fontFamily;
    }
    return [{
      id: 'evt-title',
      x: Math.round(W * 0.05),
      y: Math.round(H * 0.12),
      width: Math.round(W * 0.90),
      height: Math.round(H * 0.10),
      text: trimmed,
      fontFamily: fontFamily,
      fontSize: titlePx,
      fontWeight: 700,
      textAlign: 'center',
      color: [58/255, 38/255, 32/255],
    }];
  };

  const wrapTextLines = (ctx, text, maxWidth) => {
    if (!text) return [''];
    const paragraphs = String(text).split(/\r?\n/);
    const lines = [];
    for (const para of paragraphs) {
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { lines.push(''); continue; }
      let cur = '';
      for (const w of words) {
        const test = cur ? cur + ' ' + w : w;
        if (ctx.measureText(test).width > maxWidth && cur) { lines.push(cur); cur = w; }
        else { cur = test; }
      }
      if (cur) lines.push(cur);
    }
    return lines;
  };

  const colorToCss = (c) => {
    if (!c) return '#3A2620';
    if (typeof c === 'string') return c;
    if (Array.isArray(c)) {
      const max = c[0] <= 1 && c[1] <= 1 && c[2] <= 1 ? 255 : 1;
      return 'rgb(' + Math.round(c[0]*max) + ',' + Math.round(c[1]*max) + ',' + Math.round(c[2]*max) + ')';
    }
    return '#3A2620';
  };

  const composeLandscapeOG = async (sourceUrl) => {
    if (!sourceUrl) return null;
    try {
      const img = await loadImage(sourceUrl);
      const W = 1200, H = 630;
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');
      // Soft cream-coral gradient background
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#FAE7D4');
      grad.addColorStop(0.5, '#FFD4C2');
      grad.addColorStop(1, '#FFE0CD');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      // Subtle vignette
      const vg = ctx.createRadialGradient(W/2, H/2, H*0.3, W/2, H/2, W*0.7);
      vg.addColorStop(0, 'rgba(255,255,255,0)');
      vg.addColorStop(1, 'rgba(74,22,13,0.10)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
      // Center the cover image as a portrait card with shadow
      const ar = (img.naturalWidth || 1024) / (img.naturalHeight || 1366);
      const targetH = H - 80;
      const targetW = targetH * ar;
      const dx = Math.round((W - targetW) / 2);
      const dy = 40;
      ctx.shadowColor = 'rgba(74,22,13,0.32)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(dx, dy, targetW, targetH);
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.drawImage(img, dx, dy, targetW, targetH);
      return canvas.toDataURL('image/jpeg', 0.86);
    } catch (e) { return null; }
  };

    const composeFromShapes = async (sourceUrl, shapes) => {
    const fontNames = new Set();
    (shapes || []).forEach(s => { if (s.fontFamily) fontNames.add((s.fontFamily.split(',')[0] || '').replace(/'/g, '').trim()); });
    for (const fn of fontNames) { try { await document.fonts.load('700 96px "' + fn + '"'); } catch (e) {} }
    const img = await loadImage(sourceUrl);
    const W = img.naturalWidth || 1024;
    const H = img.naturalHeight || 1366;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    // First pass: draw stickers (image shapes) so text sits on top
    for (const s of (shapes || [])) {
      const stickerSrc = s && (s.src || s.backgroundImage);
      if (!stickerSrc) continue;
      try {
        const stickerImg = await loadImage(stickerSrc);
        ctx.save();
        const cx = (s.x || 0) + (s.width || 200) / 2;
        const cy = (s.y || 0) + (s.height || 200) / 2;
        ctx.translate(cx, cy);
        if (s.rotate) ctx.rotate((s.rotate * Math.PI) / 180);
        ctx.drawImage(stickerImg, -(s.width || 200) / 2, -(s.height || 200) / 2, s.width || 200, s.height || 200);
        ctx.restore();
      } catch (e) { /* sticker failed to load; skip */ }
    }
    // Second pass: draw text on top
    for (const s of (shapes || [])) {
      if (!s || !s.text) continue;
      const fs = s.fontSize || 32;
      const fw = s.fontWeight || 600;
      const ff = s.fontFamily || 'sans-serif';
      ctx.font = fw + ' ' + (s.italic ? 'italic ' : '') + fs + 'px ' + ff;
      ctx.fillStyle = colorToCss(s.color || s.fontColor);
      ctx.textAlign = s.textAlign || 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = s.id === 'evt-title' ? 'rgba(255,255,255,0.55)' : 'transparent';
      ctx.shadowBlur = s.id === 'evt-title' ? 18 : 0;
      const cx = (s.x || 0) + (s.width || W * 0.8) / 2;
      const cy = (s.y || 0) + (s.height || fs * 1.4) / 2;
      const maxW = (s.width || W * 0.86) - 12;
      const lines = wrapTextLines(ctx, s.text, maxW);
      const lineH = fs * 1.18;
      const startY = cy - ((lines.length - 1) * lineH) / 2;
      lines.forEach((ln, i) => ctx.fillText(ln, s.textAlign === 'left' ? (s.x + 6) : (s.textAlign === 'right' ? (s.x + s.width - 6) : cx), startY + i * lineH));
    }
    ctx.shadowBlur = 0;
    return canvas.toDataURL('image/jpeg', 0.92);
  };

  const titleComposeRef = React.useRef(0);
  React.useEffect(() => {
    if (manuallyEdited) return;
    const trimmed = (title || '').trim();
    if (!trimmed) { setTextShapes([]); return; }
    const myToken = ++titleComposeRef.current;
    const t = setTimeout(async () => {
      try {
        const im = await loadImage(originalCoverUrl);
        if (myToken !== titleComposeRef.current) return;
        const shapes = computeAnnotations(im.naturalWidth || 1024, im.naturalHeight || 1366, trimmed, currentFont.family, lang, coverKey);
        setTextShapes(shapes);
      } catch (err) { console.error('shape compute failed', err); }
    }, 700);
    return () => clearTimeout(t);
  }, [title, titleFont, lang, coverKey, originalCoverUrl, manuallyEdited]);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!originalCoverUrl) return;
        const composed = (textShapes && textShapes.length)
          ? await composeFromShapes(originalCoverUrl, textShapes)
          : originalCoverUrl;
        if (cancelled) return;
        setCoverUrl(composed);
        setCoverAttId(null);
        setCoverB64(composed.startsWith('data:') ? composed.split(',')[1] : null);
      } catch (err) { console.error('display compose failed', err); }
    })();
    return () => { cancelled = true; };
  }, [originalCoverUrl, textShapes]);

  const PINTURA_UTILS = ['annotate', 'sticker', 'crop', 'filter', 'finetune'];
  const PINTURA_DEFAULT_UTIL = 'annotate';
  const PINTURA_STICKERS = (function(){
    const o = (typeof window !== 'undefined' && window.location && window.location.origin) ? window.location.origin : '';
    const u = (id) => o + '/web/content/' + id;
    return [
      ['Florals',    [u(171966), u(171967), u(171965), u(171979), u(171978), u(171962), u(171963), u(171964)]],
      ['Balloons',   [u(171959), u(171961), u(171960), u(171956), u(171958), u(171957)]],
      ['Celebrations', [u(171968), u(171969), u(171970), u(171972), u(171971), u(171973)]],
      ['Baby & soft', [u(171955), u(171953), u(171954)]],
      ['Islamic',    [u(171950), u(171952), u(171951), u(171975), u(171974), u(171976)]],
      ['Doves & memorial', [u(171977)]],
    ];
  })();
  const openPinturaEditor = async (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (!originalCoverUrl) return;
    if (!window._pintura) { setError(lang === 'ar' ? 'محرر الصور قيد التحميل…' : 'Image editor still loading…'); return; }
    try {
      const { openDefaultEditor, getEditorDefaults } = window._pintura;
      const defaults = getEditorDefaults();
      // Pre-convert sticker URLs and decoration shape srcs to data URLs (Pintura PNG-via-URL renders black otherwise)
      const stickerGroups = await Promise.all(PINTURA_STICKERS.map(async (group) => {
        const label = group[0];
        const urls = group[1] || [];
        const dataUrls = await Promise.all(urls.map(fetchAsDataUrl));
        return [label, dataUrls];
      }));
      const annotations = await Promise.all((textShapes || []).map(async (s) => {
        if (!s) return s;
        let next = s;
        if (s.src) {
          const d = await fetchAsDataUrl(s.src);
          next = { ...next, src: d, backgroundImage: d, fillColor: null, isImage: true };
        } else if (s.backgroundImage) {
          const d = await fetchAsDataUrl(s.backgroundImage);
          next = { ...next, backgroundImage: d, src: d, fillColor: null, isImage: true };
        }
        return next;
      }));
      const PINTURA_FONT_FAMILIES = [
        // Latin display
        ["'Fraunces', Georgia, serif",         'Fraunces'],
        ["'Playfair Display', Georgia, serif", 'Playfair'],
        ["'DM Serif Display', Georgia, serif", 'DM Serif'],
        ["'Bodoni Moda', Georgia, serif",      'Bodoni'],
        ["'Cormorant Garamond', serif",        'Cormorant'],
        ["'Marcellus', serif",                 'Marcellus'],
        ["'Libre Bodoni', serif",              'Libre Bodoni'],
        ["'Cinzel', serif",                    'Cinzel'],
        ["'Abril Fatface', display",           'Abril'],
        ["'Yeseva One', display",              'Yeseva'],
        ["'Lobster', display",                 'Lobster'],
        ["'Pacifico', cursive",                'Pacifico'],
        ["'Great Vibes', cursive",             'Great Vibes'],
        ["'Italianno', cursive",               'Italianno'],
        ["'Pinyon Script', cursive",           'Pinyon'],
        ["'Sacramento', cursive",              'Sacramento'],
        ["'Allura', cursive",                  'Allura'],
        ["'Tangerine', cursive",               'Tangerine'],
        ["'Dancing Script', cursive",          'Dancing'],
        ["'Parisienne', cursive",              'Parisienne'],
        ["'Alex Brush', cursive",              'Alex Brush'],
        ["'Inter', system-ui, sans-serif",     'Inter'],
        // Arabic primary
        ["'Thmanyah Serif Display', serif",    'ثمانية دسبلي'],
        ["'Thmanyah Sans', sans-serif",        'ثمانية سانس'],
        // Arabic Naskh / classical
        ["'Amiri', 'Tajawal', serif",          'أميري'],
        ["'Lateef', serif",                    'لطيف'],
        ["'Markazi Text', serif",              'مركزي'],
        ["'Scheherazade New', serif",          'شهرزاد'],
        ["'Noto Naskh Arabic', serif",         'نوتو نسخ'],
        // Arabic Ruq'ah / calligraphic
        ["'Aref Ruqaa', serif",                'عارف رقعة'],
        ["'Aref Ruqaa Ink', serif",            'رقعة حبر'],
        // Arabic Kufic
        ["'Reem Kufi', serif",                 'ريم كوفي'],
        ["'Reem Kufi Fun', serif",             'ريم لعوب'],
        ["'Reem Kufi Ink', serif",             'ريم حبر'],
        ["'Qahiri', serif",                    'قاهري'],
        ["'Kufam', serif",                     'كوفام'],
        ["'Noto Kufi Arabic', serif",          'نوتو كوفي'],
        // Arabic Nastaliq
        ["'Mirza', serif",                     'ميرزا'],
        ["'Gulzar', serif",                    'گلزار'],
        ["'Noto Nastaliq Urdu', serif",        'نوتو نستعليق'],
        // Arabic modern sans
        ["'Cairo', sans-serif",                'القاهرة'],
        ["'Tajawal', sans-serif",              'تجوال'],
        ["'Almarai', sans-serif",              'المراعي'],
        ["'IBM Plex Sans Arabic', sans-serif", 'IBM بلكس'],
        ["'Mada', sans-serif",                 'مدى'],
        ["'Changa', sans-serif",               'شنغا'],
        ["'Harmattan', serif",                 'هرمتان'],
        ["'Vazirmatn', sans-serif",            'وزيرمتن'],
        ["'Readex Pro', sans-serif",           'ريدكس'],
        // Arabic modern serif
        ["'El Messiri', serif",                'المصيري'],
        // Arabic display
        ["'Jomhuria', display",                'جمهورية'],
        ["'Rakkas', display",                  'رقّاص'],
        ["'Lalezar', cursive",                 'لاله‌زار'],
        ["'Lemonada', cursive",                'ليمونادا'],
        ["'Marhey', cursive",                  'مرحى'],
      ];
      // Build a quick lookup: first-quoted family name -> canonical font-family stack.
      // This lets us normalize incoming AI shape fonts so Pintura's dropdown matches them exactly.
      const PINTURA_FONT_LOOKUP = {};
      PINTURA_FONT_FAMILIES.forEach(([stack]) => {
        const m = stack.match(/'([^']+)'/);
        if (m) PINTURA_FONT_LOOKUP[m[1].toLowerCase()] = stack;
      });
      const normalizeFontFamily = (raw) => {
        if (!raw || typeof raw !== 'string') return raw;
        const m = raw.match(/'([^']+)'/);
        if (m) {
          const canonical = PINTURA_FONT_LOOKUP[m[1].toLowerCase()];
          if (canonical) return canonical;
        }
        return raw;
      };
      const normalizedAnnotations = (annotations || []).map(s => (s && s.fontFamily) ? { ...s, fontFamily: normalizeFontFamily(s.fontFamily) } : s);
      const editor = openDefaultEditor({
        ...defaults,
        src: originalCoverUrl,
        imageAnnotation: normalizedAnnotations,
        imageCropAspectRatio: 3/4,
        utils: PINTURA_UTILS,
        util: PINTURA_DEFAULT_UTIL,
        stickers: stickerGroups,
        stickerEnableSelectImage: false,
        shapeControls: {
          fontFamilyOptions: PINTURA_FONT_FAMILIES,
          fontSizeOptions: [12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72, 84, 96, 110, 128, 150, 180, 220],
        },
      });
      editor.on('process', ({ imageState, dest }) => {
        const newShapes = (imageState && Array.isArray(imageState.annotation)) ? imageState.annotation : textShapes;
        setTextShapes(newShapes);
        setManuallyEdited(true);
      });
      editor.on('loaderror', (err) => { console.error('Pintura load error', err); setError('Failed to load image into editor.'); });
    } catch (err) { console.error(err); setError('Editor failed: ' + (err.message || err)); }
  };

  const openGenText = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setGtError(null);
    setShowGenText(true);
  };

  const runGenText = async () => {
    setGtError(null); setGtLoading(true);
    try {
      const im = await loadImage(originalCoverUrl);
      const W = im.naturalWidth || 1024;
      const H = im.naturalHeight || 1366;
      const dateDisplay = startDt ? (function(){
        try {
          const d = new Date(startDt);
          if (isNaN(d.getTime())) return '';
          return d.toLocaleString(lang === 'ar' ? 'ar' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
        } catch (e) { return ''; }
      })() : '';
      const zoneBrightness = await sampleZoneBrightness(originalCoverUrl);
      const res = await api.post('ai/compose-text-layout', {
        title: title || '', date: startDt || '', date_display: dateDisplay,
        location: location || '', body: arabicBody || '',
        tone: gtTone, font_family: currentFont.family, cover_key: coverKey, lang: lang,
        image_w: W, image_h: H,
        zone_brightness: zoneBrightness,
      });
      if (res && res.ok && Array.isArray(res.shapes)) {
        setTextShapes(res.shapes);
        setManuallyEdited(true);
        if (typeof res.remaining === 'number') setAiRemaining(res.remaining);
        setShowGenText(false);
      } else {
        setGtError((res && res.error) || 'AI failed to compose text');
      }
    } catch (err) { setGtError(err.message || 'network error'); }
    setGtLoading(false);
  };

  // Keep the title-shape text in sync if user edits the title input after a Generate
  React.useEffect(() => {
    if (!manuallyEdited) return;
    if (!textShapes || !textShapes.length) return;
    const trimmed = (title || '').trim();
    if (!trimmed) return;
    const cur = textShapes.find(s => s.id === 'evt-title');
    if (cur && cur.text !== trimmed) {
      setTextShapes(textShapes.map(s => s.id === 'evt-title' ? { ...s, text: trimmed } : s));
    }
  }, [title, manuallyEdited]);

  if (!globalState.user) return <div className="byalah-shell" style={{ padding: 40, textAlign: 'center', color: '#5A3A31' }}>{t(lang, 'common.loading')}</div>;

  const fmtHijri = (s) => { if (!s) return ''; const d = new Date(s); if (isNaN(d.getTime())) return ''; try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { return ''; } };

  const THEME_BG = {
    warm_sky: 'linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)',
    night:    'linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)',
    desert:   'linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)',
    karak:    'linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)',
    classic:  'linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)',
    coastal:  'linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)',
    mountain: 'linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)',
  };
  const THEME_PAGE_TINT = {
    warm_sky: 'linear-gradient(180deg, rgba(245,184,74,0.40) 0%, rgba(255,200,150,0.30) 40%, rgba(250,231,212,0.22) 100%)',
    night:    'linear-gradient(180deg, rgba(123,63,107,0.55) 0%, rgba(60,30,50,0.35) 50%, rgba(42,20,14,0.45) 100%)',
    desert:   'linear-gradient(180deg, rgba(245,184,74,0.42) 0%, rgba(255,127,94,0.32) 50%, rgba(217,69,42,0.22) 100%)',
    karak:    'linear-gradient(180deg, rgba(232,155,168,0.50) 0%, rgba(242,93,61,0.25) 50%, rgba(123,63,107,0.28) 100%)',
    classic:  'linear-gradient(180deg, rgba(255,212,194,0.55) 0%, rgba(255,231,212,0.35) 50%, rgba(255,229,212,0.22) 100%)',
    coastal:  'linear-gradient(180deg, rgba(169,201,224,0.50) 0%, rgba(142,200,184,0.32) 50%, rgba(220,235,240,0.20) 100%)',
    mountain: 'linear-gradient(180deg, rgba(142,200,184,0.50) 0%, rgba(154,162,106,0.32) 50%, rgba(220,225,200,0.22) 100%)',
  };
  const themes = [
    { key: 'warm_sky', label: lang === 'ar' ? 'سماء دافئة' : 'Warm sky' },
    { key: 'night',    label: lang === 'ar' ? 'ليل' : 'Night' },
    { key: 'desert',   label: lang === 'ar' ? 'صحراء' : 'Desert' },
    { key: 'karak',    label: lang === 'ar' ? 'كرك' : 'Karak' },
    { key: 'classic',  label: lang === 'ar' ? 'كلاسيكي' : 'Classic' },
    { key: 'coastal',  label: lang === 'ar' ? 'ساحلي' : 'Coastal' },
    { key: 'mountain', label: lang === 'ar' ? 'جبلي' : 'Mountain' },
  ];

  const EffectPreview = ({ kind, small }) => {
    if (!kind || kind === 'none') return null;
    const n = small ? 8 : 36;
    let palette;
    if (kind === 'confetti')      palette = ['#F25D3D', '#F5B84A', '#E89BA8', '#7B3F6B', '#8EC8B8'];
    else if (kind === 'sparkles') palette = ['#F5B84A', '#FFD988'];
    else if (kind === 'bokeh')    palette = ['#FFFFFF', '#FFE7C2'];
    else if (kind === 'hearts')   palette = ['#E83E83', '#FFB7D4'];
    else return null;
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 4 }}>
        {Array.from({ length: n }).map((_, i) => {
          const col = palette[i % palette.length];
          const left = (i * 37 + 11) % 96;
          const top  = (i * 53 + 7)  % 92;
          const delay = (i * 0.17) % 2.4;
          const dur = 2.4 + ((i * 0.31) % 2.2);
          const size = kind === 'bokeh' ? (14 + (i % 4) * 8) : kind === 'hearts' ? (12 + (i % 3) * 6) : kind === 'confetti' ? (8 + (i % 3) * 5) : (8 + (i % 4) * 4);
          const blur = kind === 'bokeh' ? 4 : 0;
          const baseRot = kind === 'confetti' ? (i * 47) % 360 : 0;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.4, 1.15, 0.4], y: kind === 'hearts' ? [0, -32, 0] : kind === 'confetti' ? [0, 24, 0] : [0, -18, 0], rotate: kind === 'confetti' ? [baseRot, baseRot + 120, baseRot + 240] : 0 }}
              transition={{ duration: dur, repeat: Infinity, delay, ease: 'easeInOut' }}
              style={{ position: 'absolute', left: left + '%', top: top + '%', width: size, height: size }}>
              {kind === 'sparkles' && <svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill={col}/></svg>}
              {kind === 'bokeh' && <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: col, opacity: 0.6, filter: 'blur(' + blur + 'px)' }} />}
              {kind === 'hearts' && <svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 21 C12 21 4 14 4 8 C4 5 6 3 9 3 C10.5 3 12 4 12 5.5 C12 4 13.5 3 15 3 C18 3 20 5 20 8 C20 14 12 21 12 21 Z" fill={col}/></svg>}
              {kind === 'confetti' && <div style={{ width: '100%', height: '50%', background: col, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />}
            </motion.div>
          );
        })}
      </div>
    );
  };
  const visibleFonts = TITLE_FONTS.filter(f => f.script === (lang === 'ar' ? 'ar' : 'en'));
  React.useEffect(() => { const cur = TITLE_FONTS.find(f => f.key === titleFont); if (!cur || cur.script !== (lang === 'ar' ? 'ar' : 'en')) setTitleFont(visibleFonts[0].key); }, [lang]);
  const currentFont = TITLE_FONTS.find(f => f.key === titleFont) || visibleFonts[0];

  const [showFontPicker, setShowFontPicker] = React.useState(false);
  const [albumEnabled, setAlbumEnabled] = React.useState(false);
  const IconAlbum = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>);
  const allAddons = [
    { key: 'link',       label: t(lang, 'create.addon.link'),       icon: IconLink,    placeholder: 'https://…' },
    { key: 'playlist',   label: t(lang, 'create.addon.playlist'),   icon: IconMusic,   placeholder: lang === 'ar' ? 'رابط قائمة Spotify / Apple Music' : 'Spotify / Apple Music link' },
    { key: 'dress_code', label: t(lang, 'create.addon.dress_code'), icon: IconTshirt,  placeholder: lang === 'ar' ? 'أبيض • رسمي • بحري…' : 'All white • Beach chic • Glam…' },
    { key: 'address',    label: t(lang, 'create.addon.address'),    icon: IconMap,     placeholder: lang === 'ar' ? 'العنوان الكامل، الدور، الوحدة…' : 'Street address, floor, unit…' },
    { key: 'album',      label: lang === 'ar' ? 'ألبوم مشترك للضيوف' : 'Shared guest album', icon: IconAlbum, placeholder: '', toggleOnly: true, hint: lang === 'ar' ? 'سيستطيع الضيوف رفع الصور إلى ألبوم الفعالية' : 'Guests can upload photos to the event album' },
  ];
  const toggleAddon = (key) => {
    if (addons.includes(key)) {
      setAddons(addons.filter(a => a !== key));
      const v = { ...addonValues }; delete v[key]; setAddonValues(v);
      if (key === 'address') setAddress('');
      if (key === 'album') setAlbumEnabled(false);
    } else {
      setAddons([...addons, key]);
      if (key === 'album') setAlbumEnabled(true);
    }
  };

  const handleAICopy = async () => {
    setAiError(null); setAiLoading('copy');
    try {
      const res = await api.post('ai/invitation-copy', { template: 'general', names: honoredNames ? honoredNames.split(/\s+و\s+|,/).map(s => s.trim()).filter(Boolean) : [], tone: 'formal', when: startDt, venue: location });
      if (res && res.ok) { setCopyOpts(res.options || []); if (typeof res.remaining === 'number') setAiRemaining(res.remaining); }
      else setAiError((res && res.error) || 'AI request failed');
    } catch (e) { setAiError(e.message || 'network error'); }
    setAiLoading(null);
  };

  const buildDefaultPrompt = (cat) => {
    const titleHint = title ? title : (honoredNames || 'celebration');
    const catHint = cat && CATEGORY_PROMPT_HINTS[cat] ? CATEGORY_PROMPT_HINTS[cat] : 'beautiful invitation cover, soft warm tones, no text';
    return catHint + (titleHint && titleHint !== 'celebration' ? '. Theme inspired by: ' + titleHint : '');
  };

  const openGenerate = (cat) => {
    setAiResult(null);
    setAiError(null);
    setAiPrompt(buildDefaultPrompt(cat || imgCategory !== 'all' ? imgCategory : null));
    setShowGenerate(true);
  };

  const runGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setAiError(null); setAiLoading('image'); setAiResult(null);
    try {
      const res = await api.post('ai/generate-cover', { prompt: aiPrompt.slice(0, 1100), size: '1024x1536', quality: 'medium' });
      if (res && res.ok) {
        setAiResult({ url: res.url || ('data:image/png;base64,' + res.b64), attachment_id: res.attachment_id, b64: res.b64 });
        if (typeof res.remaining === 'number') setAiRemaining(res.remaining);
      } else setAiError((res && res.error) || 'image generation failed');
    } catch (e) { setAiError(e.message || 'network error'); }
    setAiLoading(null);
  };

  const acceptAiResult = () => {
    if (!aiResult) return;
    setCoverUrl(aiResult.url);
    setOriginalCoverUrl(aiResult.url);
    setCoverKey(imgCategory && imgCategory !== 'all' ? imgCategory : 'general');
    setManuallyEdited(false);
    setCoverAttId(aiResult.attachment_id || null);
    setCoverB64(aiResult.b64 || null);
    setAiResult(null); setShowGenerate(false); setShowImagePicker(false);
  };

  const handleReferenceUpload = (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (file.size > 4 * 1024 * 1024) { setAiError('Image too large (max 4MB).'); return; }
    const r = new FileReader();
    r.onload = async () => {
      const b64 = (r.result || '').split(',')[1]; if (!b64) return;
      setAiError(null); setAiLoading('analyze');
      try {
        const res = await api.post('ai/analyze-reference', { image_b64: b64 });
        if (res && res.ok && res.analysis) {
          const a = res.analysis;
          if (a.arabic_text) setArabicBody(a.arabic_text);
          if (Array.isArray(a.suggested_names) && a.suggested_names.length) setHonoredNames(a.suggested_names.join(' و '));
          if (typeof res.remaining === 'number') setAiRemaining(res.remaining);
        } else setAiError((res && res.error) || 'analysis failed');
      } catch (err) { setAiError(err.message || 'network error'); }
      setAiLoading(null);
    };
    r.readAsDataURL(file);
  };

  const handleFilePick = () => { if (fileInputRef.current) fileInputRef.current.click(); };
  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (file.size > 4 * 1024 * 1024) { setError('Image too large (max 4MB).'); return; }
    const reader = new FileReader();
    reader.onload = () => { setCoverUrl(reader.result); setOriginalCoverUrl(reader.result); setCoverKey('general'); setManuallyEdited(false); setCoverAttId(null); setCoverB64((reader.result || '').split(',')[1]); setShowImagePicker(false); };
    reader.readAsDataURL(file);
  };
  const handleUploadInPicker = () => { if (uploadInPickerRef.current) uploadInPickerRef.current.click(); };
  const handleUploadInPickerChange = (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (file.size > 4 * 1024 * 1024) { setError('Image too large (max 4MB).'); return; }
    const reader = new FileReader();
    reader.onload = () => { setCoverUrl(reader.result); setOriginalCoverUrl(reader.result); setCoverKey('general'); setManuallyEdited(false); setCoverAttId(null); setCoverB64((reader.result || '').split(',')[1]); setShowImagePicker(false); };
    reader.readAsDataURL(file);
  };

  const submit = async () => {
    setError(null);
    if (!title.trim() && !honoredNames.trim()) { setError('Give your gathering a name.'); return; }
    setLoading(true);
    try {
      let html = description ? ('<p>' + description.replace(/\n/g, '<br/>') + '</p>') : '';
      if (arabicBody) html = '<p dir="rtl">' + arabicBody.replace(/\n/g, '<br/>') + '</p>' + html;
      if (addonValues.registry) html += '<p><strong>Registry:</strong> <a href="' + addonValues.registry + '" target="_blank">' + addonValues.registry + '</a></p>';
      if (addonValues.food) html += '<p><strong>Menu:</strong> ' + addonValues.food + '</p>';
      if (addonValues.parking) html += '<p><strong>Parking:</strong> ' + addonValues.parking + '</p>';
      if (addonValues.accommodations) html += '<p><strong>Stay:</strong> ' + addonValues.accommodations + '</p>';
      const payload = {
        name: title || honoredNames || 'Untitled', arabic_body: arabicBody, honored_names: honoredNames, locale: lang === 'ar' ? 'ar' : 'en',
        title_font: titleFont,
        start_datetime: startDt, rsvp_deadline: deadline, location_name: location,
        location_address: addons.includes('address') ? (addonValues.address || address) : address,
        city_id: cityId || null, capacity: capacity, cost_per_person: cost, description: html,
        is_public: isPublic, theme: theme, effect: effect, album_enabled: albumEnabled,
        dress_code: addonValues.dress_code || '', playlist_url: addonValues.playlist || '', link_url: addonValues.link || '',
      };
      if (coverB64) payload.cover_image = coverB64;
      else if (coverAttId) payload.cover_attachment_id = coverAttId;
      else if (coverUrl) payload.cover_url = coverUrl;

      // Send the clean (no-text) source separately so list views can show the photo without text overlay.
      if (originalCoverUrl) {
        if (originalCoverUrl.startsWith('data:')) payload.original_cover_b64 = originalCoverUrl.split(',')[1];
        else payload.original_cover_url = originalCoverUrl;
      }
      const res = await api.post('events', payload);
      if (res && res.ok) { setShowBurst(true); setShowSuccess(true); setTimeout(() => { window.location.hash = '#/event/' + res.event_id; }, 1200); }
      else setError((res && res.error) || 'Failed to create');
    } catch (err) { setError((err && err.message) || 'Network error'); }
    setLoading(false);
  };

  const effects = [
    { key: 'none',     label: lang === 'ar' ? 'بدون' : 'None' },
    { key: 'confetti', label: lang === 'ar' ? 'كونفيتي' : 'Confetti' },
    { key: 'sparkles', label: lang === 'ar' ? 'لمعان' : 'Sparkle' },
    { key: 'bokeh',    label: lang === 'ar' ? 'بوكيه' : 'Bokeh' },
    { key: 'hearts',   label: lang === 'ar' ? 'قلوب' : 'Hearts' },
  ];
  const filteredCovers = imgCategory === 'all' ? COVER_LIBRARY : COVER_LIBRARY.filter(c => c.key === imgCategory);

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative', minHeight: '100dvh', backgroundImage: THEME_PAGE_TINT[theme] || undefined, backgroundRepeat: 'no-repeat', backgroundSize: '100% 100%', backgroundAttachment: 'fixed' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <Particles count={10} />
      <input type="file" ref={fileInputRef} accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
      <input type="file" ref={refFileRef} accept="image/*" style={{ display: 'none' }} onChange={handleReferenceUpload} />
      <input type="file" ref={uploadInPickerRef} accept="image/*" style={{ display: 'none' }} onChange={handleUploadInPickerChange} />

      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(255,251,247,0.94)', backdropFilter: 'blur(14px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20 }}>
            <Confetti count={60} />
            <div style={{ position: 'relative' }}><Burst show={showBurst} count={24} /><SuccessCheck show={true} /></div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="byalah-display-bold byalah-grad-text" style={{ fontSize: 32 }}>{t(lang, 'common.published')}</motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} style={{ color: '#5A3A31', fontSize: 14 }} dir={dirAttr}>{t(lang, 'common.invitation_ready')}</motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'relative', zIndex: 3, padding: '20px 20px 240px' }}>
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={springGentle} style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: 18 }}>
          <motion.button whileTap={{ scale: 0.9 }} className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0 }} onClick={() => history.back()}><IconX /></motion.button>
        </motion.div>

        <AnimatePresence>
          {(error || aiError) && <motion.div initial={{ opacity: 0, y: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="byalah-error">{error || aiError}</motion.div>}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, ...springGentle }} style={{ marginBottom: 14 }}>
          <motion.input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t(lang, 'create.untitled')} autoFocus whileFocus={{ scale: 1.02 }} transition={springSnap} dir={dirAttr}
            style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', textAlign: 'center', color: 'var(--ink-900)', fontSize: 38, fontWeight: 700, fontFamily: currentFont.family, letterSpacing: '-0.02em', lineHeight: 1.15 }} />
        </motion.div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <motion.button type="button" whileTap={{ scale: 0.94 }} whileHover={{ y: -1 }} onClick={() => setShowFontPicker(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px 7px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.85)', border: '1px solid var(--ink-100)', color: 'var(--ink-900)', cursor: 'pointer', boxShadow: 'var(--sh-sm)', fontFamily: 'inherit' }} dir={currentFont.script === 'ar' ? 'rtl' : 'ltr'} aria-label={lang === 'ar' ? 'غيّر خط العنوان' : 'Change title font'}>
            <span style={{ fontFamily: currentFont.family, fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{currentFont.script === 'ar' ? 'أب' : 'Aa'}</span>
            <span style={{ fontSize: 12, color: 'var(--ink-500)', fontFamily: 'inherit', fontWeight: 600 }}>{lang === 'ar' ? 'تغيير الخط' : 'Change font'}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--ink-500)' }}><polyline points="6 9 12 15 18 9"/></svg>
          </motion.button>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={springGentle} style={{ width: '100%', aspectRatio: '3/4', borderRadius: 24, position: 'relative', overflow: 'hidden', boxShadow: '0 28px 60px rgba(74,22,13,0.22), 0 10px 22px rgba(74,22,13,0.12)', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer', marginBottom: 18, background: coverUrl ? '#FFFFFF' : (THEME_BG[theme] || 'linear-gradient(135deg, var(--peach-100) 0%, var(--coral-100) 100%)') }} onClick={() => { if (!coverUrl) setShowImagePicker(true); }}>
          {coverUrl ? (
            <img src={coverUrl} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.55)' }}>
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </div>
          )}
          <EffectPreview kind={effect} />
          <motion.button whileTap={{ scale: 0.9 }} onClick={openGenText} dir="ltr" style={{ position: 'absolute', top: 12, right: 12, height: 36, padding: '0 12px', borderRadius: 18, border: 'none', background: 'rgba(42,20,14,0.78)', color: '#FFFFFF', fontSize: 12, fontWeight: 700, cursor: 'pointer', backdropFilter: 'blur(8px)', boxShadow: '0 4px 14px rgba(0,0,0,0.28)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 L13 9 L20 10 L13 11 L12 18 L11 11 L4 10 L11 9 Z"/></svg>
            {lang === 'ar' ? 'ولّد نص' : 'Generate text'}
          </motion.button>
          <div style={{ position: 'absolute', bottom: 14, right: 14, display: 'flex', gap: 8 }} dir="ltr">
            {coverUrl ? (
              <>
                <motion.button whileTap={{ scale: 0.92 }} onClick={(e) => { e.stopPropagation(); setShowImagePicker(true); }} style={{ height: 40, padding: '0 14px', borderRadius: 20, border: 'none', background: 'rgba(255,255,255,0.92)', color: 'var(--ink-900)', fontSize: 13, fontWeight: 700, cursor: 'pointer', backdropFilter: 'blur(8px)', boxShadow: '0 4px 14px rgba(0,0,0,0.18)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  {lang === 'ar' ? 'استبدل' : 'Change'}
                </motion.button>
                <motion.button whileTap={{ scale: 0.92 }} onClick={openPinturaEditor} disabled={!pinturaReady} style={{ height: 40, padding: '0 16px', borderRadius: 20, border: 'none', background: pinturaReady ? 'var(--coral-500)' : 'var(--ink-300)', color: '#FFFFFF', fontSize: 13, fontWeight: 700, cursor: pinturaReady ? 'pointer' : 'wait', backdropFilter: 'blur(8px)', boxShadow: '0 4px 14px rgba(74,22,13,0.32)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                  {pinturaReady ? (lang === 'ar' ? 'تعديل' : 'Edit') : (lang === 'ar' ? '…' : 'Loading…')}
                </motion.button>
              </>
            ) : (
              <motion.button whileTap={{ scale: 0.92 }} onClick={(e) => { e.stopPropagation(); setShowImagePicker(true); }} style={{ height: 44, padding: '0 18px', borderRadius: 22, border: 'none', background: 'var(--ink-900)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 6px 18px rgba(0,0,0,0.28)', display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'inherit' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                {lang === 'ar' ? 'أضف صورة' : 'Add image'}
              </motion.button>
            )}
          </div>
        </motion.div>

        {aiRemaining !== null && <div style={{ fontSize: 11, color: 'var(--ink-500)', marginBottom: 14, textAlign: 'center' }}>{t(lang, 'create.ai_remaining', { n: aiRemaining })}</div>}

        <motion.div className="byalah-glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...springGentle }} style={{ marginBottom: 22, padding: 4 }}>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconClock /></div><div className="byalah-field-row-label">{t(lang, 'create.when')}</div><input type="datetime-local" value={startDt} onChange={(e) => setStartDt(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit' }} dir="auto" /></div>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconMap /></div><div className="byalah-field-row-label">{t(lang, 'create.where')}</div><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t(lang, 'create.add_a_place')} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit', maxWidth: 160 }} dir="auto" /></div>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconCompass /></div><div className="byalah-field-row-label">{t(lang, 'create.city')}</div><select value={cityId} onChange={(e) => setCityId(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit' }}><option value="" style={{ background: '#FFFFFF', color: 'var(--ink-900)' }}>—</option>{(globalState.cities || []).map(c => (<option key={c.id} value={c.id} style={{ background: '#FFFFFF', color: 'var(--ink-900)' }}>{c.emoji} {lang === 'ar' ? (c.name_ar || c.name) : c.name}</option>))}</select></div>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconUsers /></div><div className="byalah-field-row-label">{t(lang, 'create.capacity')}</div><input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder={t(lang, 'create.unlimited')} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit', width: 90 }} dir="auto" /></div>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconCash /></div><div className="byalah-field-row-label">{t(lang, 'create.cost')}</div><input value={cost} onChange={(e) => setCost(e.target.value)} placeholder={t(lang, 'create.free')} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit', width: 110 }} dir="auto" /></div>
          <div className="byalah-field-row"><div className="byalah-field-row-icon"><IconHourglass /></div><div className="byalah-field-row-label">{t(lang, 'create.rsvp_deadline')}</div><input type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)} style={{ background: 'transparent', border: 'none', color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, outline: 'none', textAlign: 'end', fontFamily: 'inherit' }} /></div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 10 }}>{t(lang, 'create.add_more')}</div>
          <StaggerList delay={0.05} className="byalah-chip-row">
            {allAddons.map(a => { const Ico = a.icon; const on = addons.includes(a.key); return (<StaggerItem key={a.key} className={'byalah-chip' + (on ? ' active' : '')} onClick={() => toggleAddon(a.key)}><Ico />{on ? ' ' + a.label : ' + ' + a.label}</StaggerItem>); })}
          </StaggerList>
          <AnimatePresence>
            {allAddons.filter(a => addons.includes(a.key)).map(a => {
              const Ico = a.icon;
              if (a.toggleOnly) {
                return (
                  <motion.div key={a.key} initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: 10 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} style={{ background: '#FFFFFF', borderRadius: 16, padding: '14px 16px', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--sh-sm)' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ico /></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-900)' }}>{a.label}</div>
                      {a.hint && <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 2 }}>{a.hint}</div>}
                    </div>
                  </motion.div>
                );
              }
              return (
                <motion.div key={a.key} initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: 10 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} style={{ background: '#FFFFFF', borderRadius: 16, padding: '12px 14px', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--sh-sm)' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ico /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1 }}>{a.label}</div>
                    <input dir={dirAttr} value={addonValues[a.key] || ''} onChange={(e) => setAddonValues({ ...addonValues, [a.key]: e.target.value })} placeholder={a.placeholder} style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: 14, color: 'var(--ink-900)', fontFamily: 'inherit', padding: '4px 0 0', textAlign: textAlignDir }} />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 24 }}>
          <label className="byalah-label">{t(lang, 'create.notes_en')}</label>
          <textarea className="byalah-input" style={{ height: 90, padding: 14, fontFamily: 'inherit', lineHeight: 1.5, resize: 'none' }} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={lang === 'ar' ? 'أي ملاحظات إضافية…' : 'Any extra notes…'} />
        </motion.div>

        <motion.button whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.01 }} transition={springSnap} onClick={submit} disabled={loading} style={{ width: '100%', padding: '18px', borderRadius: 22, border: 'none', background: loading ? 'var(--ink-300)' : 'var(--coral-500)', color: '#FFFFFF', fontSize: 17, fontWeight: 700, cursor: loading ? 'wait' : 'pointer', boxShadow: 'var(--sh-pop)', fontFamily: 'inherit', letterSpacing: '0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          {loading ? (lang === 'ar' ? 'جارٍ الإنشاء…' : 'Creating…') : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {lang === 'ar' ? 'إنشاء الدعوة' : 'Create event'}
            </>
          )}
        </motion.button>

        <AnimatePresence>
          {activeBottomPanel === 'theme' && (
            <motion.div key="theme" className="byalah-glass" initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={springGentle} style={{ padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 14 }}>{t(lang, 'create.theme_label')}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {themes.map(th => (
                  <motion.div key={th.key} onClick={() => setTheme(th.key)} whileTap={{ scale: 0.9 }} whileHover={{ y: -3 }} style={{ cursor: 'pointer' }}>
                    <div style={{ width: '100%', aspectRatio: '1', borderRadius: 14, backgroundImage: THEME_BG[th.key], outline: theme === th.key ? '3px solid var(--ink-900)' : 'none', outlineOffset: theme === th.key ? '-3px' : '0', boxShadow: theme === th.key ? 'var(--sh-pop)' : 'var(--sh-sm)', transition: 'all 0.25s' }} />
                    <div style={{ fontSize: 11, fontWeight: 600, color: theme === th.key ? 'var(--ink-900)' : '#5A3A31', textAlign: 'center', marginTop: 6 }}>{th.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
          {activeBottomPanel === 'effects' && (
            <motion.div key="effects" className="byalah-glass" initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={springGentle} style={{ padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 14 }}>{t(lang, 'create.effect_label')}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {effects.map(e => (
                  <motion.div key={e.key} onClick={() => setEffect(e.key)} whileTap={{ scale: 0.88 }} whileHover={{ y: -3 }} style={{ cursor: 'pointer', background: effect === e.key ? 'var(--coral-50)' : '#FFFFFF', borderRadius: 14, padding: '12px 4px', textAlign: 'center', border: effect === e.key ? '1.5px solid var(--coral-500)' : '1.5px solid var(--ink-100)' }}>
                    <div style={{ height: 36, marginBottom: 4, position: 'relative', overflow: 'hidden', borderRadius: 8, background: 'linear-gradient(135deg, var(--peach-100), var(--coral-100))' }}>
                      <EffectPreview kind={e.key} small />
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-900)' }}>{e.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
          {activeBottomPanel === 'settings' && (
            <motion.div key="settings" className="byalah-glass" initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }} transition={springGentle} style={{ padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 14 }}>{t(lang, 'create.settings_label')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px', borderBottom: '1px solid var(--ink-100)' }}>
                  <div><div style={{ fontSize: 14, fontWeight: 600 }}>{t(lang, 'create.make_public')}</div><div style={{ fontSize: 12, color: '#8A6A5F' }}>{t(lang, 'create.make_public_sub')}</div></div>
                  <motion.div whileTap={{ scale: 0.9 }} onClick={() => setIsPublic(!isPublic)} style={{ width: 46, height: 26, borderRadius: 999, background: isPublic ? 'var(--coral-500)' : 'var(--ink-100)', padding: 3, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <motion.div animate={{ x: isPublic ? 20 : 0 }} transition={springSnap} style={{ width: 20, height: 20, borderRadius: 10, background: '#FFF' }} />
                  </motion.div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px' }}>
                  <div><div style={{ fontSize: 14, fontWeight: 600 }}>{t(lang, 'create.guest_approval')}</div><div style={{ fontSize: 12, color: '#8A6A5F' }}>{t(lang, 'create.guest_approval_sub')}</div></div>
                  <div style={{ fontSize: 12, color: '#8A6A5F' }}>{t(lang, 'create.coming_soon')}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div className="byalah-create-bar" initial={{ y: 140, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 26, delay: 0.3 }}>
        <LayoutGroup id="create-bar">
          {[{ k: 'theme', I: IconPalette, l: t(lang, 'create.bar.theme') }, { k: 'effects', I: IconSparkle, l: t(lang, 'create.bar.effects') }, { k: 'settings', I: IconGear, l: t(lang, 'create.bar.settings') }].map(b => {
            const B = b.I; const active = activeBottomPanel === b.k;
            return (
              <motion.button key={b.k} className={'byalah-create-bar-btn' + (active ? ' active' : '')} whileTap={{ scale: 0.92 }} onClick={() => setActiveBottomPanel(active ? null : b.k)} style={{ position: 'relative', background: 'transparent' }}>
                {active && <motion.div layoutId="create-bar-pill" style={{ position: 'absolute', inset: 0, borderRadius: 16, background: 'var(--coral-50)' }} transition={springGentle} />}
                <span style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}><B /> {b.l}</span>
              </motion.button>
            );
          })}
        </LayoutGroup>
      </motion.div>

      <AnimatePresence>
        {copyOpts && copyOpts.length > 0 && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCopyOpts(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.5)', backdropFilter: 'blur(8px)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 440, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '20px 20px 28px', maxHeight: '85dvh', overflowY: 'auto', zIndex: 201 }} dir="rtl">
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '0 auto 18px' }} />
              <h3 style={{ margin: '0 0 14px', fontSize: 18, fontWeight: 700, color: 'var(--ink-900)', textAlign: 'center', fontFamily: "'Tajawal', sans-serif" }}>{t(lang, 'create.choose_option')}</h3>
              {copyOpts.map((o, i) => (
                <motion.div key={i} whileTap={{ scale: 0.98 }} onClick={() => { setArabicBody(o.body || ''); setCopyOpts(null); }} style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 16, padding: 16, marginBottom: 10, cursor: 'pointer', boxShadow: 'var(--sh-sm)' }}>
                  {o.title && <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--coral-700)', marginBottom: 6 }}>{o.title}</div>}
                  <div style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--ink-900)', whiteSpace: 'pre-wrap', fontFamily: "'Tajawal', sans-serif" }}>{o.body || ''}</div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showImagePicker && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setShowImagePicker(false); setShowGenerate(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.55)', backdropFilter: 'blur(8px)', zIndex: 220 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 480, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, height: '88dvh', display: 'flex', flexDirection: 'column', zIndex: 221 }}>
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '12px auto 8px' }} />
              <div style={{ padding: '8px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }} dir={dirAttr}>{lang === 'ar' ? 'اختر غلاف' : 'Choose a cover'}</h3>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => setShowImagePicker(false)} style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</motion.button>
              </div>

              <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '14px 18px 8px', scrollbarWidth: 'none', flexShrink: 0 }}>
                {[{ key: 'all', label: { en: 'All', ar: 'الكل' } }, ...COVER_CATEGORIES].map(c => {
                  const active = imgCategory === c.key;
                  return (
                    <motion.button key={c.key} whileTap={{ scale: 0.94 }} onClick={() => setImgCategory(c.key)} style={{ flex: '0 0 auto', padding: '8px 14px', borderRadius: 999, border: active ? '1.5px solid var(--coral-500)' : '1px solid var(--ink-100)', background: active ? 'var(--coral-50)' : '#FFFFFF', color: active ? 'var(--coral-700)' : 'var(--ink-700)', fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>{c.label[lang] || c.label.en}</motion.button>
                  );
                })}
              </div>

              <div style={{ flex: 1, overflowY: 'auto', padding: '8px 18px 12px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {filteredCovers.map((c, ci) => {
                    const selected = coverUrl === c.url;
                    return (
                      <motion.div key={c.key + '-' + ci} whileTap={{ scale: 0.97 }} onClick={() => { setCoverUrl(c.url); setOriginalCoverUrl(c.url); setCoverKey(c.key); setManuallyEdited(false); setCoverAttId(null); setCoverB64(null); setShowImagePicker(false); }} style={{ position: 'relative', aspectRatio: '3/4', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: selected ? '3px solid var(--coral-500)' : '1px solid var(--ink-100)', boxShadow: 'var(--sh-sm)' }}>
                        <img src={c.url} alt={((COVER_CATEGORIES.find(cat => cat.key === c.key) || {}).label || {}).en || c.key} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '24px 10px 10px', background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 100%)', color: '#FFF', fontSize: 12, fontWeight: 700 }}>{(COVER_CATEGORIES.find(cat => cat.key === c.key) || {}).label && ((COVER_CATEGORIES.find(cat => cat.key === c.key) || {}).label[lang] || (COVER_CATEGORIES.find(cat => cat.key === c.key) || {}).label.en)}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div style={{ padding: '12px 18px 22px', display: 'flex', gap: 10, borderTop: '1px solid var(--ink-100)', background: 'var(--cream-50)', flexShrink: 0 }}>
                <motion.button whileTap={{ scale: 0.96 }} onClick={handleUploadInPicker} style={{ flex: 1, padding: '14px', borderRadius: 14, border: '1.5px solid var(--ink-300)', background: '#FFFFFF', color: 'var(--ink-900)', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{lang === 'ar' ? 'رفع صورة' : 'Upload image'}</motion.button>
                <motion.button whileTap={{ scale: 0.96 }} onClick={() => openGenerate(imgCategory !== 'all' ? imgCategory : null)} style={{ flex: 1, padding: '14px', borderRadius: 14, border: 'none', background: 'var(--coral-500)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)' }}>{lang === 'ar' ? 'ولّد بالذكاء' : 'Generate'}</motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGenText && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { if (!gtLoading) setShowGenText(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.65)', backdropFilter: 'blur(10px)', zIndex: 250 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 480, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: '92dvh', overflowY: 'auto', zIndex: 251, padding: '12px 18px 24px' }}>
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '0 auto 14px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }} dir={dirAttr}>{lang === 'ar' ? 'ولّد نص الدعوة' : 'Generate invitation text'}</h3>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => { if (!gtLoading) setShowGenText(false); }} style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</motion.button>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-500)', marginBottom: 14 }} dir={dirAttr}>{lang === 'ar' ? 'سنستخدم تفاصيل الدعوة التالية. عدّلها هنا أو في النموذج وستُحفظ في الاثنين.' : 'We will use the details below. Edit here or in the main form — both are linked.'}</div>

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'العنوان' : 'Title'}</label>
              <input className="byalah-input" dir={dirAttr} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={lang === 'ar' ? 'عيد ميلاد ريم' : "Hamad's Birthday"} style={{ marginBottom: 10, textAlign: textAlignDir }} />

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'التاريخ والوقت' : 'Date & time'}</label>
              <input type="datetime-local" className="byalah-input" value={startDt} onChange={(e) => setStartDt(e.target.value)} style={{ marginBottom: 10, width: '100%', minHeight: 48, padding: '12px 14px', textAlign: 'left', fontSize: 15, color: 'var(--ink-900)', appearance: 'none', WebkitAppearance: 'none', background: '#FFFFFF', boxSizing: 'border-box' }} />

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'المكان' : 'Location'}</label>
              <input className="byalah-input" dir={dirAttr} value={location} onChange={(e) => setLocation(e.target.value)} placeholder={lang === 'ar' ? 'في منزلنا' : 'At our home'} style={{ marginBottom: 10, textAlign: textAlignDir }} />

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'الأسلوب' : 'Tone'}</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {[
                  { k: 'elegant', en: 'Elegant', ar: 'أنيق' },
                  { k: 'warm',    en: 'Warm',    ar: 'دافئ' },
                  { k: 'poetic',  en: 'Poetic',  ar: 'شاعري' },
                  { k: 'minimal', en: 'Minimal', ar: 'مبسّط' },
                  { k: 'formal',  en: 'Formal',  ar: 'رسمي' },
                ].map(tn => {
                  const active = gtTone === tn.k;
                  return (
                    <motion.button key={tn.k} type="button" whileTap={{ scale: 0.94 }} onClick={() => setGtTone(tn.k)} style={{ padding: '8px 14px', borderRadius: 999, border: active ? '1.5px solid var(--coral-500)' : '1px solid var(--ink-100)', background: active ? 'var(--coral-50)' : '#FFFFFF', color: active ? 'var(--coral-700)' : 'var(--ink-700)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                      {tn[lang === 'ar' ? 'ar' : 'en']}
                    </motion.button>
                  );
                })}
              </div>

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'صف الدعوة بكلماتك (اختياري)' : 'Describe your invitation (optional)'}</label>
              <textarea className="byalah-input" dir={dirAttr} value={arabicBody} onChange={(e) => setArabicBody(e.target.value)} rows={4} style={{ height: 'auto', minHeight: 96, padding: 12, lineHeight: 1.55, fontFamily: 'inherit', textAlign: textAlignDir }} placeholder={lang === 'ar' ? 'مثال: عيد ميلاد ابنتي ريم الخامس، لمّة عائلية حميمية في منزلنا، الأجواء وردية مرحة، نتمنى الحضور بدون هدايا.' : "e.g., My daughter Reem's 5th birthday, an intimate family gathering at our home, soft pink vibes, please come with smiles, no gifts needed."} />
              <div style={{ fontSize: 11, color: 'var(--ink-500)', marginTop: 4, marginBottom: 6 }} dir={dirAttr}>{lang === 'ar' ? 'سيكتب الذكاء الاصطناعي نص الدعوة المناسب بناءً على وصفك.' : "Tell the AI the vibe and details — it will write the invitation copy that fits your photo."}</div>

              {gtError && <div className="byalah-error" style={{ marginTop: 12 }}>{gtError}</div>}

              <motion.button whileTap={{ scale: 0.96 }} onClick={runGenText} disabled={gtLoading || !title.trim()} style={{ marginTop: 16, width: '100%', padding: '14px', borderRadius: 14, border: 'none', background: 'var(--coral-500)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: gtLoading ? 'wait' : 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)', opacity: (gtLoading || !title.trim()) ? 0.65 : 1 }}>
                {gtLoading ? (lang === 'ar' ? 'جارٍ التوليد…' : 'Composing…') : (lang === 'ar' ? '✨ ولّد على الصورة' : '✨ Compose on cover')}
              </motion.button>
              {aiRemaining !== null && <div style={{ fontSize: 11, color: 'var(--ink-500)', marginTop: 10, textAlign: 'center' }}>{t(lang, 'create.ai_remaining', { n: aiRemaining })}</div>}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGenerate && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { if (aiLoading !== 'image') setShowGenerate(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.65)', backdropFilter: 'blur(10px)', zIndex: 240 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 480, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: '92dvh', overflowY: 'auto', zIndex: 241, padding: '12px 18px 22px' }}>
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '0 auto 14px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }} dir={dirAttr}>{lang === 'ar' ? 'ولّد غلاف بالذكاء' : 'Generate cover with AI'}</h3>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => { if (aiLoading !== 'image') setShowGenerate(false); }} style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</motion.button>
              </div>

              <label className="byalah-label" dir={dirAttr}>{lang === 'ar' ? 'الوصف' : 'Prompt'}</label>
              <textarea className="byalah-input" value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} rows={5} style={{ height: 'auto', minHeight: 130, padding: 14, lineHeight: 1.55, fontFamily: 'inherit', fontSize: 14 }} placeholder={lang === 'ar' ? 'صف ما تريد رؤيته في الغلاف…' : 'Describe what you want on the cover…'} />

              {aiResult && (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: 14, borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--sh-md)' }}>
                  <img src={aiResult.url} alt="" style={{ width: '100%', display: 'block' }} />
                </motion.div>
              )}

              {aiLoading === 'image' && (
                <div style={{ marginTop: 14, padding: '24px', textAlign: 'center', color: 'var(--ink-500)', fontSize: 13 }}> {lang === 'ar' ? 'جارٍ التوليد… (قد يستغرق دقيقة)' : 'Generating… (this can take ~1 min)'}</div>
              )}

              <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                {aiResult ? (
                  <>
                    <motion.button whileTap={{ scale: 0.96 }} onClick={runGenerate} disabled={aiLoading === 'image'} style={{ flex: 1, padding: '14px', borderRadius: 14, border: '1.5px solid var(--ink-300)', background: '#FFFFFF', color: 'var(--ink-900)', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>{lang === 'ar' ? 'ولّد مرة ثانية' : 'Regenerate'}</motion.button>
                    <motion.button whileTap={{ scale: 0.96 }} onClick={acceptAiResult} style={{ flex: 1, padding: '14px', borderRadius: 14, border: 'none', background: 'var(--coral-500)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)' }}>{lang === 'ar' ? 'استخدم' : 'Use this'}</motion.button>
                  </>
                ) : (
                  <motion.button whileTap={{ scale: 0.96 }} onClick={runGenerate} disabled={aiLoading === 'image' || !aiPrompt.trim()} style={{ flex: 1, padding: '14px', borderRadius: 14, border: 'none', background: 'var(--coral-500)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: aiLoading === 'image' ? 'wait' : 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)', opacity: (aiLoading === 'image' || !aiPrompt.trim()) ? 0.6 : 1 }}>{aiLoading === 'image' ? '...' : ('' + (lang === 'ar' ? 'ولّد' : 'Generate'))}</motion.button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BottomSheet open={showFontPicker} onClose={() => setShowFontPicker(false)} title={lang === 'ar' ? 'اختر خط العنوان' : 'Choose title font'}>
        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '62vh', overflowY: 'auto', padding: '4px 4px 12px' }}>
          {visibleFonts.map(f => {
            const active = titleFont === f.key;
            return (
              <motion.button
                key={f.key}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => { setTitleFont(f.key); setShowFontPicker(false); }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: active ? 'var(--coral-100)' : 'transparent', border: 'none', borderRadius: 14, cursor: 'pointer', textAlign: f.script === 'ar' ? 'right' : 'left', fontSize: 24, fontFamily: f.family, color: active ? 'var(--coral-700)' : 'var(--ink-900)', fontWeight: active ? 700 : 500, marginBottom: 2 }}
                dir={f.script === 'ar' ? 'rtl' : 'ltr'}
              >
                <span style={{ fontFamily: f.family, lineHeight: 1.3 }}>{f.label}</span>
                {active && <span style={{ color: 'var(--coral-500)', fontSize: 20, fontFamily: 'inherit' }}>✓</span>}
              </motion.button>
            );
          })}
        </div>
      </BottomSheet>
    </motion.div>
  );
}
// v4.17 1777238727
