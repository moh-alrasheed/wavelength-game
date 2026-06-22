function Component({ globalState, setGlobalState }) {
  const [lang, setLang] = useLang(globalState, setGlobalState);
  React.useEffect(() => { if (globalState.user) { window.location.hash = '#/home'; } }, [globalState.user]);
  return (
    <motion.div className="byalah-shell" style={{ position: 'relative', overflow: 'hidden', height: '100dvh', minHeight: '100dvh' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <BreathingVignette intensity={0.3} speed={9} innerColor="rgba(245,184,74,0.18)" />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <MotionConfetti count={42} />
      </div>

      <div style={{ position: 'relative', zIndex: 3, height: '100dvh', display: 'flex', flexDirection: 'column', paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.45 }} style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
          <LangToggle lang={lang} onChange={setLang} />
        </motion.div>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', gap: 14 }}>
          <motion.div initial={{ opacity: 0, y: 24, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.15, duration: 0.7, ease: easeOutExpo }} style={{ flexShrink: 0, filter: 'drop-shadow(0 12px 32px rgba(242,93,61,0.18)) drop-shadow(0 4px 14px rgba(123,63,107,0.12))' }}>
            <BayalahLogo size={280} url={globalState.logoSvgUrl} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.5 }} style={{ marginTop: 4, color: 'var(--ink-700)', fontSize: 16, fontWeight: 500, letterSpacing: 0.4, flexShrink: 0, fontFamily: 'var(--f-display)', fontStyle: 'italic' }}>
            {t(lang, 'splash.tagline')}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }} style={{ marginTop: 4, display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: 'var(--coral-700)', fontFamily: "'Tajawal', sans-serif", flexShrink: 0, fontWeight: 600 }} dir="rtl">
            <motion.span animate={{ scale: [1, 1.25, 1], rotate: [0, 180, 360] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} style={{ display: 'inline-flex', color: 'var(--accent-sun)' }}><IconSparkle /></motion.span>
            اجمع أحبابك
            <motion.span animate={{ scale: [1, 1.25, 1], rotate: [0, -180, -360] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }} style={{ display: 'inline-flex', color: 'var(--coral-500)' }}><IconSparkle /></motion.span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 1.0 }} style={{ padding: '12px 24px calc(env(safe-area-inset-bottom, 0px) + 18px)', flexShrink: 0 }}>
          <Button onClick={() => nav('/signup')}><IconSparkle /> {t(lang, 'splash.cta')} <IconSparkle /></Button>
          <div style={{ textAlign: 'center', marginTop: 14, fontSize: 14, color: 'var(--ink-700)' }}>
            {t(lang, 'auth.have_account')} <a className="byalah-link" onClick={() => nav('/signin')}>{t(lang, 'auth.sign_in')}</a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
