function Component({ globalState, setGlobalState }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [dial, setDial] = React.useState('+966');
  const [phone, setPhone] = React.useState('');
  const [error, setError] = React.useState(null);
  const [showDial, setShowDial] = React.useState(false);

  React.useEffect(() => { if (globalState.user) { window.location.hash = '#/home'; } }, [globalState.user]);

  const dialCodes = [
    { code: '+966', flag: 'SA', name: 'Saudi Arabia' },
    { code: '+971', flag: 'AE', name: 'UAE' },
    { code: '+965', flag: 'KW', name: 'Kuwait' },
    { code: '+974', flag: 'QA', name: 'Qatar' },
    { code: '+973', flag: 'BH', name: 'Bahrain' },
    { code: '+968', flag: 'OM', name: 'Oman' },
    { code: '+20', flag: 'EG', name: 'Egypt' },
    { code: '+1', flag: 'US', name: 'USA' },
    { code: '+44', flag: 'UK', name: 'UK' },
  ];

  const submit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError(null);
    const normalizedPhone = toEnglishDigits(phone);
    if (!normalizedPhone.trim() || normalizedPhone.replace(/\D/g, '').length < 6) { setError('Enter a valid phone number.'); return; }
    const fullPhone = dial + ' ' + normalizedPhone.trim();
    sessionStorage.setItem('byalah-otp-ctx', JSON.stringify({ phone: fullPhone, mode: 'signin' }));
    window.location.hash = '#/otp';
  };

  const currentDial = dialCodes.find(d => d.code === dial) || dialCodes[0];

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative', overflow: 'hidden' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      <motion.img src="/web/image/x_byalah_event/1/x_cover_image" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: 460, objectFit: 'cover', zIndex: 0, WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 55%, rgba(0,0,0,0.6) 80%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 0%, #000 55%, rgba(0,0,0,0.6) 80%, transparent 100%)' }} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 0.4, scale: 1 }} transition={{ duration: 1.2, ease: easeOutExpo }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 460, background: 'linear-gradient(180deg, rgba(255,251,247,0.30) 0%, rgba(255,251,247,0.85) 70%, rgba(255,251,247,1) 100%)', zIndex: 1, pointerEvents: 'none' }} />
      <AnimatedWaves opacity={0.85} heightPct={65} speed={1} />
      <Particles count={12} />
      <form onSubmit={submit} style={{ position: 'relative', zIndex: 3, padding: 24, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <motion.button type="button" className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, alignSelf: 'flex-start' }} onClick={() => history.back()} whileTap={{ scale: 0.9 }} whileHover={{ x: -3 }} transition={springSnap}><IconChevronLeft /></motion.button>
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 }} style={{ marginTop: 30, marginBottom: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <BayalahLogo size={200} url={globalState.logoSvgUrl} />
          <h1 className="byalah-display-bold byalah-grad-text" style={{ fontSize: 38, margin: '20px 0 6px' }}>{t(lang, 'auth.welcome_back')}</h1>
          <p style={{ color: '#5A3A31', fontSize: 14, margin: 0 }}>{t(lang, 'auth.tag_signin')}</p>
        </motion.div>
        <AnimatePresence>
          {error && <motion.div key="err" initial={{ opacity: 0, y: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="byalah-error">{error}</motion.div>}
        </AnimatePresence>
        <StaggerList delay={0.3}>
          <StaggerItem tap={false}>
            <div style={{ marginBottom: 16 }}>
              <label className="byalah-label">{t(lang, 'auth.phone')}</label>
              <div style={{ display: 'flex', gap: 10 }} dir="ltr">
                <motion.button type="button" whileTap={{ scale: 0.94 }} onClick={() => setShowDial(true)} style={{ height: 52, padding: '0 14px', borderRadius: 18, background: '#FFFFFF', border: '1.5px solid var(--ink-100)', color: 'var(--ink-900)', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-sm)' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: 'var(--coral-100)', color: 'var(--coral-700)', padding: '3px 6px', borderRadius: 5 }}>{currentDial.flag}</span>
                  {dial}
                  <span style={{ color: '#8A6A5F', fontSize: 10 }}>▾</span>
                </motion.button>
                <motion.input className="byalah-input" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(toEnglishDigits(e.target.value))} placeholder="50 123 4567" autoComplete="tel" autoFocus whileFocus={{ scale: 1.01 }} transition={springSnap} style={{ flex: 1 }} onFocus={(e) => { const el = e.currentTarget; setTimeout(() => { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (err) {} }, 320); }} />
              </div>
            </div>
          </StaggerItem>
          <StaggerItem tap={false}>
            <div style={{ marginTop: 14 }}>
              <Button type="submit" onClick={submit}>{t(lang, 'common.send_code')}</Button>
            </div>
          </StaggerItem>
        </StaggerList>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: '#5A3A31' }}>
          {t(lang, 'auth.new_here')} <a className="byalah-link" onClick={() => nav('/signup')}>{t(lang, 'auth.create_account')}</a>
        </motion.div>
      </form>
      <BottomSheet open={showDial} onClose={() => setShowDial(false)} title={t(lang, 'auth.country')}>
        <StaggerList delay={0.03}>
          {dialCodes.map(d => (
            <StaggerItem key={d.code} className={'byalah-sheet-row' + (dial === d.code ? ' active' : '')} onClick={() => { setDial(d.code); setShowDial(false); }}>
              <div className="byalah-sheet-row-emoji" style={{ fontSize: 13, fontWeight: 700, color: 'var(--coral-600)' }}>{d.flag}</div>
              <div style={{ flex: 1 }}>
                <div>{d.name}</div>
                <div className="byalah-sheet-row-ar">{d.code}</div>
              </div>
              {dial === d.code && <div style={{ color: 'var(--coral-500)', fontSize: 18 }}>✓</div>}
            </StaggerItem>
          ))}
        </StaggerList>
      </BottomSheet>
    </motion.div>
  );
}
