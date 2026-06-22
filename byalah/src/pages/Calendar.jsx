function Component({ data, globalState, setGlobalState }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [view, setView] = React.useState('list');
  React.useEffect(() => { if (!globalState.user) { window.location.hash = '#/signin'; } }, [globalState.user]);
  if (!globalState.user) return null;
  const events = (data && data.events) || [];
  const groups = {};
  events.forEach(ev => { const k = (ev.start || 'TBD').slice(0, 10); if (!groups[k]) groups[k] = []; groups[k].push(ev); });
  const sortedKeys = Object.keys(groups).sort();
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = today.toLocaleString('en-US', { month: 'long' });
  const eventDaysSet = new Set(events.filter(e => e.start && e.start.startsWith(year + '-' + String(month + 1).padStart(2, '0'))).map(e => parseInt(e.start.slice(8, 10), 10)));
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const fmtTime = (s) => {
    if (!s) return '';
    const d = new Date(s.replace(' ', 'T'));
    if (isNaN(d.getTime())) return '';
    return d.getHours() + ':' + d.getMinutes().toString().padStart(2, '0');
  };
  const fmtDay = (k) => {
    if (!k || k === 'TBD') return 'Date TBD';
    const d = new Date(k);
    if (isNaN(d.getTime())) return k;
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };
  return (
    <div className="byalah-shell" style={{ position: 'relative' }}>
      <Particles count={10} />
      <div style={{ position: 'relative', zIndex: 2, padding: '24px 20px 220px' }}>
        <div className="byalah-fade-down" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <h1 className="byalah-display-bold byalah-grad-text" style={{ fontSize: 36, margin: 0 }}>{monthName}</h1>
          <div style={{ display: 'flex', gap: 4, background: 'var(--cream-200)', borderRadius: 999, padding: 4 }}>
            <LayoutGroup id="cal-view">
              <motion.button onClick={() => setView('grid')} whileTap={{ scale: 0.9 }} style={{ position: 'relative', width: 42, height: 32, border: 'none', borderRadius: 999, background: 'transparent', color: view === 'grid' ? 'var(--ink-900)' : 'var(--ink-700)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {view === 'grid' && <motion.div layoutId="cal-view-pill" style={{ position: 'absolute', inset: 0, borderRadius: 999, background: '#FFFFFF', boxShadow: 'var(--sh-sm)' }} transition={springGentle} />}
                <span style={{ position: 'relative', zIndex: 1, display: 'flex' }}><IconGrid /></span>
              </motion.button>
              <motion.button onClick={() => setView('list')} whileTap={{ scale: 0.9 }} style={{ position: 'relative', width: 42, height: 32, border: 'none', borderRadius: 999, background: 'transparent', color: view === 'list' ? 'var(--ink-900)' : 'var(--ink-700)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {view === 'list' && <motion.div layoutId="cal-view-pill" style={{ position: 'absolute', inset: 0, borderRadius: 999, background: '#FFFFFF', boxShadow: 'var(--sh-sm)' }} transition={springGentle} />}
                <span style={{ position: 'relative', zIndex: 1, display: 'flex' }}><IconList /></span>
              </motion.button>
            </LayoutGroup>
          </div>
        </div>
        {view === 'grid' && (
          <div className="byalah-fade-in" style={{ marginBottom: 22 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', fontSize: 12, fontWeight: 600, color: '#8A6A5F', textAlign: 'center', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1.4 }}>
              {['S','M','T','W','T','F','S'].map((d, i) => <div key={i}>{d}</div>)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
              {cells.map((d, i) => {
                const isToday = d === today.getDate();
                const hasEvent = d && eventDaysSet.has(d);
                return (
                  <div key={i} style={{ aspectRatio: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 15, color: isToday ? '#FFF' : d ? 'var(--ink-900)' : 'transparent', fontWeight: isToday ? 700 : 500, background: isToday ? 'var(--coral-500)' : 'transparent', borderRadius: '50%', boxShadow: isToday ? 'var(--sh-pop)' : 'none' }}>
                    {d || ''}
                    {hasEvent && !isToday && <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--coral-500)', marginTop: 2 }} />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {events.length === 0 && (
          <div className="byalah-glass byalah-fade-in" style={{ textAlign: 'center', padding: 30, marginTop: 20 }}>
            <div style={{ fontSize: 42, marginBottom: 8 }}>🎉</div>
            <div className="byalah-grad-text-static" style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--f-display)', marginBottom: 4, letterSpacing: '-0.01em' }}>{lang === 'ar' ? 'جدولك مفتوح' : 'Your calendar is open'}</div>
            <p style={{ color: '#5A3A31', fontSize: 14, margin: '0 0 18px' }}>Let's make some memories.</p>
            <Button onClick={() => nav('/create')}><IconSparkle /> Throw a byalah</Button>
          </div>
        )}
        {sortedKeys.map((k, gi) => (
          <div key={k} className={'byalah-fade-in byalah-s-' + Math.min(gi + 1, 6)} style={{ marginBottom: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--coral-700)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1.4, display: 'flex', alignItems: 'center', gap: 6 }}><IconSparkle className="byalah-sparkle" /> {fmtDay(k)}</div>
            {groups[k].map((ev, idx) => (
              <div key={ev.id} className={'byalah-row-card byalah-fade-in byalah-s-' + Math.min(idx + 1, 6)} onClick={() => nav('/event/' + ev.id)}>
                <div className="byalah-row-cover">
                  <CoverImage eventId={ev.id} theme={ev.theme} height={68} radius={14} />
                </div>
                <div className="byalah-row-body">
                  <div className="byalah-row-title">{ev.name}</div>
                  <div className="byalah-row-meta"><IconClock /> {fmtTime(ev.start)} · {ev.city_emoji} {ev.city || ev.location}</div>
                  {ev.is_mine && <div style={{ fontSize: 11, color: 'var(--coral-700)', fontWeight: 700, marginTop: 4 }}>🎉 {lang === 'ar' ? 'تستضيف' : 'Hosting'}</div>}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <TabBar active="calendar" />
    </div>
  );
}
