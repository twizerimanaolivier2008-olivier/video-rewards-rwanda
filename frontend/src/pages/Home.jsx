import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useEffect, useState } from 'react'
import api from '../utils/api'

const Home = () => {
  const { isAuthenticated } = useAuth()
  const [topVideos, setTopVideos] = useState([])
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    api.get('/videos').then((r) => {
      const list = Array.isArray(r.data) ? r.data : r.data?.videos || []
      setTopVideos(list.slice(0, 6))
    }).catch(() => {})
  }, [])

  const stats = [
    { label: 'Active Users', value: '12,500+' },
    { label: 'Videos Watched', value: '1.2M+' },
    { label: 'Paid Out (RWF)', value: '45M+' },
    { label: 'Referral Rewards', value: '3.8M+' },
  ]

  const features = [
    { icon: '🎬', title: 'Watch Videos', desc: 'Browse curated videos across categories and watch at your own pace.' },
    { icon: '💰', title: 'Earn Rewards', desc: 'Earn points for every completed video, converted to real money.' },
    { icon: '🏦', title: 'Withdraw Cash', desc: 'Cash out to MTN MoMo or Airtel Money, min 2,000 RWF.' },
    { icon: '👥', title: 'Refer & Earn', desc: 'Level 1: 10% (475 RWF + 50 pts), Level 2: 5% bonus.' },
    { icon: '📊', title: 'Dashboard', desc: 'Track earnings, balance, history and referral stats in real time.' },
    { icon: '🛡️', title: 'Secure Auth', desc: 'JWT auth, bcrypt passwords, CORS-protected API.' },
  ]

  const steps = [
    { n: '01', title: 'Create Account', desc: 'Sign up with email/phone in seconds.' },
    { n: '02', title: 'Verify & Pay', desc: 'Complete 4,750 RWF Premium registration.' },
    { n: '03', title: 'Watch Videos', desc: 'Browse categories and watch videos you enjoy.' },
    { n: '04', title: 'Earn Points', desc: 'Collect points for each video completed.' },
    { n: '05', title: 'Get Paid', desc: 'Withdraw earnings to mobile money.' },
  ]

  const faqs = [
    { q: 'How do I earn?', a: 'Watch videos to completion; points are credited automatically.' },
    { q: 'Minimum withdrawal?', a: '2,000 RWF to MTN MoMo or Airtel Money.' },
    { q: 'Registration fee?', a: '4,750 RWF one-time for Premium access.' },
    { q: 'Referral rewards?', a: '10% Level-1 (475 RWF + 50 pts) and 5% Level-2.' },
  ]

  const S = {
    page: { fontFamily: 'system-ui, -apple-system, sans-serif', color: '#1f2937' },
    hero: { background: 'linear-gradient(135deg,#064e3b 0%,#15803d 50%,#166534 100%)', color: '#fff', padding: '100px 1.5rem 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' },
    heroTitle: { fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 },
    heroSub: { fontSize: '1.2rem', opacity: 0.9, maxWidth: '640px', margin: '0 auto 2rem' },
    cta: { display: 'inline-block', background: '#fff', color: '#15803d', padding: '14px 36px', borderRadius: '10px', fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,.2)' },
    cta2: { display: 'inline-block', background: 'transparent', color: '#fff', border: '2px solid #fff', padding: '12px 32px', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', marginLeft: '1rem' },
    section: { padding: '80px 1.5rem' },
    title: { textAlign: 'center', fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem', color: '#111827' },
    sub: { textAlign: 'center', color: '#6b7280', marginBottom: '3rem', fontSize: '1.05rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto' },
    card: { background: '#fff', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 16px rgba(0,0,0,.06)', border: '1px solid #f3f4f6', transition: 'transform .2s,box-shadow .2s' },
    icon: { fontSize: '2.5rem', marginBottom: '1rem' },
    cardTitle: { fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#111827' },
    cardDesc: { color: '#6b7280', lineHeight: 1.6, fontSize: '0.95rem' },
    statsBar: { background: '#fff', padding: '2rem 1.5rem', boxShadow: '0 -4px 20px rgba(0,0,0,.05)' },
    stat: { textAlign: 'center' },
    statVal: { fontSize: '2rem', fontWeight: 800, color: '#15803d' },
    statLab: { color: '#6b7280', fontSize: '0.9rem' },
  }

  return (
    <div style={S.page}>
      <section style={S.hero}>
        <h1 style={S.heroTitle}>Turn Your Time Into Money</h1>
        <p style={S.heroSub}>
          Watch videos, earn points, and get paid directly to your mobile money. Join thousands of Rwandans already earning every day.
        </p>
        <div>
          <Link to={isAuthenticated ? '/dashboard' : '/register'} style={S.cta}>
            {isAuthenticated ? 'Go to Dashboard' : 'Get Started Free'}
          </Link>
          <Link to="/videos" style={S.cta2}>Browse Videos</Link>
        </div>
      </section>

      <section style={S.statsBar}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '1.5rem' }}>
          {stats.map((s) => (
            <div key={s.label} style={S.stat}>
              <div style={S.statVal}>{s.value}</div>
              <div style={S.statLab}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={S.section}>
        <h2 style={S.title}>Powerful Features</h2>
        <p style={S.sub}>Everything you need to earn, track and cash out.</p>
        <div style={S.grid}>
          {features.map((f) => (
            <div key={f.title} style={S.card}>
              <div style={S.icon}>{f.icon}</div>
              <h3 style={S.cardTitle}>{f.title}</h3>
              <p style={S.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...S.section, background: '#f9fafb' }}>
        <h2 style={S.title}>How It Works</h2>
        <p style={S.sub}>Five simple steps to your first payout.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '1200px', margin: '0 auto' }}>
          {steps.map((s) => (
            <div key={s.n} style={{ ...S.card, flex: '1 1 180px', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#15803d', marginBottom: '0.5rem' }}>{s.n}</div>
              <h3 style={S.cardTitle}>{s.title}</h3>
              <p style={S.cardDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={S.section}>
        <h2 style={S.title}>Full Web Instructions</h2>
        <p style={S.sub}>Complete guide to using Video Rewards Rwanda.</p>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1rem' }}>
          {[
            'Register: Create an account with email/phone and optional referral code.',
            'Verify & Pay: Complete 4,750 RWF Premium registration.',
            'Browse Videos: Open Videos page and filter by category.',
            'Watch to Completion: Play a video fully to earn points automatically.',
            'Track Earnings: Visit Dashboard for points, balance and history.',
            'Refer Friends: Share your code; earn 10% Level-1 and 5% Level-2.',
            'Withdraw: Request payouts (min 2,000 RWF) to MTN MoMo or Airtel Money.',
            'Admin: Manage users, videos, withdrawals from Admin Dashboard.',
            'Profile: Update avatar, phone and payment details anytime.',
            'Support: Contact support@videorewards.rw or WhatsApp for help.',
            'Security: JWT auth, bcrypt passwords, parameterized queries.',
            'Notifications: Stay updated via social channels and newsletter.',
          ].map((txt, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: '12px', padding: '1rem 1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)', borderLeft: '4px solid #15803d', color: '#374151', lineHeight: 1.6 }}>
              <strong style={{ color: '#15803d' }}>Step {i + 1}:</strong> {txt.split(':')[1] || txt}
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...S.section, background: '#f9fafb' }}>
        <h2 style={S.title}>Most Viewed Videos</h2>
        <p style={S.sub}>Trending content the community loves.</p>
        <div style={S.grid}>
          {topVideos.length === 0 && <p style={{ textAlign: 'center', color: '#6b7280', gridColumn: '1/-1' }}>Loading videos...</p>}
          {topVideos.map((v, i) => (
            <div
              key={v.id || i}
              style={{ ...S.card, transform: hovered === i ? 'translateY(-6px)' : 'none', boxShadow: hovered === i ? '0 12px 28px rgba(0,0,0,.12)' : S.card.boxShadow }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={{ height: '140px', borderRadius: '10px', background: 'linear-gradient(135deg,#bbf7d0,#15803d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', marginBottom: '1rem' }}>▶</div>
              <h3 style={S.cardTitle}>{v.title || 'Video'}</h3>
              <p style={S.cardDesc}>{v.description || 'Watch and earn points.'}</p>
              <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#6b7280' }}>
                <span>👁 {v.views || 0}</span>
                <span>⭐ {v.points || 0} pts</span>
              </div>
              <Link to={`/videos/${v.id}`} style={{ display: 'inline-block', marginTop: '0.75rem', color: '#15803d', fontWeight: 600, textDecoration: 'none' }}>Watch →</Link>
            </div>
          ))}
        </div>
      </section>

      <section style={S.section}>
        <h2 style={S.title}>Partner & Company Advertising</h2>
        <p style={S.sub}>Brands promoting their products on our platform.</p>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1rem' }}>
          {['MTN Rwanda', 'Airtel Rwanda', 'BK Group', 'Equity Bank', 'I&M Bank', 'Canal+', 'Azam TV', 'RwandaAir'].map((b) => (
            <div key={b} style={{ background: '#fff', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,.05)', fontWeight: 700, color: '#15803d', border: '1px solid #e5e7eb' }}>
              {b}
            </div>
          ))}
        </div>
      </section>

      <section style={S.section}>
        <h2 style={S.title}>Admin & Management</h2>
        <p style={S.sub}>Powerful tools for platform administrators.</p>
        <div style={S.grid}>
          {[
            { icon: '👥', title: 'User Management', desc: 'View, search and manage all registered users.' },
            { icon: '🎬', title: 'Video Management', desc: 'Create, edit, delete videos and categories.' },
            { icon: '🏦', title: 'Withdrawal Processing', desc: 'Approve or reject withdrawal requests.' },
            { icon: '📊', title: 'Platform Stats', desc: 'Monitor users, earnings and activity metrics.' },
            { icon: '🔐', title: 'Role-Based Access', desc: 'Secure admin routes with JWT & admin middleware.' },
            { icon: '⚙️', title: 'Content Control', desc: 'Moderate and curate platform content.' },
          ].map((f) => (
            <div key={f.title} style={S.card}>
              <div style={S.icon}>{f.icon}</div>
              <h3 style={S.cardTitle}>{f.title}</h3>
              <p style={S.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...S.section, background: '#f9fafb' }}>
        <h2 style={S.title}>What Users Say</h2>
        <p style={S.sub}>Real feedback from our community.</p>
        <div style={S.grid}>
          {[
            { name: 'Aline U.', text: 'I earn weekly just by watching videos. Payouts are fast!' },
            { name: 'Eric M.', text: 'Referral program is amazing. My friends joined too.' },
            { name: 'Grace K.', text: 'Simple to use and payments via MoMo are reliable.' },
          ].map((t) => (
            <div key={t.name} style={S.card}>
              <p style={{ ...S.cardDesc, fontStyle: 'italic' }}>"{t.text}"</p>
              <h4 style={{ marginTop: '1rem', color: '#15803d' }}>— {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...S.section, background: '#f9fafb' }}>
        <h2 style={S.title}>Frequently Asked Questions</h2>
        <p style={S.sub}>Quick answers to common questions.</p>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          {faqs.map((f) => (
            <div key={f.q} style={{ background: '#fff', borderRadius: '12px', padding: '1.25rem 1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
              <h4 style={{ margin: '0 0 0.4rem', color: '#111827' }}>{f.q}</h4>
              <p style={{ margin: 0, color: '#6b7280' }}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'linear-gradient(135deg,#15803d,#064e3b)', color: '#fff', padding: '70px 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Ready to Start Earning?</h2>
        <p style={{ opacity: 0.9, marginBottom: '2rem', fontSize: '1.1rem' }}>Join now and start watching videos to earn real money.</p>
        <Link to={isAuthenticated ? '/dashboard' : '/register'} style={{ display: 'inline-block', background: '#fff', color: '#15803d', padding: '14px 36px', borderRadius: '10px', fontWeight: 700, textDecoration: 'none' }}>
          {isAuthenticated ? 'Go to Dashboard' : 'Create Free Account'}
        </Link>
      </section>
    </div>
  )
}

export default Home
