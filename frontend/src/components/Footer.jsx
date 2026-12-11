const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/videorewardsrwanda', color: '#1877f2', icon: 'f' },
  { name: 'X', href: 'https://twitter.com/videorewardsrw', color: '#000', icon: '𝕏' },
  { name: 'Instagram', href: 'https://www.instagram.com/videorewardsrwanda', color: '#e4405f', icon: '◎' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@videorewardsrwanda', color: '#010101', icon: '♪' },
  { name: 'YouTube', href: 'https://www.youtube.com/@videorewardsrwanda', color: '#ff0000', icon: '▶' },
  { name: 'WhatsApp', href: 'https://wa.me/250788000000', color: '#25d366', icon: 'WA' },
]

const Footer = () => (
  <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '1rem', marginTop: '2rem', fontSize: '0.8rem' }}>
    <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
      <span>© {new Date().getFullYear()} Video Rewards Rwanda. All rights reserved.</span>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {socials.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" title={s.name}
            style={{ width: '28px', height: '28px', borderRadius: '50%', background: s.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.7rem', textDecoration: 'none' }}>
            {s.icon}
          </a>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {['Privacy', 'Terms', 'Contact', 'Help'].map((l) => (
          <a key={l} href={`/${l.toLowerCase()}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{l}</a>
        ))}
      </div>
    </div>
  </footer>
)

export default Footer
