function Component({ globalState, setGlobalState, api }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [ctx, setCtx] = React.useState({});
  const [code, setCode] = React.useState(['', '', '', '']);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [resent, setResent] = React.useState(false);
  const inputRefs = [React.useRef(null), React.useRef(null), React.useRef(null), React.useRef(null)];

  React.useEffect(() => {
    try {
      const stored = sessionStorage.getItem('byalah-otp-ctx');
      if (!stored) { window.location.hash = '#/signin'; return; }
      const parsed = JSON.parse(stored);
      if (!parsed.phone) { window.location.hash = '#/signin'; return; }
      setCtx(parsed);
    } catch (e) { window.location.hash = '#/signin'; }
    setTimeout(() => { if (inputRefs[0].current) inputRefs[0].current.focus(); }, 400);
  }, []);

  const verify = async (fullCode) => {
    setLoading(true); setError(null);
    try {
      const res = await api.post('auth/phone-verify', { phone: ctx.phone, name: ctx.name || '', mode: ctx.mode || 'signin', code: fullCode });
      if (res && res.ok) {
        sessionStorage.removeItem('byalah-otp-ctx');
        setGlobalState({ ...globalState, user: res.user });
        window.location.hash = '#/home';
      } else {
        setError((res && res.error) || 'Verification failed');
        setCode(['', '', '', '']);
        setTimeout(() => { if (inputRefs[0].current) inputRefs[0].current.focus(); }, 100);
      }
    } catch (err) { setError((err && err.message) || 'Network error'); }
    setLoading(false);
  };

  const handleDigit = (i, v) => {
    const normalized = toEnglishDigits(v);
    const digit = normalized.replace(/[^0-9]/g, '').slice(-1);
    const newCode = [...code];
    newCode[i] = digit;
    setCode(newCode);
    if (digit && i < 3) {
      setTimeout(() => { if (inputRefs[i + 1].current) inputRefs[i + 1].current.focus(); }, 10);
    }
    if (i === 3 && digit) {
      const full = newCode.join('');
      if (full.length === 4) verify(full);
    }
  };

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) {
      if (inputRefs[i - 1].current) inputRefs[i - 1].current.focus();
    }
  };

  const resend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 2500);
  };

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative', overflow: 'hidden' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <motion.img src="/web/image/x_byalah_event/1/x_cover_image" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: 360, objectFit: 'cover', zIndex: 0 }} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 0.35, scale: 1 }} transition={{ duration: 1.2, ease: easeOutExpo }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360, background: 'linear-gradient(180deg, rgba(255,251,247,0.40) 0%, rgba(255,251,247,0.95) 100%)', zIndex: 1 }} />
      <AnimatedWaves opacity={0.85} heightPct={65} speed={1} />
      <Particles count={12} />
      <div style={{ position: 'relative', zIndex: 3, padding: 24, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <motion.button type="button" className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, alignSelf: 'flex-start' }} onClick={() => history.back()} whileTap={{ scale: 0.9 }} whileHover={{ x: -3 }} transition={springSnap}><IconChevronLeft /></motion.button>
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 }} style={{ marginTop: 26, marginBottom: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <BayalahLogo size={180} url={globalState.logoSvgUrl} />
          <h1 className="byalah-display-bold byalah-grad-text" style={{ fontSize: 34, margin: '18px 0 6px', textAlign: 'center' }}>{t(lang, 'auth.enter_code')}</h1>
          <p style={{ color: '#5A3A31', fontSize: 14, margin: '0 0 6px', textAlign: 'center' }}>{t(lang, 'auth.sent_to')} <span style={{ color: 'var(--coral-600)', fontWeight: 700 }}>{ctx.phone || ''}</span></p>
          <p style={{ color: '#8A6A5F', fontSize: 12, margin: 0, textAlign: 'center' }}>{t(lang, 'auth.test_mode')}</p>
        </motion.div>
        <AnimatePresence>
          {error && <motion.div key="err" initial={{ opacity: 0, y: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="byalah-error">{error}</motion.div>}
        </AnimatePresence>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...springGentle }} style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 26 }} dir="ltr">
          {[0, 1, 2, 3].map(i => (
            <motion.input
              key={i}
              ref={inputRefs[i]}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={code[i]}
              onChange={(e) => handleDigit(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              className={'byalah-otp-input' + (code[i] ? ' filled' : '')}
              disabled={loading}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.06, ...springBouncy }}
              whileFocus={{ scale: 1.05 }}
            />
          ))}
        </motion.div>
        {loading && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', color: 'var(--coral-600)', fontSize: 13, fontWeight: 600, marginBottom: 14 }}>{t(lang, 'auth.verifying')}</motion.div>}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} style={{ textAlign: 'center', fontSize: 14, color: '#5A3A31' }}>
          {t(lang, 'auth.didnt_get')} <a className="byalah-link" onClick={resend}>{resent ? t(lang, 'auth.sent') : t(lang, 'auth.resend')}</a>
        </motion.div>
      </div>
    </motion.div>
  );
}
