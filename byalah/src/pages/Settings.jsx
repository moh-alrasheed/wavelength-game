function Component({ globalState, setGlobalState, api }) {
  const [lang, setLang] = useLang(globalState, setGlobalState);
  React.useEffect(() => { if (!globalState.user) window.location.hash = '#/signin'; }, [globalState.user]);
  const logout = async () => {
    try { await api.post('auth/logout', {}); } catch (e) {}
    setGlobalState({ ...globalState, user: null });
    window.location.hash = '#/';
  };
  if (!globalState.user) return null;

  const rows = [
    { icon: '⚙', label: t(lang, 'settings.account'), sub: globalState.user.email },
    { icon: '🔔', label: t(lang, 'settings.notifications'), sub: t(lang, 'settings.notifications_sub') },
    { icon: '🗓', label: t(lang, 'settings.calendar_sync'), sub: t(lang, 'settings.calendar_sync_sub') },
    { icon: '◎', label: t(lang, 'settings.accessibility'), sub: t(lang, 'settings.accessibility_sub') },
    { icon: '☕', label: t(lang, 'settings.app_icon'), sub: t(lang, 'settings.app_icon_sub') },
  ];
  const helpRows = [
    { icon: '?', label: t(lang, 'settings.help') },
    { icon: '✉', label: t(lang, 'settings.feedback') },
    { icon: 'i', label: t(lang, 'settings.about') },
  ];

  return (
    <div className="byalah-shell">
      <div style={{ padding: '22px 20px 120px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <button className="byalah-btn byalah-btn-ghost" style={{ width: 40, height: 40, borderRadius: 20, padding: 0, fontSize: 22, flex: 'none' }} onClick={() => history.back()}>‹</button>
          <h1 className="byalah-display-bold" style={{ fontSize: 28, fontWeight: 700, margin: 0, color: 'var(--ink-900)', letterSpacing: '-0.02em' }}>{t(lang, 'settings.title')}</h1>
        </div>

        {/* Language row */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 'var(--r-lg)', padding: 16, marginBottom: 16, boxShadow: 'var(--sh-sm)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🌐</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{t(lang, 'settings.language')}</div>
            <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{t(lang, 'settings.language_sub')}</div>
          </div>
          <LangToggle lang={lang} onChange={setLang} />
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 'var(--r-lg)', overflow: 'hidden', marginBottom: 16, boxShadow: 'var(--sh-sm)' }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderBottom: i < rows.length - 1 ? '1px solid var(--ink-100)' : 'none', cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{r.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{r.label}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-500)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.sub}</div>
              </div>
              <div style={{ color: 'var(--ink-300)', fontSize: 18 }}>{lang === 'ar' ? '‹' : '›'}</div>
            </div>
          ))}
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 'var(--r-lg)', overflow: 'hidden', marginBottom: 16, boxShadow: 'var(--sh-sm)' }}>
          {helpRows.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderBottom: i < helpRows.length - 1 ? '1px solid var(--ink-100)' : 'none', cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{r.icon}</div>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{r.label}</div>
              <div style={{ color: 'var(--ink-300)', fontSize: 18 }}>{lang === 'ar' ? '‹' : '›'}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(212,63,63,0.05)', border: '1px solid rgba(212,63,63,0.25)', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
          <div onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, cursor: 'pointer' }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(212,63,63,0.12)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>↪</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--danger)' }}>{t(lang, 'settings.signout')}</div>
          </div>
        </div>

        <p style={{ fontSize: 12, color: 'var(--ink-300)', textAlign: 'center', marginTop: 32 }}>{t(lang, 'settings.tagline')}</p>
      </div>
      <TabBar active="profile" />
    </div>
  );
}
