function Component({ data, routeParams, globalState, api }) {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    if (!globalState.user) { window.location.hash = '#/signin'; }
  }, [globalState.user]);

  if (!data || !data.found) {
    return (
      <div className="byalah-shell">
        <div style={{ padding: 24, textAlign: 'center', marginTop: 80 }}>
          <p style={{ color: 'var(--ink-500)' }}>Gathering not found.</p>
        </div>
      </div>
    );
  }

  if (!data.is_host) {
    return (
      <div className="byalah-shell">
        <div style={{ padding: 24, textAlign: 'center', marginTop: 80 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🔒</div>
          <p style={{ color: 'var(--ink-900)', fontWeight: 700, margin: '0 0 4px' }}>Only the host can manage this gathering</p>
          <Button variant="secondary" onClick={() => history.back()}>Go back</Button>
        </div>
      </div>
    );
  }

  const clone = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('events/' + routeParams.id + '/clone', {});
      if (res.ok) { window.location.hash = '#/event/' + res.event_id; }
      else setError(res.error || 'Failed to clone');
    } catch (e) { setError(e.message); }
    setLoading(false);
  };

  const del = async () => {
    if (!window.confirm('Permanently delete this gathering? Guests will lose access.')) return;
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('events/' + routeParams.id + '/delete', {});
      if (res.ok) { window.location.hash = '#/home'; }
      else setError(res.error || 'Failed to delete');
    } catch (e) { setError(e.message); }
    setLoading(false);
  };

  const rows = [
    { icon: '♔', label: 'Manage hosts', sub: 'Add co-hosts, transfer ownership' },
    { icon: '◉', label: 'RSVP options', sub: 'Going / Maybe / Can’t go' },
    { icon: '?', label: 'Questionnaire', sub: 'Ask guests a question', badge: 'Off' },
    { icon: '⊕', label: 'Audience', sub: data.is_public ? 'Public gathering' : 'Private', badge: data.is_public ? 'Public' : 'Private' },
    { icon: '◐', label: 'Display & privacy', sub: 'Who can see guest list' },
    { icon: '□', label: 'Photo album', sub: 'Capture memories together' },
    { icon: '⏰', label: 'Auto-reminders', sub: '24h and 1h before', badge: 'On' },
  ];
  const hostTools = [
    { icon: '⧉', label: 'Clone gathering', onClick: clone, sub: 'Make a copy to reschedule' },
    { icon: '▩', label: 'Make flyer', sub: 'Shareable image (coming soon)' },
  ];

  return (
    <div className="byalah-shell">
      <div style={{ padding: '22px 20px 120px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
          <button className="byalah-btn byalah-btn-ghost" style={{ width: 40, height: 40, borderRadius: 20, padding: 0, fontSize: 22, flex: 'none' }} onClick={() => nav('/event/' + routeParams.id)}>‹</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1.4 }}>Manage</div>
            <h1 className="byalah-display" style={{ fontSize: 22, fontWeight: 700, margin: 0, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>{data.name}</h1>
          </div>
        </div>

        {error && <div className="byalah-error">{error}</div>}

        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1.4, margin: '0 4px 8px' }}>General</div>
        <div style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 'var(--r-lg)', overflow: 'hidden', marginBottom: 16, boxShadow: 'var(--sh-sm)' }}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderBottom: i < rows.length - 1 ? '1px solid var(--ink-100)' : 'none', cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{r.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>{r.label}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{r.sub}</div>
              </div>
              {r.badge && <div style={{ fontSize: 11, padding: '4px 10px', borderRadius: 999, fontWeight: 700, background: r.badge === 'On' || r.badge === 'Public' ? 'var(--coral-100)' : 'var(--cream-200)', color: r.badge === 'On' || r.badge === 'Public' ? 'var(--coral-700)' : 'var(--ink-700)' }}>{r.badge}</div>}
              <div style={{ color: 'var(--ink-300)', fontSize: 18 }}>›</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-500)', textTransform: 'uppercase', letterSpacing: 1.4, margin: '0 4px 8px' }}>Host tools</div>
        <div style={{ background: '#FFFFFF', border: '1px solid var(--ink-100)', borderRadius: 'var(--r-lg)', overflow: 'hidden', marginBottom: 16, boxShadow: 'var(--sh-sm)' }}>
          {hostTools.map((r, i) => (
            <div key={i} onClick={r.onClick} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, borderBottom: i < hostTools.length - 1 ? '1px solid var(--ink-100)' : 'none', cursor: r.onClick ? 'pointer' : 'default' }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--coral-50)', color: 'var(--coral-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{r.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>{r.label}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{r.sub}</div>
              </div>
              <div style={{ color: 'var(--ink-300)', fontSize: 18 }}>›</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(212,63,63,0.05)', border: '1px solid rgba(212,63,63,0.25)', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
          <div onClick={del} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, cursor: 'pointer' }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(212,63,63,0.12)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🗑</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--danger)' }}>{loading ? 'Deleting…' : 'Delete gathering'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
