function Component({ globalState, setGlobalState }) {
  const [lang] = useLang(globalState, setGlobalState);
  const isAr = lang === 'ar';
  const STORAGE_KEY = 'byalah_dm_threads_v1';

  const MOCK_THREADS = React.useMemo(() => ([
    { id: 't1', name: isAr ? 'سارة العتيبي' : 'Sarah Al-Otaibi', color: '#F25D3D', online: true, unread: 2, messages: [
      { id: 'm1', fromMe: false, text: isAr ? 'وصلتني دعوتك لعيد ميلاد حمد 🎉' : 'Got your invite for Hamad\'s birthday 🎉', t: Date.now() - 3600000 * 26 },
      { id: 'm2', fromMe: true, text: isAr ? 'أتمنى أن أراك هناك!' : 'Yay! Can\'t wait to see you', t: Date.now() - 3600000 * 25 },
      { id: 'm3', fromMe: false, text: isAr ? 'هل أحضر شيئا؟' : 'Should I bring anything?', t: Date.now() - 60000 * 14 },
      { id: 'm4', fromMe: false, text: isAr ? 'فكرت في كيكة الشوكولاتة 🍰' : 'Maybe a chocolate cake 🍰', t: Date.now() - 60000 * 8 }
    ]},
    { id: 't2', name: isAr ? 'محمد الراشد' : 'Mohammed Al-Rasheed', color: '#7B3F6B', online: true, unread: 0, messages: [
      { id: 'm1', fromMe: true, text: isAr ? 'جهّزت البلايلست' : 'Finally finished the playlist', t: Date.now() - 3600000 * 5 },
      { id: 'm2', fromMe: false, text: isAr ? 'Yalla أرسلها!' : 'Yalla send it!', t: Date.now() - 3600000 * 4 },
      { id: 'm3', fromMe: true, text: '🎵 spotify.com/byalah-vibes', t: Date.now() - 3600000 * 3.9 },
      { id: 'm4', fromMe: false, text: isAr ? 'جبار 🔥' : 'Banger 🔥', t: Date.now() - 3600000 * 3.5 }
    ]},
    { id: 't3', name: isAr ? 'فاطمة الشيخ' : 'Fatima Al-Shaikh', color: '#8EC8B8', online: false, unread: 1, messages: [
      { id: 'm1', fromMe: false, text: isAr ? 'سأحضر بعض الحلويات' : 'I\'ll bring some sweets', t: Date.now() - 3600000 * 48 },
      { id: 'm2', fromMe: true, text: isAr ? 'تمام! ألف شكر' : 'Perfect, thank you!', t: Date.now() - 3600000 * 47 },
      { id: 'm3', fromMe: false, text: isAr ? 'كم عدد الضيوف؟' : 'How many guests are coming?', t: Date.now() - 3600000 * 3 }
    ]},
    { id: 't4', name: isAr ? 'خالد القحطاني' : 'Khalid Al-Qahtani', color: '#F5B84A', online: false, unread: 0, messages: [
      { id: 'm1', fromMe: false, text: isAr ? 'في أي ساعة ألحق؟' : 'What time should I arrive?', t: Date.now() - 3600000 * 72 },
      { id: 'm2', fromMe: true, text: isAr ? 'الدعوة تبدأ الساعة 8 مساءً' : 'Doors open at 8 pm', t: Date.now() - 3600000 * 71 },
      { id: 'm3', fromMe: false, text: isAr ? 'تمام أراك هناك' : 'Cool, see you there', t: Date.now() - 3600000 * 70 }
    ]},
    { id: 't5', name: isAr ? 'ليلى الهاشمي' : 'Layla Al-Hashimi', color: '#E89BA8', online: true, unread: 0, messages: [
      { id: 'm1', fromMe: false, text: isAr ? 'شكرا على الدعوة ❤️' : 'Thanks for the invite ❤️', t: Date.now() - 3600000 * 96 },
      { id: 'm2', fromMe: true, text: isAr ? 'وجودك يسعدنا' : 'Wouldn\'t be the same without you', t: Date.now() - 3600000 * 95 }
    ]},
    { id: 't6', name: isAr ? 'يارا المنصور' : 'Yara Al-Mansour', color: '#4E9D6C', online: false, unread: 0, messages: [
      { id: 'm1', fromMe: false, text: isAr ? 'هل تتوفر مواقف سيارات؟' : 'Is parking available?', t: Date.now() - 3600000 * 120 },
      { id: 'm2', fromMe: true, text: isAr ? 'نعم! في موقف عام بجانب المبنى' : 'Yes! Public garage right next door', t: Date.now() - 3600000 * 119 },
      { id: 'm3', fromMe: false, text: isAr ? 'ممتاز شكرا' : 'Perfect, thanks', t: Date.now() - 3600000 * 118 }
    ]}
  ]), [isAr]);

  const loadStored = () => { try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) return JSON.parse(raw); } catch (e) {} return null; };
  const [threads, setThreads] = React.useState(() => loadStored() || MOCK_THREADS);
  const [selectedId, setSelectedId] = React.useState(null);
  const [draft, setDraft] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef(null);
  const inputRef = React.useRef(null);

  React.useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(threads)); } catch (e) {} }, [threads]);

  const selected = selectedId ? threads.find(t => t.id === selectedId) : null;

  React.useEffect(() => {
    if (selected && scrollRef.current) {
      requestAnimationFrame(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; });
    }
  }, [selectedId, selected && selected.messages.length, isTyping]);

  const openThread = (id) => { setSelectedId(id); setThreads(prev => prev.map(t => t.id === id ? { ...t, unread: 0 } : t)); };
  const closeThread = () => { setSelectedId(null); setDraft(''); };

  const sendMessage = () => {
    const text = draft.trim();
    if (!text || !selected) return;
    const newMsg = { id: 'm' + Date.now(), fromMe: true, text, t: Date.now() };
    const tid = selected.id;
    setThreads(prev => prev.map(th => th.id === tid ? { ...th, messages: [...th.messages, newMsg] } : th));
    setDraft('');
    if (inputRef.current) { inputRef.current.style.height = 'auto'; }
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const replies = isAr ? ['تمام! 👍','أراك قريبا','جميل!','ممتاز ✨','شكرا ❤️','رائع!'] : ['Sounds good 👍','See you soon!','Love it!','Perfect ✨','Thanks ❤️','Awesome!'];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        const replyMsg = { id: 'm' + Date.now() + 'r', fromMe: false, text: reply, t: Date.now() };
        setThreads(prev => prev.map(th => th.id === tid ? { ...th, messages: [...th.messages, replyMsg] } : th));
        setIsTyping(false);
      }, 1400 + Math.random() * 800);
    }, 600);
  };

  const fmtTime = (t) => {
    const d = new Date(t); const diff = Date.now() - t;
    if (diff < 60000) return isAr ? 'الآن' : 'now';
    if (diff < 3600000) return Math.floor(diff / 60000) + (isAr ? 'د' : 'm');
    if (diff < 86400000) return d.toLocaleTimeString(isAr ? 'ar' : 'en-US', { hour: 'numeric', minute: '2-digit' });
    if (diff < 604800000) return d.toLocaleDateString(isAr ? 'ar' : 'en-US', { weekday: 'short' });
    return d.toLocaleDateString(isAr ? 'ar' : 'en-US', { month: 'short', day: 'numeric' });
  };
  const fmtDay = (t) => {
    const d = new Date(t); const today = new Date(); const yest = new Date(today.getTime() - 86400000);
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    if (same(d, today)) return isAr ? 'اليوم' : 'Today';
    if (same(d, yest)) return isAr ? 'أمس' : 'Yesterday';
    return d.toLocaleDateString(isAr ? 'ar' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };
  const initialsOf = (n) => (n || '?').split(' ').map(s => s[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();

  const sortedThreads = [...threads].sort((a, b) => {
    const at = a.messages.length ? a.messages[a.messages.length - 1].t : 0;
    const bt = b.messages.length ? b.messages[b.messages.length - 1].t : 0;
    return bt - at;
  });
  const totalUnread = threads.reduce((s, t) => s + (t.unread || 0), 0);

  if (selected) {
    const grouped = []; let lastDay = null;
    selected.messages.forEach(m => {
      const d = new Date(m.t); const k = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
      if (k !== lastDay) { grouped.push({ divider: m.t }); lastDay = k; }
      grouped.push({ msg: m });
    });
    return (
      <motion.div className="byalah-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div className="byalah-dm-thread-header">
          <button className="byalah-dm-back-btn" onClick={closeThread} aria-label="Back"><IconBack /></button>
          <div className="byalah-dm-avatar" style={{ background: selected.color, width: 44, height: 44, fontSize: 16 }}>
            {initialsOf(selected.name)}
            {selected.online && <div className="byalah-dm-online" style={{ width: 11, height: 11 }} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'var(--f-display)' }}>{selected.name}</div>
            <div style={{ fontSize: 12, color: selected.online ? 'var(--success)' : 'var(--ink-500)' }}>{selected.online ? (isAr ? 'متصل الآن' : 'Active now') : (isAr ? 'غير متصل' : 'Offline')}</div>
          </div>
        </div>
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '12px 14px 90px', display: 'flex', flexDirection: 'column', gap: 0 }}>
          {grouped.map((it, i) => {
            if (it.divider) return <div key={'d' + i} className="byalah-dm-day-divider">{fmtDay(it.divider)}</div>;
            const m = it.msg;
            return (
              <motion.div key={m.id} className={'byalah-dm-bubble-row ' + (m.fromMe ? 'me' : 'them')} initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 360, damping: 26 }} style={{ alignItems: m.fromMe ? 'flex-end' : 'flex-start' }}>
                <div className={'byalah-dm-bubble ' + (m.fromMe ? 'me' : 'them')}>{m.text}</div>
                <div className="ts">{new Date(m.t).toLocaleTimeString(isAr ? 'ar' : 'en-US', { hour: 'numeric', minute: '2-digit' })}</div>
              </motion.div>
            );
          })}
          {isTyping && (<motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="byalah-dm-typing"><span /><span /><span /></motion.div>)}
        </div>
        <div className="byalah-dm-input-bar">
          <textarea ref={inputRef} value={draft} onChange={(e) => { setDraft(e.target.value); const el = e.target; el.style.height = 'auto'; el.style.height = Math.min(120, el.scrollHeight) + 'px'; }} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} placeholder={isAr ? 'اكتب رسالة...' : 'Type a message...'} className="byalah-dm-input-field" rows={1} dir="auto" />
          <button className="byalah-dm-send-btn" onClick={sendMessage} disabled={!draft.trim()} aria-label="Send"><IconSend /></button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="byalah-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <div style={{ padding: '22px 16px 140px' }}>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={springGentle} style={{ marginBottom: 18, padding: '0 4px' }}>
          <h1 className="byalah-display-bold" style={{ fontSize: 36, margin: 0, letterSpacing: '-0.03em', color: '#2A140E' }}>{isAr ? 'الرسائل' : 'Messages'}</h1>
          <p style={{ color: '#5A3A31', fontSize: 14, margin: '4px 0 0' }}>{totalUnread > 0 ? (isAr ? totalUnread + ' غير مقروءة' : totalUnread + ' unread') : (isAr ? 'لا توجد رسائل جديدة' : 'All caught up')}</p>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {sortedThreads.map((th, i) => {
            const last = th.messages[th.messages.length - 1];
            const lastFromMe = last && last.fromMe;
            return (
              <motion.div key={th.id} className="byalah-dm-row" onClick={() => openThread(th.id)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, ...springGentle }} whileTap={{ scale: 0.98 }}>
                <div className="byalah-dm-avatar" style={{ background: th.color }}>
                  {initialsOf(th.name)}
                  {th.online && <div className="byalah-dm-online" />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'var(--f-display)' }}>{th.name}</div>
                    <div className="byalah-dm-time">{last ? fmtTime(last.t) : ''}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 2 }}>
                    <div className={'byalah-dm-snippet' + (th.unread ? ' unread' : '')}>{lastFromMe ? (isAr ? 'أنت: ' : 'You: ') : ''}{last ? last.text : ''}</div>
                    {th.unread > 0 && <div className="byalah-dm-unread-pill">{th.unread}</div>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <TabBar active="messages" />
    </motion.div>
  );
}
