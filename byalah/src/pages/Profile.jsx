function Component({ globalState, setGlobalState, api }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [events, setEvents] = React.useState(null);
  const [loadingEvents, setLoadingEvents] = React.useState(true);
  React.useEffect(() => {
    if (!globalState.user) {
      api.get('me').then(res => {
        if (res && res.ok && res.user) { setGlobalState({ ...globalState, user: res.user }); }
        else { window.location.hash = '#/signin'; }
      }).catch(() => { window.location.hash = '#/signin'; });
    }
  }, []);
  React.useEffect(() => {
    if (!globalState.user) return;
    setLoadingEvents(true);
    api.get('my-events').then(res => {
      if (res && res.ok) setEvents(res.events || []);
      else setEvents([]);
    }).catch(() => setEvents([])).then(() => setLoadingEvents(false));
  }, [globalState.user && globalState.user.id]);

  const handleLogout = async () => {
    try { await api.post('auth/logout', {}); } catch (e) {}
    setGlobalState({ ...globalState, user: null });
    window.location.hash = '#/';
  };
  const user = globalState.user;
  if (!user) return <div className="byalah-shell" style={{ padding: 40, textAlign: 'center', color: '#5A3A31' }}>{t(lang, 'common.loading')}</div>;
  const initials = (user.name || '??').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  const myPid = user.partner_id;
  const myHosted = (events || []).filter(e => e.is_host);
  const myInvites = (events || []).filter(e => !e.is_host);
  const fmtDate = (s) => { if (!s) return ''; const d = new Date(s.replace(' ', 'T')); if (isNaN(d.getTime())) return ''; try { return d.toLocaleString(lang === 'ar' ? 'ar' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } };

  const renderCard = (e) => (
    <motion.div key={e.id} whileTap={{ scale: 0.98 }} onClick={() => { window.location.hash = '#/event/' + e.id; }} style={{ background: '#FFFFFF', borderRadius: 18, overflow: 'hidden', boxShadow: 'var(--sh-md)', cursor: 'pointer', display: 'flex', alignItems: 'stretch', gap: 0, marginBottom: 12 }}>
      <div style={{ width: 96, height: 110, background: 'var(--peach-100)', flexShrink: 0, position: 'relative' }}>
        {(e.cover_url || e.cover_clean_url) && <img src={e.cover_url || e.cover_clean_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" onError={(ev) => { ev.target.style.display = 'none'; }} />}
      </div>
      <div style={{ flex: 1, padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--coral-700)', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 4 }}>
          {e.is_host ? (lang === 'ar' ? 'تستضيف' : 'Hosting') : (e.my_rsvp === 'going' ? (lang === 'ar' ? 'ستحضر' : 'Going') : e.my_rsvp === 'maybe' ? (lang === 'ar' ? 'ربما' : 'Maybe') : (lang === 'ar' ? 'مدعو' : 'Invited'))}
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--f-display)' }}>{e.name}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{[fmtDate(e.start), e.location].filter(Boolean).join(' · ')}</div>
      </div>
    </motion.div>
  );

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <Particles count={14} />
      <div style={{ position: 'relative', zIndex: 2, padding: '22px 20px 220px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springGentle, delay: 0.1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 24 }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} style={{ width: 110, height: 110, borderRadius: '50%', background: 'conic-gradient(from 0deg,#F25D3D,#F5B84A,#E89BA8,#7B3F6B,#F25D3D)', padding: 3, marginBottom: 16, boxShadow: 'var(--sh-pop)' }}>
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 800, color: 'var(--ink-900)', fontFamily: 'var(--f-display)', letterSpacing: '-0.02em' }}>{initials}</motion.div>
          </motion.div>
          <motion.h1 className="byalah-display-bold byalah-grad-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ fontSize: 26, margin: 0 }}>{user.name}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ color: '#8A6A5F', fontSize: 13, margin: '4px 0 0' }}>{user.email}</motion.p>
        </motion.div>

        {loadingEvents ? (
          <div style={{ marginTop: 30, textAlign: 'center', color: 'var(--ink-500)', fontSize: 13 }}>{t(lang, 'common.loading')}</div>
        ) : (myHosted.length === 0 && myInvites.length === 0) ? (
          <motion.div className="byalah-glass" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...springGentle }} style={{ marginTop: 28, padding: 24, textAlign: 'center' }}>
            <motion.div animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.12, 1] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }} style={{ fontSize: 32, marginBottom: 10 }}>🎉</motion.div>
            <div className="byalah-grad-text-static" style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--f-display)' }}>{t(lang, 'profile.party_started')}</div>
            <div style={{ fontSize: 12, color: '#5A3A31', marginTop: 6, lineHeight: 1.5 }}>{t(lang, 'profile.party_sub')}</div>
          </motion.div>
        ) : (
          <>
            {myHosted.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 12 }}>{lang === 'ar' ? 'دعواتي' : 'My events'}</div>
                {myHosted.map(renderCard)}
              </div>
            )}
            {myInvites.length > 0 && (
              <div style={{ marginTop: 22 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#5A3A31', textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 12 }}>{lang === 'ar' ? 'مدعو إليها' : "I'm invited to"}</div>
                {myInvites.map(renderCard)}
              </div>
            )}
          </>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...springGentle }} style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Button variant="secondary" onClick={() => nav('/settings')}><IconGear /> {t(lang, 'settings.title')}</Button>
          <Button variant="danger" onClick={handleLogout}>{t(lang, 'settings.signout')}</Button>
        </motion.div>
      </div>
      <TabBar active="profile" />
    </motion.div>
  );
}
