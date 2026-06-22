function Component({ globalState, setGlobalState, api }) {
  const [expandedId, setExpandedId] = React.useState(null);
  const [showSearch, setShowSearch] = React.useState(false);
  const [myEventsLocal, setMyEventsLocal] = React.useState(null);
  const [lang] = useLang(globalState, setGlobalState);

  React.useEffect(() => {
    if (!globalState.user) {
      api.get('me').then(res => {
        if (res && res.ok && res.user) { setGlobalState({ ...globalState, user: res.user }); }
        else { window.location.hash = '#/signin'; }
      }).catch(() => { window.location.hash = '#/signin'; });
    }
  }, []);

  React.useEffect(() => {
    api.get('my-events').then(res => {
      if (res && res.ok && Array.isArray(res.events)) {
        setMyEventsLocal(res.events.slice(0, 4));
      }
    }).catch(() => {});
  }, []);

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setExpandedId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!globalState.user) return <div className="byalah-shell" style={{ padding: 40, textAlign: 'center', color: '#5A3A31' }}>{t(lang, 'common.loading')}</div>;

  const myEvents = (myEventsLocal !== null ? myEventsLocal : (globalState.myEvents || [])).slice(0, 4);
  const roleLabel = (ev) => ev.is_host ? t(lang, 'home.role.host') : (ev.my_rsvp === 'going' ? t(lang, 'home.role.going') : ev.my_rsvp === 'maybe' ? t(lang, 'home.role.maybe') : t(lang, 'home.role.invited'));
  const allFeed = globalState.feed || [];
  const firstName = (globalState.user.name || '').split(' ')[0] || 'friend';
  const searchableEvents = [...myEvents, ...allFeed.filter(f => !myEvents.find(m => m.id === f.id))];

  const fmt = (s) => {
    if (!s) return 'TBD';
    const d = new Date(s.replace(' ', 'T'));
    if (isNaN(d.getTime())) return s;
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return days[d.getDay()] + ' ' + months[d.getMonth()] + ' ' + d.getDate() + ' · ' + d.getHours() + ':' + d.getMinutes().toString().padStart(2, '0');
  };
  const fmtShort = (s) => {
    if (!s) return { day: '—', mon: '—', time: '', year: '' };
    const d = new Date(s.replace(' ', 'T'));
    if (isNaN(d.getTime())) return { day: '—', mon: '—', time: '', year: '' };
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    return { day: d.getDate(), mon: months[d.getMonth()], time: d.getHours() + ':' + d.getMinutes().toString().padStart(2, '0'), year: d.getFullYear() };
  };

  // Theme gradients used as fallback when an event has no cover photo.
  const THEME_GRAD = {
    warm_sky: 'linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)',
    night:    'linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)',
    desert:   'linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)',
    karak:    'linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)',
    classic:  'linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)',
    coastal:  'linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)',
    mountain: 'linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)',
  };

  const HEADER_H = 138;
  const PEEK = 116;
  const EXPAND_BODY = 168;
  const N = Math.min(myEvents.length, 4);
  const stackHeight = N > 0 ? HEADER_H + Math.max(0, N - 1) * PEEK + 16 : 0;
  const containerH = expandedId ? stackHeight + EXPAND_BODY : stackHeight;
  const expandedIdx = expandedId ? myEvents.findIndex(e => e.id === expandedId) : -1;
  const spring = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 };

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <BreathingVignette intensity={0.3} speed={9} innerColor="rgba(245,184,74,0.15)" />

      <div style={{ position: 'relative', zIndex: 2, padding: '24px 20px 220px' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: easeOutExpo }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BayalahLogo size={88} url={globalState.logoSvgUrl} />
          </div>
          <motion.button whileTap={{ scale: 0.92 }} whileHover={{ y: -2 }} onClick={() => nav('/profile')} aria-label="Profile" style={{ width: 46, height: 46, borderRadius: 23, background: 'linear-gradient(135deg, var(--coral-500), var(--coral-600))', border: 'none', boxShadow: 'var(--sh-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', cursor: 'pointer', padding: 0, fontSize: 14, fontWeight: 800, letterSpacing: '0.02em', fontFamily: "'DM Sans', sans-serif" }}>{((globalState.user && globalState.user.name) || '??').split(' ').map(s => s[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()}</motion.button>
        </motion.div>

        <h1 className="byalah-display-bold" style={{ fontSize: 40, fontWeight: 800, margin: '0 0 4px', letterSpacing: '-0.03em', color: '#2A140E' }}>{t(lang, 'home.hey', { name: firstName })}</h1>
        <p style={{ color: '#5A3A31', fontSize: 16, margin: '0 0 22px', lineHeight: 1.5 }}>{t(lang, 'home.subtitle')} <span className="byalah-link" onClick={() => nav('/create')}>{t(lang, 'home.throw_one')}</span></p>

        <div className="byalah-section-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <IconSparkle className="byalah-sparkle" /> {t(lang, 'home.next_up')}
          <span style={{ color: '#8A6A5F', fontSize: 13, fontWeight: 500 }}>({myEvents.length})</span>
          <AnimatePresence>
            {expandedId && (
              <motion.button
                key="collapse"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setExpandedId(null)}
                style={{ marginInlineStart: 'auto', background: '#2A140E', color: '#FFF4EA', border: 'none', fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 999, cursor: 'pointer', letterSpacing: 0.3 }}
              >{t(lang, 'common.collapse')}</motion.button>
            )}
          </AnimatePresence>
        </div>

        {myEvents.length === 0 ? (
          <div className="byalah-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 42, marginBottom: 8 }}>✨</div>
            <p style={{ color: '#5A3A31', fontSize: 14, margin: '0 0 14px' }}>{t(lang, 'home.empty_title')} {t(lang, 'home.empty_sub')}</p>
            <button onClick={() => nav('/create')} style={{ background: '#F25D3D', color: '#FFF', border: 'none', fontSize: 14, fontWeight: 600, padding: '12px 24px', borderRadius: 999, cursor: 'pointer', boxShadow: 'var(--sh-pop)' }}>{t(lang, 'home.throw_byalah')}</button>
          </div>
        ) : (
          <motion.div
            onClick={() => setExpandedId(null)}
            animate={{ height: containerH }}
            transition={spring}
            style={{ position: 'relative', paddingBottom: 8 }}
          >
            {myEvents.map((ev, i) => {
              const grad = THEME_GRAD[ev.theme] || THEME_GRAD.warm_sky;
              const ds = fmtShort(ev.start);
              const role = roleLabel(ev);
              const expanded = expandedId === ev.id;
              const anyExpanded = expandedId !== null;
              const isAfter = expandedIdx >= 0 && i > expandedIdx;
              let yPos = i * PEEK;
              if (anyExpanded && isAfter) yPos = i * PEEK + EXPAND_BODY;
              const coverUrl = ev.cover_url || ev.cover_clean_url || ('/web/image/x_byalah_event/' + ev.id + '/x_cover_image');
              return (
                <motion.div
                  key={ev.id}
                  animate={{ y: yPos, height: expanded ? HEADER_H + EXPAND_BODY : HEADER_H, scale: anyExpanded && !expanded ? 0.98 : 1 }}
                  transition={spring}
                  whileTap={!expanded ? { scale: 0.985 } : {}}
                  onClick={(e) => { e.stopPropagation(); setExpandedId(expanded ? null : ev.id); }}
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    background: grad,
                    borderRadius: 22,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    color: '#FFFFFF',
                    WebkitTapHighlightColor: 'transparent',
                    willChange: 'transform, height',
                    zIndex: expanded ? 50 : (anyExpanded && !isAfter ? i : N - i + 5),
                    boxShadow: expanded
                      ? '0 32px 64px rgba(74,22,13,0.35), 0 12px 24px rgba(74,22,13,0.20)'
                      : '0 18px 36px rgba(74,22,13,0.22), 0 6px 14px rgba(74,22,13,0.12)',
                  }}
                >
                  {/* Cover photo — absolute, falls back to theme gradient if missing */}
                  <img src={coverUrl} alt="" onError={(e) => { e.target.style.display = 'none'; }}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 1, pointerEvents: 'none' }} />
                  {/* Dark gradient overlay for text legibility */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.65) 100%)', zIndex: 2, pointerEvents: 'none' }} />

                  {/* Effects (only on expanded) */}
                  {expanded && ev.effect === 'confetti' && (
                    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 3 }}>
                      {Array.from({ length: 18 }).map((_, j) => (
                        <motion.div key={j} style={{ position: 'absolute', top: -10, left: ((j * 5.7) % 100) + '%', width: 6, height: 11, borderRadius: 1.5, background: ['#F25D3D','#F5B84A','#E89BA8','#8EC8B8','#FFFFFF'][j % 5] }}
                          animate={{ y: '320%', rotate: 540, opacity: [1, 1, 0] }}
                          transition={{ duration: 3 + (j % 4) * 0.4, repeat: Infinity, delay: (j % 7) * 0.35, ease: 'easeIn' }} />
                      ))}
                    </div>
                  )}
                  {expanded && ev.effect === 'sparkles' && (
                    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 3 }}>
                      {Array.from({ length: 12 }).map((_, j) => (
                        <motion.div key={j} style={{ position: 'absolute', top: ((j * 13) % 90) + '%', left: ((j * 29) % 90) + '%', fontSize: 12 + (j % 3) * 4, color: '#FFFFFF', textShadow: '0 0 10px rgba(255,255,255,0.9)' }}
                          animate={{ scale: [0, 1.3, 0], rotate: [0, 180, 360], opacity: [0, 1, 0] }}
                          transition={{ duration: 2.4, repeat: Infinity, delay: (j * 0.18) % 3, ease: 'easeInOut' }}>✦</motion.div>
                      ))}
                    </div>
                  )}
                  {expanded && ev.effect === 'bokeh' && (
                    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 3 }}>
                      {Array.from({ length: 10 }).map((_, j) => (
                        <motion.div key={j} style={{ position: 'absolute', top: ((j * 17) % 90) + '%', left: ((j * 31) % 90) + '%', width: 18 + ((j * 7) % 30), height: 18 + ((j * 7) % 30), borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.85), transparent 70%)', filter: 'blur(2px)' }}
                          animate={{ y: [0, -22, 0], opacity: [0.25, 0.85, 0.25] }}
                          transition={{ duration: 4 + (j % 4), repeat: Infinity, delay: (j * 0.45) % 4, ease: 'easeInOut' }} />
                      ))}
                    </div>
                  )}
                  {expanded && ev.effect === 'hearts' && (
                    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 3 }}>
                      {Array.from({ length: 10 }).map((_, j) => (
                        <motion.div key={j} style={{ position: 'absolute', bottom: -20, left: ((j * 13) % 95) + '%', fontSize: 14 + (j % 3) * 6 }}
                          animate={{ y: '-180%', x: [0, 14, -14, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 4 + (j % 3) * 0.5, repeat: Infinity, delay: (j * 0.5) % 4, ease: 'easeOut' }}>💗</motion.div>
                      ))}
                    </div>
                  )}

                  {/* Header content over the photo */}
                  <div style={{ position: 'relative', zIndex: 4, padding: '20px 20px', display: 'flex', alignItems: 'center', gap: 14, height: HEADER_H, boxSizing: 'border-box' }}>
                    {/* Date block */}
                    <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 70, padding: '10px 0', borderRadius: 14, background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(14px) saturate(140%)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', lineHeight: 1 }}>
                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.6, opacity: 0.9, marginBottom: 6 }}>{ds.mon}</div>
                      <div style={{ fontFamily: 'var(--f-display)', fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em' }}>{ds.day}</div>
                    </div>
                    {/* Title + meta */}
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 }}>
                      <div style={{ fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>{(ev.name || 'Untitled').replace('[mock] ', '')}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.92)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500, textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}>
                        <span>{ds.time}</span>
                        {ev.location && <><span style={{ opacity: 0.5 }}>·</span><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.location}</span></>}
                      </div>
                    </div>
                    {/* Role chip */}
                    <div style={{ flex: '0 0 auto', padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', color: '#2A140E', fontSize: 10, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', boxShadow: '0 4px 12px rgba(0,0,0,0.18)' }}>{role}</div>
                  </div>

                  {/* Expanded body */}
                  <AnimatePresence>
                    {expanded && (
                      <motion.div
                        key="body"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 14 }}
                        transition={{ duration: 0.42, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        style={{ position: 'relative', zIndex: 4, padding: '8px 20px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}
                      >
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                          <motion.div initial={{ backgroundColor: 'rgba(0,0,0,0)', borderColor: 'rgba(255,255,255,0)' }} animate={{ backgroundColor: 'rgba(0,0,0,0.55)', borderColor: 'rgba(255,255,255,0.20)' }} transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }} style={{ border: '1px solid rgba(255,255,255,0)', borderRadius: 12, padding: '10px 12px' }}>
                            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.3, opacity: 0.85, marginBottom: 3 }}>WHEN</div>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>{fmt(ev.start)}</div>
                          </motion.div>
                          <motion.div initial={{ backgroundColor: 'rgba(0,0,0,0)', borderColor: 'rgba(255,255,255,0)' }} animate={{ backgroundColor: 'rgba(0,0,0,0.55)', borderColor: 'rgba(255,255,255,0.20)' }} transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }} style={{ border: '1px solid rgba(255,255,255,0)', borderRadius: 12, padding: '10px 12px' }}>
                            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.3, opacity: 0.85, marginBottom: 3 }}>WHERE</div>
                            <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.location || ev.city || '—'}</div>
                          </motion.div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
                          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.92)', display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}>
                            <span>{ev.city_emoji}</span>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.city || (lang === 'ar' ? 'غير محدد' : 'TBD')} · {lang === 'ar' ? 'يستضيفها' : 'hosted by'} {ev.host_name || (lang === 'ar' ? 'أنت' : 'you')}</span>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.94 }}
                            whileHover={{ scale: 1.05 }}
                            onClick={(e) => { e.stopPropagation(); nav('/event/' + ev.id); }}
                            style={{
                              flex: '0 0 auto', padding: '10px 18px', borderRadius: 999,
                              background: '#FFFFFF', color: '#2A140E',
                              border: 'none', fontFamily: 'inherit', fontSize: 12, fontWeight: 700, letterSpacing: 0.4,
                              cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.18)', textTransform: 'uppercase',
                            }}
                          >Open →</motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      <TabBar active="home" />
{/* Search/notification removed — top-right is now Profile entry. */}
    </motion.div>
  );
}
