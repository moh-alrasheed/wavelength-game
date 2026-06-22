function Component({ data, routeParams, globalState, setGlobalState, api }) {
  const [lang] = useLang(globalState, setGlobalState);
  const [myRsvp, setMyRsvp] = React.useState((data && data.my_rsvp) || null);
  const [loading, setLoading] = React.useState(false);
  const [counts, setCounts] = React.useState({ going: (data && data.going_count) || 0, maybe: (data && data.maybe_count) || 0 });
  const [showConfetti, setShowConfetti] = React.useState(false);
  const [flyUpKey, setFlyUpKey] = React.useState(0);
  const [flyUpFor, setFlyUpFor] = React.useState(null);
  const [shareToast, setShareToast] = React.useState(null);
  const [comments, setComments] = React.useState((data && data.comments) || []);
  const [commentText, setCommentText] = React.useState('');
  const [commentSending, setCommentSending] = React.useState(false);
  const [showAllGuests, setShowAllGuests] = React.useState(false);
  const [invites, setInvites] = React.useState(null);
  const [showGuestList, setShowGuestList] = React.useState(false);
  const [showAddGuest, setShowAddGuest] = React.useState(false);
  const [pendingGuests, setPendingGuests] = React.useState([]);
  const [newGuestName, setNewGuestName] = React.useState('');
  const [newGuestPhone, setNewGuestPhone] = React.useState('');
  const [newGuestDial, setNewGuestDial] = React.useState('+966');
  const GUEST_DIAL_CODES = [
    { code: '+966', label: '🇸🇦 +966' },
    { code: '+971', label: '🇦🇪 +971' },
    { code: '+965', label: '🇰🇼 +965' },
    { code: '+974', label: '🇶🇦 +974' },
    { code: '+973', label: '🇧🇭 +973' },
    { code: '+968', label: '🇴🇲 +968' },
    { code: '+20',  label: '🇪🇬 +20' },
    { code: '+1',   label: '🇺🇸 +1' },
    { code: '+44',  label: '🇬🇧 +44' },
  ];
  const normalizeForStorage = (raw, dial) => {
    let p = (raw || '').replace(/[^0-9+]/g, '');
    if (p.startsWith('+')) p = p.slice(1);
    const cc = (dial || '+966').replace(/[^0-9]/g, '');
    if (p.startsWith(cc)) return p;
    if (p.startsWith('0')) return cc + p.slice(1);
    if (!p) return p;
    return cc + p;
  };
  const [guestErr, setGuestErr] = React.useState(null);
  const [guestBusy, setGuestBusy] = React.useState(false);
  const isHost = !!(globalState.user && data && data.host_id === globalState.user.partner_id);
  const hasContactPicker = typeof navigator !== 'undefined' && 'contacts' in navigator && 'ContactsManager' in window;
  const fetchInvites = React.useCallback(async () => {
    if (!isHost || !data || !routeParams.id) return;
    try {
      const res = await api.get('events/' + routeParams.id + '/invites');
      if (res && res.ok) setInvites(res.invites || []);
    } catch (e) {}
  }, [isHost, data && data.host_id, routeParams.id]);
  React.useEffect(() => { fetchInvites(); }, [fetchInvites]);
  const buildShareUrl = (token) => {
    const sharePath = (data && data.share_url) || '';
    if (!sharePath) return window.location.origin + window.location.pathname + '#/event/' + routeParams.id;
    const abs = sharePath.startsWith('http') ? sharePath : (window.location.origin + sharePath);
    return abs + (token ? ('?inv=' + encodeURIComponent(token)) : '');
  };
  const buildShareText = (guestName) => {
    const title = (data && data.name) || 'byalah invitation';
    const when = (data && data.start) ? (' \u00b7 ' + data.start) : '';
    const greeting = guestName ? (lang === 'ar' ? ('\u0623\u0647\u0644\u0627\u064b ' + guestName + '\u060c ') : ('Hi ' + guestName + ', ')) : '';
    const youAre = lang === 'ar' ? '\u0623\u0646\u062a \u0645\u062f\u0639\u0648 \u0625\u0644\u0649' : "you're invited to";
    return greeting + youAre + ' ' + title + when;
  };
  const cleanPhone = (s) => {
    let p = (s || '').replace(/[^0-9+]/g, '');
    if (p.startsWith('+')) p = p.slice(1);
    // If a local-format number was entered (starts with 0), assume Saudi (+966) by default
    if (p.startsWith('0')) p = '966' + p.slice(1);
    return p;
  };
  const shareToOne = (inv) => {
    const text = buildShareText(inv.name) + '\n' + buildShareUrl(inv.token);
    const phone = cleanPhone(inv.phone);
    if (phone) {
      window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
    } else if (navigator.share) {
      try { navigator.share({ text }); } catch (e) {}
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setShareToast('Copied'); setTimeout(() => setShareToast(null), 1500);
    }
  };
  const shareToAll = () => {
    if (!invites || !invites.length) return;
    let i = 0;
    const next = () => {
      if (i >= invites.length) return;
      shareToOne(invites[i]);
      i += 1;
      // Sequential opens \u2014 give iOS a moment between window.open calls
      if (i < invites.length) setTimeout(next, 1200);
    };
    next();
  };
  const pickFromContacts = async () => {
    if (!hasContactPicker) return;
    try {
      const list = await navigator.contacts.select(['name', 'tel'], { multiple: true });
      const queue = [];
      for (const c of (list || [])) {
        const n = (c.name && c.name[0]) || '';
        const p = (c.tel && c.tel[0]) || '';
        if (n || p) queue.push({ name: n, phone: p });
      }
      if (queue.length) setPendingGuests([...pendingGuests, ...queue]);
    } catch (e) { setGuestErr(e.message || String(e)); }
  };
  const addPendingManually = () => {
    if (!newGuestName.trim() && !newGuestPhone.trim()) return;
    const normalized = normalizeForStorage(newGuestPhone, newGuestDial);
    setPendingGuests([...pendingGuests, { name: newGuestName.trim(), phone: normalized }]);
    setNewGuestName(''); setNewGuestPhone('');
  };
  const removePending = (idx) => setPendingGuests(pendingGuests.filter((_, i) => i !== idx));
  const submitGuests = async () => {
    if (!pendingGuests.length) { setShowAddGuest(false); return; }
    setGuestErr(null); setGuestBusy(true);
    try {
      const res = await api.post('events/' + routeParams.id + '/invites', { guests: pendingGuests });
      if (res && res.ok) {
        setPendingGuests([]); setShowAddGuest(false);
        await fetchInvites();
      } else { setGuestErr((res && res.error) || 'failed'); }
    } catch (e) { setGuestErr(e.message || 'network error'); }
    setGuestBusy(false);
  };
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 300], [1, 1.15]);
  const heroY = useTransform(scrollY, [0, 300], [0, -60]);
  const heroOpacity = useTransform(scrollY, [0, 250, 380], [1, 0.6, 0]);

  const THEME_BG = {
    warm_sky: 'linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)',
    night: 'linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)',
    desert: 'linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)',
    karak: 'linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)',
    classic: 'linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)',
    coastal: 'linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)',
    mountain: 'linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)',
  };

  // Sync html background to event theme so iOS overscroll matches
  React.useEffect(() => {
    if (!data || !data.found) return;
    const html = document.documentElement;
    const prev = html.style.cssText;
    html.style.background = THEME_BG[data.theme] || THEME_BG.warm_sky;
    html.style.backgroundAttachment = 'fixed';
    html.style.backgroundSize = '200% 200%';
    return () => { html.style.cssText = prev; };
  }, [data && data.theme]);

  if (!data || !data.found) {
    return (
      <motion.div className="byalah-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div style={{ padding: 24, textAlign: 'center', marginTop: 80 }}>
          <p style={{ color: '#5A3A31' }}>Gathering not found.</p>
          <Button variant="secondary" onClick={() => history.back()}>Go back</Button>
        </div>
      </motion.div>
    );
  }

  const handleShare = async () => {
    const eventUrl = window.location.origin + window.location.pathname + '#/event/' + routeParams.id;
    const shareTitle = (data.name || '').replace('[mock] ', '');
    const shareText = shareTitle + (data.start ? ' \u2022 ' + data.start : '');
    // Prefer the OG-HTML share URL so WhatsApp/iMessage/Slack render a big preview card.
    const shareUrl = (data.share_url && (data.share_url.startsWith('http') ? data.share_url : (window.location.origin + data.share_url))) || eventUrl;
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        setShareToast('Shared!');
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setShareToast('Link copied');
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      try { await navigator.clipboard.writeText(shareUrl); setShareToast('Link copied'); } catch (e) { setShareToast('Could not share'); }
    }
    setTimeout(() => setShareToast(null), 2200);
  };

  const handleRsvp = async (state) => {
    if (!globalState.user) { window.location.hash = '#/signin'; return; }
    if (loading) return;
    const isNewSelection = myRsvp !== state;
    setLoading(true);
    try {
      const res = await api.post('events/' + routeParams.id + '/rsvp', { state });
      if (res && res.ok) {
        setMyRsvp(state);
        setCounts({ going: res.going_count || 0, maybe: res.maybe_count || 0 });
        if (isNewSelection) {
          setFlyUpFor(state);
          setFlyUpKey(k => k + 1);
          setTimeout(() => setFlyUpFor(null), 1500);
          if (state === 'going') {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 4200);
          }
        }
      }
    } catch (e) {}
    setLoading(false);
  };

  const sendComment = async () => {
    const txt = commentText.trim();
    if (!txt || commentSending) return;
    if (!globalState.user) { window.location.hash = '#/signin'; return; }
    setCommentSending(true);
    try {
      const res = await api.post('events/' + routeParams.id + '/comments', { body: txt });
      if (res && res.ok && res.comment) {
        setComments([res.comment, ...comments]);
        setCommentText('');
      }
    } catch (e) {}
    setCommentSending(false);
  };

  const rsvpOptions = [
    { state: 'going', label: lang === 'ar' ? 'سأحضر' : 'Going', emoji: '🎉', bg: 'radial-gradient(circle at 30% 30%,#FF7F5E 0%,#F25D3D 55%,#7E2516 100%)', shadow: 'rgba(242,93,61,0.45)' },
    { state: 'maybe', label: lang === 'ar' ? 'ربّما' : 'Maybe', emoji: '🤔', bg: 'radial-gradient(circle at 30% 30%,#FFD4C2 0%,#F5B84A 55%,#7E2516 100%)', shadow: 'rgba(245,184,74,0.45)' },
    { state: 'no', label: lang === 'ar' ? 'لن أحضر' : "Can't go", emoji: '😞', bg: 'radial-gradient(circle at 30% 30%,#FFE4DA 0%,#C7B1A7 55%,#5A3A31 100%)', shadow: 'rgba(199,177,167,0.45)' },
  ];

  const flyUpEmoji = flyUpFor ? (rsvpOptions.find(o => o.state === flyUpFor) || {}).emoji : null;
  const goingGuests = (data.guests || []).filter(g => g.state === 'going');
  const visibleGuests = showAllGuests ? goingGuests : goingGuests.slice(0, 8);
  const effect = data.effect || 'none';

  return (
    <motion.div className="byalah-shell" style={{ position: 'relative' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <ScrollProgress />

      {/* Per-event theme background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, backgroundImage: THEME_BG[data.theme] || THEME_BG.warm_sky, backgroundSize: '200% 200%', animation: 'byalahGradShift 14s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, background: 'linear-gradient(180deg, rgba(255,251,247,0.25) 0%, rgba(255,251,247,0.55) 60%, rgba(255,251,247,0.85) 100%)', pointerEvents: 'none' }} />

      {/* Per-event effect overlay */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 4, overflow: 'hidden' }}>
        {effect === 'confetti' && Array.from({ length: 22 }).map((_, i) => (
          <motion.div key={i} style={{ position: 'absolute', top: -24, left: ((i * 4.5) % 100) + '%', width: 8, height: 14, borderRadius: 2, background: ['#F25D3D','#F5B84A','#E89BA8','#8EC8B8','#7B3F6B','#FF7F5E'][i % 6] }} animate={{ y: '110vh', rotate: 360 * 4, opacity: [1, 1, 0] }} transition={{ duration: 3.4 + (i % 4) * 0.4, repeat: Infinity, delay: (i % 8) * 0.4, ease: 'easeIn' }} />
        ))}
        {effect === 'sparkles' && Array.from({ length: 18 }).map((_, i) => (
          <motion.div key={i} style={{ position: 'absolute', top: ((i * 13) % 100) + '%', left: ((i * 29) % 100) + '%', fontSize: 18 + (i % 3) * 6, color: '#FFF', textShadow: '0 0 14px #F5B84A' }} animate={{ scale: [0, 1.3, 0], rotate: [0, 180, 360], opacity: [0, 1, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: (i * 0.13) % 3, ease: 'easeInOut' }}>✦</motion.div>
        ))}
        {effect === 'bokeh' && Array.from({ length: 14 }).map((_, i) => (
          <motion.div key={i} style={{ position: 'absolute', top: ((i * 17) % 100) + '%', left: ((i * 31) % 100) + '%', width: 30 + ((i * 7) % 50), height: 30 + ((i * 7) % 50), borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.7), transparent 70%)' }} animate={{ y: [0, -60, 0], opacity: [0.2, 0.85, 0.2] }} transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: (i * 0.35) % 4, ease: 'easeInOut' }} />
        ))}
        {effect === 'hearts' && Array.from({ length: 14 }).map((_, i) => (
          <motion.div key={i} style={{ position: 'absolute', bottom: -30, left: ((i * 7) % 100) + '%', fontSize: 22 + (i % 3) * 10 }} animate={{ y: '-120vh', x: [0, 30, -30, 0], opacity: [0, 1, 0] }} transition={{ duration: 5 + (i % 3) * 0.6, repeat: Infinity, delay: (i * 0.4) % 4, ease: 'easeOut' }}>💗</motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showConfetti && (
          <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 150 }}>
            <Confetti count={60} />
          </div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 26, delay: 0.05 }} style={{ position: 'relative', width: 'calc(100% - 40px)', maxWidth: 480, margin: '74px auto 0', aspectRatio: '3/4', borderRadius: 28, overflow: 'hidden', boxShadow: '0 30px 70px rgba(74,22,13,0.28), 0 12px 28px rgba(74,22,13,0.14)', border: '1px solid rgba(0,0,0,0.06)', background: '#FFFFFF', zIndex: 2 }}>
        <img src={data.cover_url || ('/web/image/x_byalah_event/' + routeParams.id + '/x_cover_image')} alt={data.name || ''} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} loading="eager" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ position: 'fixed', top: 18, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 20 }}>
        <motion.button whileTap={{ scale: 0.9 }} whileHover={{ x: -2 }} className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, background: '#FFFFFF', boxShadow: 'var(--sh-sm)', color: 'var(--ink-900)' }} onClick={() => history.back()}><IconChevronLeft /></motion.button>
        <div style={{ display: 'flex', gap: 8 }}>
          {data.is_public && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={springBouncy} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: 46, padding: '0 18px', background: '#FFFFFF', color: '#2A140E', fontSize: 11, fontWeight: 700, borderRadius: 999, textTransform: 'uppercase', letterSpacing: 0.8, border: '1px solid var(--ink-100)', boxShadow: 'var(--sh-sm)', lineHeight: 1, boxSizing: 'border-box' }}>{lang === 'ar' ? 'عام' : 'Public'}</motion.span>}
          <motion.button whileTap={{ scale: 0.85, rotate: -8 }} whileHover={{ y: -2, scale: 1.05 }} transition={springBouncy} className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, background: '#FFFFFF', boxShadow: 'var(--sh-sm)', color: 'var(--ink-900)' }} onClick={handleShare}><IconShare /></motion.button>
          {globalState.user && data.host_id === globalState.user.partner_id && (
            <>
              <motion.button whileTap={{ scale: 0.9 }} whileHover={{ y: -2 }} className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, background: '#FFFFFF', boxShadow: 'var(--sh-sm)', color: 'var(--ink-900)' }} onClick={() => setShowGuestList(true)}><IconUsers /></motion.button>
              <motion.button whileTap={{ scale: 0.9, rotate: 20 }} whileHover={{ rotate: 15 }} className="byalah-btn byalah-btn-ghost" style={{ width: 46, height: 46, borderRadius: 23, padding: 0, background: '#FFFFFF', boxShadow: 'var(--sh-sm)', color: 'var(--ink-900)' }} onClick={() => nav('/event/' + routeParams.id + '/settings')}><IconGear /></motion.button>
            </>
          )}
        </div>
      </motion.div>

      <div style={{ padding: '0 20px 220px', marginTop: 24, position: 'relative', zIndex: 6 }}>
        {/* Title card */}
        <motion.div className="byalah-glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 26, delay: 0.15 }} style={{ padding: 22 }}>
          <motion.h1 className="byalah-display-bold" style={{ fontSize: 32, margin: '0 0 14px', color: 'var(--ink-900)', lineHeight: 1.05, perspective: 800 }}>
            <WordReveal text={(data.name || '').replace('[mock] ', '')} delay={0.3} stagger={0.07} />
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#5A3A31', fontSize: 13, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><IconClock /> {data.start || 'TBD'}</div>
            {data.location && <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><IconMap /> {data.location}</div>}
            {data.city && <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>{data.city_emoji} {data.city}</div>}
          </motion.div>
        </motion.div>

        {/* Hosted by section */}
        {data.hosts && data.hosts.length > 0 && (
          <>
            <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              👑 {lang === 'ar' ? 'يستضيفها' : 'Hosted by'}
            </motion.div>
            <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: '4px 18px' }}>
              {data.hosts.map((h, i) => (
                <motion.div key={h.id} className="byalah-host-row" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 260, damping: 22 }}>
                  <motion.div className="byalah-host-avatar" whileHover={{ scale: 1.1, rotate: 4 }} transition={springBouncy}>
                    <img src={h.avatar_url || ('/web/image/res.partner/' + h.id + '/image_512')} alt="" onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.textContent = (h.name || '?').charAt(0).toUpperCase(); }} />
                  </motion.div>
                  <div style={{ flex: 1 }}>
                    <div className="byalah-host-name">{h.name}</div>
                    <div className="byalah-host-role">{h.is_main ? (lang === 'ar' ? 'مضيف' : 'Host') : (lang === 'ar' ? 'مضيف مشارك' : 'Co-host')}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}

        {/* Description */}
        {data.description && (
          <>
            <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>✨ {lang === 'ar' ? 'الأجواء' : 'The vibe'}</motion.div>
            <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="byalah-glass" style={{ padding: 18, color: '#2A140E', lineHeight: 1.6, fontSize: 14 }} dangerouslySetInnerHTML={{ __html: data.description }} />
          </>
        )}

        {/* Location details */}
        {(data.location || data.address || data.city) && (
          <>
            <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>📍 {lang === 'ar' ? 'الموقع' : 'Location'}</motion.div>
            <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: 'var(--coral-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><IconMap /></div>
              <div style={{ flex: 1 }}>
                {data.location && <div style={{ color: 'var(--ink-900)', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{data.location}</div>}
                {data.address && <div style={{ color: '#5A3A31', fontSize: 13, marginBottom: 4 }}>{data.address}</div>}
                {data.city && <div style={{ color: '#8A6A5F', fontSize: 12 }}>{data.city_emoji} {data.city}</div>}
              </div>
            </motion.div>
          </>
        )}

        {/* Extras */}
        {(data.dress_code || data.playlist_url || data.link_url || data.cost_per_person || data.capacity > 0 || data.rsvp_deadline) && (
          <>
            <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>📋 {lang === 'ar' ? 'التفاصيل' : 'Details'}</motion.div>
            <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: 6 }}>
              {data.capacity > 0 && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconUsers /></div><div className="byalah-field-row-label">Capacity</div><div style={{ color: 'var(--ink-900)', fontSize: 14, fontWeight: 600 }}>{data.capacity}</div></div>)}
              {data.cost_per_person && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconCash /></div><div className="byalah-field-row-label">Cost</div><div style={{ color: 'var(--ink-900)', fontSize: 14, fontWeight: 600 }}>{data.cost_per_person}</div></div>)}
              {data.rsvp_deadline && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconHourglass /></div><div className="byalah-field-row-label">RSVP by</div><div style={{ color: 'var(--ink-900)', fontSize: 14, fontWeight: 600 }}>{data.rsvp_deadline}</div></div>)}
              {data.dress_code && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconTshirt /></div><div className="byalah-field-row-label">{lang === 'ar' ? 'الزي' : 'Dress code'}</div><div style={{ color: 'var(--ink-900)', fontSize: 14, fontWeight: 600, textAlign: 'end', maxWidth: '60%' }}>{data.dress_code}</div></div>)}
              {data.playlist_url && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconMusic /></div><div className="byalah-field-row-label">Playlist</div><a href={data.playlist_url} target="_blank" rel="noopener" style={{ color: 'var(--coral-600)', fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>Open →</a></div>)}
              {data.link_url && (<div className="byalah-field-row"><div className="byalah-field-row-icon"><IconLink /></div><div className="byalah-field-row-label">Link</div><a href={data.link_url} target="_blank" rel="noopener" style={{ color: 'var(--coral-600)', fontSize: 12, fontWeight: 700, textDecoration: 'none' }}>Open →</a></div>)}
            </motion.div>
          </>
        )}

        {/* Guest list */}
        <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          🎉 {lang === 'ar' ? 'قائمة الضيوف' : 'Guest list'}
          <span style={{ color: '#8A6A5F', fontWeight: 500, marginInlineStart: 'auto', textTransform: 'none', letterSpacing: 0 }}>
            <AnimatedNumber value={counts.going} /> {lang === 'ar' ? 'سيحضر' : 'going'} · <AnimatedNumber value={counts.maybe} /> {lang === 'ar' ? 'ربّما' : 'maybe'}
          </span>
        </motion.div>
        <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: 14 }}>
          {/* Avatar stack preview */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: goingGuests.length > 0 ? 14 : 0 }}>
            {goingGuests.slice(0, 6).map((g, i) => (
              <motion.div key={g.id + '-' + i} initial={{ opacity: 0, x: -10, scale: 0.6 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 280, damping: 22 }} style={{ marginLeft: i === 0 ? 0 : -14, zIndex: 6 - i }} whileHover={{ y: -4, zIndex: 20 }}>
                <div className="byalah-guest-avatar">
                  <img src={g.avatar_url || ('/web/image/res.partner/' + g.id + '/image_256')} alt="" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
              </motion.div>
            ))}
            {goingGuests.length > 6 && (
              <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: 'spring' }} style={{ marginLeft: -14, width: 42, height: 42, borderRadius: 21, background: 'var(--ink-900)', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cream-100)', fontSize: 12, fontWeight: 700 }}>+{goingGuests.length - 6}</motion.div>
            )}
          </div>
          {/* Detail rows (collapsible) */}
          <AnimatePresence initial={false}>
            {showAllGuests && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                {visibleGuests.map((g, i) => (
                  <motion.div key={g.id + '-row-' + i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }} className="byalah-guest-row">
                    <div className="byalah-guest-avatar"><img src={g.avatar_url || ('/web/image/res.partner/' + g.id + '/image_256')} alt="" /></div>
                    <div style={{ flex: 1, color: '#2A140E', fontSize: 14, fontWeight: 600 }}>{g.name}</div>
                    <div style={{ fontSize: 11, color: '#8A6A5F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{g.state}</div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button whileTap={{ scale: 0.96 }} onClick={() => setShowAllGuests(!showAllGuests)} style={{ marginTop: 10, width: '100%', background: 'var(--cream-100)', border: '1px solid var(--ink-100)', color: 'var(--ink-900)', borderRadius: 12, padding: '10px 14px', fontSize: 12, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>{showAllGuests ? (lang === 'ar' ? 'إخفاء القائمة' : 'Hide guest list') : (lang === 'ar' ? 'عرض كل الضيوف' : 'View all guests')}</motion.button>
        </motion.div>

        {/* Activity feed */}
        {(data.activity && data.activity.length > 0) && (
          <>
            <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>⚡ {lang === 'ar' ? 'النشاط' : 'Activity'}</motion.div>
            <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: 14 }}>
              {data.activity.slice(0, 6).map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 240, damping: 22 }} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < Math.min(data.activity.length, 6) - 1 ? '1px solid rgba(58,31,92,0.4)' : 'none' }}>
                  <div className="byalah-guest-avatar" style={{ width: 36, height: 36 }}><img src={a.avatar_url || ('/web/image/res.partner/' + a.partner_id + '/image_256')} alt="" /></div>
                  <div style={{ flex: 1, fontSize: 13, color: '#5A3A31' }}>
                    <strong style={{ color: '#2A140E' }}>{a.name}</strong> {a.verb}
                  </div>
                  <div style={{ fontSize: 16 }}>{a.state === 'going' ? '🎉' : a.state === 'maybe' ? '🤔' : '😞'}</div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}

        {/* Comments */}
        <motion.div className="byalah-section-header" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>💬 {lang === 'ar' ? 'التعليقات' : 'Comments'} <span style={{ color: '#8A6A5F', fontWeight: 500, marginInlineStart: 'auto', textTransform: 'none', letterSpacing: 0 }}>{comments.length}</span></motion.div>
        <motion.div className="byalah-glass" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ padding: '14px 16px' }}>
          {/* Composer */}
          <div style={{ display: 'flex', gap: 10, marginBottom: comments.length > 0 ? 14 : 0 }}>
            <input value={commentText} onChange={(e) => setCommentText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') sendComment(); }} placeholder={lang === 'ar' ? 'أضف تعليقاً...' : 'Add a comment…'} style={{ flex: 1, background: '#FFFFFF', border: '1.5px solid var(--ink-100)', borderRadius: 12, padding: '10px 14px', color: 'var(--ink-900)', fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
            <motion.button whileTap={{ scale: 0.92 }} onClick={sendComment} disabled={commentSending || !commentText.trim()} style={{ background: 'var(--coral-500)', color: '#FFF', border: 'none', borderRadius: 12, padding: '0 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', opacity: commentText.trim() ? 1 : 0.5, boxShadow: 'var(--sh-pop)' }}>{lang === 'ar' ? 'إرسال' : 'Send'}</motion.button>
          </div>
          <AnimatePresence initial={false}>
            {comments.map((c, i) => (
              <motion.div key={c.id || i} initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: i * 0.04, type: 'spring', stiffness: 280, damping: 22 }} className="byalah-comment-row">
                <div className="byalah-guest-avatar" style={{ width: 36, height: 36 }}><img src={c.avatar_url || ('/web/image/res.partner/' + (c.author_id || 1) + '/image_256')} alt="" onError={(e) => { e.target.style.display = 'none'; }} /></div>
                <div className="byalah-comment-bubble">
                  <div className="byalah-comment-author">{c.author_name}</div>
                  <div className="byalah-comment-body">{c.body}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {comments.length === 0 && <div style={{ textAlign: 'center', color: '#8A6A5F', fontSize: 12, padding: '8px 0' }}>{lang === 'ar' ? 'كن أول من يقول شيئًا ✨' : 'Be the first to say something ✨'}</div>}
        </motion.div>
      </div>

      {/* Floating Going / Maybe / Can't go circles — transparent background, just the buttons */}
      <div className="byalah-rsvp-dock">
        <div className="byalah-rsvp-dock-row">
          {rsvpOptions.map(r => (
            <motion.button key={r.state} whileTap={{ scale: 0.85 }} whileHover={{ y: -6, scale: 1.06 }} animate={myRsvp === r.state ? { scale: [1, 1.18, 1], rotate: [0, -8, 8, 0] } : {}} transition={myRsvp === r.state ? { duration: 0.65, type: 'spring', stiffness: 240, damping: 12 } : springBouncy} onClick={() => handleRsvp(r.state)} disabled={loading} className="byalah-rsvp-circle" style={{ background: r.bg, boxShadow: myRsvp === r.state ? ('inset 0 0 0 3px #FFF, 0 18px 50px ' + r.shadow + ', 0 6px 18px rgba(74,22,13,0.20)') : ('0 14px 38px ' + r.shadow + ', 0 6px 18px rgba(74,22,13,0.18)'), color: r.state === 'no' ? '#2A140E' : '#FFF' }}>
              <div style={{ fontSize: 38, lineHeight: 1 }}>{r.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 800, marginTop: 6, textShadow: r.state !== 'no' ? '0 1px 4px rgba(0,0,0,0.55)' : 'none' }}>{r.label}</div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {flyUpFor && flyUpEmoji && (
          <div key={flyUpKey} style={{ position: 'fixed', bottom: 90, left: flyUpFor === 'going' ? '25%' : flyUpFor === 'maybe' ? '50%' : '75%', transform: 'translateX(-50%)', pointerEvents: 'none', zIndex: 95 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div key={i} initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }} animate={{ x: (i - 2.5) * 22, y: -120, opacity: [1, 1, 0], scale: [0.5, 1.3, 0.9] }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }} style={{ position: 'absolute', fontSize: 28 + (i % 3) * 4 }}>{flyUpEmoji}</motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {shareToast && (
          <motion.div initial={{ opacity: 0, y: -18, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -18, scale: 0.9 }} transition={springBouncy} style={{ position: 'fixed', top: 78, left: '50%', transform: 'translateX(-50%)', zIndex: 400, background: 'var(--coral-500)', color: '#FFF', fontSize: 13, fontWeight: 700, padding: '12px 22px', borderRadius: 999, boxShadow: 'var(--sh-pop)', border: '1px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', gap: 8 }}><IconShare /> {shareToast}</motion.div>
        )}
      </AnimatePresence>
    
      <AnimatePresence>
        {showGuestList && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowGuestList(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.55)', backdropFilter: 'blur(8px)', zIndex: 220 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 480, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, height: '88dvh', display: 'flex', flexDirection: 'column', zIndex: 221 }}>
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '12px auto 8px' }} />
              <div style={{ padding: '8px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }}>{lang === 'ar' ? 'قائمة المدعوين' : 'Guest list'} {invites && invites.length ? '(' + invites.length + ')' : ''}</h3>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => setShowGuestList(false)} style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</motion.button>
              </div>
              <div style={{ padding: '8px 18px', display: 'flex', gap: 8 }}>
                <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setPendingGuests([]); setShowAddGuest(true); }} style={{ flex: 1, padding: '12px', borderRadius: 14, border: '1.5px solid var(--ink-300)', background: '#FFFFFF', color: 'var(--ink-900)', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>+ {lang === 'ar' ? 'إضافة' : 'Add guests'}</motion.button>
                <motion.button whileTap={{ scale: 0.96 }} onClick={shareToAll} disabled={!invites || !invites.length} style={{ flex: 1, padding: '12px', borderRadius: 14, border: 'none', background: invites && invites.length ? 'var(--coral-500)' : 'var(--ink-300)', color: '#FFFFFF', fontSize: 13, fontWeight: 700, cursor: invites && invites.length ? 'pointer' : 'not-allowed', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)' }}>↗ {lang === 'ar' ? 'إرسال للكل' : 'Share to all'}</motion.button>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '6px 18px 18px' }}>
                {!invites ? (
                  <div style={{ textAlign: 'center', color: 'var(--ink-500)', padding: 28, fontSize: 13 }}>{t(lang, 'common.loading')}</div>
                ) : invites.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: 28, color: 'var(--ink-500)', fontSize: 13 }}>{lang === 'ar' ? 'لا يوجد مدعوون بعد. أضف من جهات الاتصال أو يدويًا.' : 'No guests yet. Add from your contacts or manually.'}</div>
                ) : invites.map((inv) => {
                  const initial = (inv.name || inv.phone || '?').trim().charAt(0).toUpperCase();
                  const statusColor = inv.status === 'going' ? '#4E9D6C' : inv.status === 'maybe' ? '#F5B84A' : inv.status === 'declined' ? '#D43F3F' : inv.status === 'opened' ? '#7B3F6B' : 'var(--ink-300)';
                  const statusLabel = ({ going: lang === 'ar' ? 'سيحضر' : 'Going', maybe: lang === 'ar' ? 'ربما' : 'Maybe', declined: lang === 'ar' ? 'لن يحضر' : 'Declined', opened: lang === 'ar' ? 'فتح' : 'Opened', pending: lang === 'ar' ? 'لم يفتح' : 'Pending' })[inv.status || 'pending'];
                  return (
                    <motion.div key={inv.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: '#FFFFFF', borderRadius: 14, border: '1px solid var(--ink-100)', marginBottom: 8 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 19, background: 'var(--coral-100)', color: 'var(--coral-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>{initial}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{inv.name || (lang === 'ar' ? 'بدون اسم' : 'No name')}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-500)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{inv.phone || ''}</div>
                        <div style={{ display: 'inline-block', marginTop: 4, padding: '2px 8px', borderRadius: 999, fontSize: 10, fontWeight: 700, color: '#FFFFFF', background: statusColor, letterSpacing: 0.4, textTransform: 'uppercase' }}>{statusLabel}</div>
                      </div>
                      <motion.button whileTap={{ scale: 0.92 }} onClick={() => shareToOne(inv)} style={{ width: 38, height: 38, borderRadius: 19, border: 'none', background: 'var(--coral-500)', color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} aria-label="share">
                        <IconShare />
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
        {showAddGuest && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { if (!guestBusy) setShowAddGuest(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(42,20,14,0.65)', backdropFilter: 'blur(10px)', zIndex: 240 }} />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: 480, margin: '0 auto', background: 'var(--cream-50)', borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: '90dvh', overflowY: 'auto', zIndex: 241, padding: '12px 18px 22px' }}>
              <div style={{ width: 44, height: 5, borderRadius: 3, background: 'var(--ink-300)', margin: '0 auto 14px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }}>{lang === 'ar' ? 'إضافة مدعوين' : 'Add guests'}</h3>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => { if (!guestBusy) setShowAddGuest(false); }} style={{ width: 36, height: 36, borderRadius: 18, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</motion.button>
              </div>
              {hasContactPicker && (
                <motion.button whileTap={{ scale: 0.96 }} onClick={pickFromContacts} style={{ width: '100%', padding: '14px', borderRadius: 14, border: '1.5px dashed var(--coral-500)', background: 'var(--coral-50)', color: 'var(--coral-700)', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', marginBottom: 14 }}>
                  📇 {lang === 'ar' ? 'اختر من جهات الاتصال' : 'Pick from contacts'}
                </motion.button>
              )}
              {!hasContactPicker && (
                <div style={{ fontSize: 11, color: 'var(--ink-500)', background: 'var(--peach-100)', padding: '10px 12px', borderRadius: 10, marginBottom: 12 }}>
                  {lang === 'ar' ? 'iOS لا يدعم اختيار جهات الاتصال من المتصفح. أضف يدويًا أدناه أو افتح هذه الصفحة على Android للاختيار من الدليل.' : "iOS Safari doesn't expose your contacts to web apps. Add manually below, or open this page in Android Chrome to pick from your contact list."}
                </div>
              )}
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 }}>{lang === 'ar' ? 'أضف يدويًا' : 'Add manually'}</div>
              <input className="byalah-input" placeholder={lang === 'ar' ? 'الاسم' : 'Name'} value={newGuestName} onChange={(e) => setNewGuestName(e.target.value)} style={{ width: '100%', marginBottom: 8 }} />
              <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr auto', gap: 8, marginBottom: 6 }}>
                <select value={newGuestDial} onChange={(e) => setNewGuestDial(e.target.value)} className="byalah-input" style={{ padding: '0 8px', fontFamily: 'inherit', fontSize: 14, background: '#FFFFFF', cursor: 'pointer' }}>
                  {GUEST_DIAL_CODES.map(d => (<option key={d.code} value={d.code}>{d.label}</option>))}
                </select>
                <input className="byalah-input" type="tel" inputMode="tel" placeholder="599961664" value={newGuestPhone} onChange={(e) => setNewGuestPhone(e.target.value)} />
                <motion.button whileTap={{ scale: 0.92 }} onClick={addPendingManually} style={{ padding: '0 14px', borderRadius: 12, border: 'none', background: 'var(--coral-500)', cursor: 'pointer', fontWeight: 700, color: '#FFFFFF', fontFamily: 'inherit' }}>+</motion.button>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-500)', marginBottom: 12 }}>
                {lang === 'ar' ? 'أدخل الرقم بدون مفتاح الدولة (مثال: 599961664). سنضيف المفتاح تلقائيًا.' : 'Enter the number without the country code (e.g. 599961664). We add the dial code for you.'}
              </div>
              {pendingGuests.length > 0 && (
                <div style={{ marginTop: 6, marginBottom: 14 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 }}>{lang === 'ar' ? 'سيُضاف' : 'Will be added'} ({pendingGuests.length})</div>
                  {pendingGuests.map((g, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#FFFFFF', borderRadius: 10, border: '1px solid var(--ink-100)', marginBottom: 6 }}>
                      <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.name || '(no name)'} <span style={{ color: 'var(--ink-500)' }}>{g.phone || ''}</span></div>
                      <motion.button whileTap={{ scale: 0.9 }} onClick={() => removePending(idx)} style={{ width: 28, height: 28, borderRadius: 14, background: 'var(--ink-100)', border: 'none', cursor: 'pointer', fontSize: 14 }}>×</motion.button>
                    </div>
                  ))}
                </div>
              )}
              {guestErr && <div className="byalah-error" style={{ marginTop: 6 }}>{guestErr}</div>}
              <motion.button whileTap={{ scale: 0.96 }} onClick={submitGuests} disabled={guestBusy || !pendingGuests.length} style={{ width: '100%', marginTop: 8, padding: '14px', borderRadius: 14, border: 'none', background: (guestBusy || !pendingGuests.length) ? 'var(--ink-300)' : 'var(--coral-500)', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: (guestBusy || !pendingGuests.length) ? 'not-allowed' : 'pointer', fontFamily: 'inherit', boxShadow: 'var(--sh-pop)' }}>
                {guestBusy ? '…' : (lang === 'ar' ? 'حفظ المدعوين' : ('Save ' + (pendingGuests.length ? pendingGuests.length + ' guest' + (pendingGuests.length > 1 ? 's' : '') : 'guests')))}
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
