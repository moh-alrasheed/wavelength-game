function Component({ api }) {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const submit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('auth/reset', { email });
      if (res && res.ok) { setSent(true); }
      else { setError((res && res.error) || 'Could not send reset email.'); }
    } catch (err) { setError((err && err.message) || 'Network error'); }
    setLoading(false);
  };

  return (
    <div className="byalah-shell">
      <form onSubmit={submit} style={{ padding: 24, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <button type="button" className="byalah-btn byalah-btn-ghost" style={{ width: 44, height: 44, borderRadius: 22, padding: 0, fontSize: 22, alignSelf: 'flex-start' }} onClick={() => history.back()}>‹</button>
        <div style={{ marginTop: 24, marginBottom: 28, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <TeaCupLogo size={64} />
          <h1 className="byalah-display" style={{ fontSize: 32, margin: '18px 0 4px', color: 'var(--ink-900)', letterSpacing: '-0.02em' }}>Reset your password</h1>
          <p style={{ color: 'var(--ink-500)', fontSize: 14, margin: 0, textAlign: 'center' }}>Enter your email and we’ll send you a reset link.</p>
        </div>
        {error && <div className="byalah-error">{error}</div>}
        {sent ? (
          <div className="byalah-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, marginBottom: 6 }}>✉</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Check your inbox</div>
            <p style={{ color: 'var(--ink-500)', fontSize: 14, margin: '0 0 16px' }}>If an account exists for <strong>{email}</strong>, a reset link is on its way.</p>
            <Button variant="secondary" onClick={() => nav('/signin')}>Back to sign in</Button>
          </div>
        ) : (
          <React.Fragment>
            <TextInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" autoFocus />
            <Button type="submit" onClick={submit} disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</Button>
            <div style={{ textAlign: 'center', marginTop: 18, fontSize: 14, color: 'var(--ink-500)' }}>
              Remembered it? <a className="byalah-link" onClick={() => nav('/signin')}>Sign in</a>
            </div>
          </React.Fragment>
        )}
      </form>
    </div>
  );
}
