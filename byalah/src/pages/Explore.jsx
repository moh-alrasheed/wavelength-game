function Component({ data, globalState, setGlobalState }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [sel, setSel] = React.useState('all');
  const [showSearch, setShowSearch] = React.useState(false);
  const grouped = (data && data.grouped) || {};
  const cityOrder = (data && data.city_order) || [];
  const allEventsFlat = cityOrder.reduce((acc, c) => acc.concat(grouped[c].events.map(e => ({ ...e, city: grouped[c].city.name, city_emoji: grouped[c].city.emoji }))), []);
  const fmt = (s) => {
    if (!s) return 'TBD';
    const d = new Date(s.replace(' ', 'T'));
    if (isNaN(d.getTime())) return s;
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + d.getHours() + ':' + d.getMinutes().toString().padStart(2, '0');
  };
  const visibleCities = sel === 'all' ? cityOrder : cityOrder.filter(c => c === sel);
  return (
    <motion.div className="byalah-shell" style={{ position: 'relative' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <Particles count={14} />
      <div style={{ position: 'relative', zIndex: 2, padding: '24px 20px 220px' }}>
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={springGentle} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <h1 className="byalah-display-bold byalah-grad-text" style={{ fontSize: 36, margin: 0 }}>Explore</h1>
          <motion.button whileTap={{ scale: 0.9 }} whileHover={{ y: -2 }} onClick={() => setShowSearch(true)} style={{ width: 44, height: 44, borderRadius: 22, background: '#FFFFFF', border: '1px solid var(--ink-100)', boxShadow: 'var(--sh-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5A3A31', cursor: 'pointer', padding: 0 }}><IconSearch /></motion.button>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} style={{ color: '#5A3A31', fontSize: 15, margin: '6px 0 20px' }}>Public parties you can crash. Every city, every vibe.</motion.p>
        <LayoutGroup id="explore-chips">
          <StaggerList delay={0.2} className="byalah-chip-row">
            <StaggerItem className={'byalah-chip' + (sel === 'all' ? ' active' : '')} onClick={() => setSel('all')} style={{ position: 'relative' }}>
              {sel === 'all' && <motion.div layoutId="explore-chip-bg" style={{ position: 'absolute', inset: 0, borderRadius: 999, background: 'var(--ink-900)', border: '1px solid var(--ink-900)' }} transition={springGentle} />}
              <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 6 }}><IconSparkle /> All</span>
            </StaggerItem>
            {cityOrder.map(c => (
              <StaggerItem key={c} className={'byalah-chip' + (sel === c ? ' active' : '')} onClick={() => setSel(c)} style={{ position: 'relative' }}>
                {sel === c && <motion.div layoutId="explore-chip-bg" style={{ position: 'absolute', inset: 0, borderRadius: 999, background: 'var(--ink-900)', border: '1px solid var(--ink-900)' }} transition={springGentle} />}
                <span style={{ position: 'relative', zIndex: 1 }}>{grouped[c].city.emoji} {c}</span>
              </StaggerItem>
            ))}
          </StaggerList>
        </LayoutGroup>
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {visibleCities.length === 0 && (
              <div className="byalah-card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 38, marginBottom: 6 }}>✨</div>
                <p style={{ color: '#5A3A31', fontSize: 14, margin: 0 }}>No public parties in this city yet.</p>
              </div>
            )}
            {visibleCities.map((cityName) => {
              const group = grouped[cityName];
              return (
                <motion.div key={cityName} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springGentle} style={{ marginBottom: 28 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
                    <div style={{ fontSize: 24 }}>{group.city.emoji}</div>
                    <div>
                      <div className="byalah-grad-text-static" style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>{group.city.name}</div>
                      <div style={{ fontSize: 13, color: '#8A6A5F', fontFamily: "'Tajawal', sans-serif" }} dir="rtl">{group.city.name_ar}</div>
                    </div>
                    <div style={{ marginInlineStart: 'auto', fontSize: 12, color: '#8A6A5F' }}>{group.events.length} {lang === 'ar' ? 'دعوة' : 'parties'}</div>
                  </div>
                  <StaggerList delay={0.05} style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -20px', padding: '0 20px 10px', scrollbarWidth: 'none' }}>
                    {group.events.map((ev) => (
                      <StaggerItem key={ev.id} style={{ flex: '0 0 260px', cursor: 'pointer' }} onClick={() => nav('/event/' + ev.id)}>
                        <motion.div whileHover={{ y: -6 }} transition={springGentle}>
                          <CoverImage eventId={ev.id} theme={ev.theme} height={220} radius={22}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                              <div style={{ background: 'rgba(10,1,24,0.7)', backdropFilter: 'blur(10px)', color: '#FFF', fontSize: 11, fontWeight: 800, padding: '6px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.15)' }}>{fmt(ev.start)}</div>
                              {ev.capacity > 0 && <div style={{ background: 'rgba(42,20,14,0.55)', backdropFilter: 'blur(10px)', color: '#FFFFFF', fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)' }}>{ev.capacity} spots</div>}
                            </div>
                            <div>
                              <div className="byalah-display-bold" style={{ fontSize: 20, color: '#FFF', lineHeight: 1.1, textShadow: '0 3px 18px rgba(0,0,0,0.7)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{ev.name}</div>
                              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.95)', marginTop: 5, display: 'flex', alignItems: 'center', gap: 5, fontWeight: 600 }}><IconMap /> {ev.location}</div>
                            </div>
                          </CoverImage>
                          <div style={{ fontSize: 13, color: '#5A3A31', marginTop: 10 }}>{lang === 'ar' ? 'يستضيفها' : 'hosted by'} <span style={{ color: 'var(--coral-700)', fontWeight: 700 }}>{ev.host_name}</span></div>
                        </motion.div>
                      </StaggerItem>
                    ))}
                  </StaggerList>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
      <TabBar active="explore" />
      <SearchSheet open={showSearch} onClose={() => setShowSearch(false)} events={allEventsFlat} />
    </motion.div>
  );
}
