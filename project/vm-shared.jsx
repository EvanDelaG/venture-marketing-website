
// ============================================================
// VENTURE MARKETING — Shared Components
// Logo, Nav, Footer, design tokens
// ============================================================

const VM = {
  colors: {
    ink:       '#1A1E26',
    inkMid:    '#5C6270',
    inkSoft:   '#949BA6',
    paper:     '#F8F6F2',
    paperDim:  '#EDE9E3',
    gold:      '#A08550',
  }
};

// ── Logo Mark (V-compass SVG) ─────────────────────────────────
// Faithful recreation of the approved Venture Marketing mark:
// • Compass ring with N / E / W elongated diamond spikes
// • Bold filled V inside the ring, clipped to the circle
// • Gold 4-pointed star at the V arm junction
function LogoMark({ size = 48, inkColor = '#1A1E26', goldColor = '#A08550' }) {
  // ViewBox 64 × 64. Circle: cx=32 cy=32 r=22.
  // V path clipped to circle. Star centred at (32, 26).
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Clip V to compass ring */}
        <clipPath id={`cc${size}`}>
          <circle cx="32" cy="32" r="21.5"/>
        </clipPath>
      </defs>

      {/* ── Compass ring ── */}
      <circle cx="32" cy="32" r="21.5" stroke={inkColor} strokeWidth="1.8" fill="none"/>

      {/* ── North spike — tall narrow diamond above the ring ── */}
      <path d="M32,1 L34.2,10 L32,12.5 L29.8,10 Z" fill={inkColor}/>

      {/* ── East spike ── */}
      <path d="M63,32 L53,29.8 L51,32 L53,34.2 Z" fill={inkColor}/>

      {/* ── West spike ── */}
      <path d="M1,32 L11,29.8 L13,32 L11,34.2 Z" fill={inkColor}/>

      {/* ── Bold V — clipped to circle ── */}
      <path
        d="M10,12 L32,55 L54,12 L45,12 L32,43 L19,12 Z"
        fill={inkColor}
        clipPath={`url(#cc${size})`}
      />

      {/* ── Gold 4-pointed star at V junction ── */}
      <path
        d="M32,17 L33.6,23.5 L39,25.5 L33.6,27.5 L32,34 L30.4,27.5 L25,25.5 L30.4,23.5 Z"
        fill={goldColor}
      />
    </svg>
  );
}

function Logo({ dark = true, size = 'md' }) {
  const inkColor = dark ? '#1A1E26' : '#F8F6F2';
  const markSize = size === 'sm' ? 36 : 46;
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'14px', textDecoration:'none' }}>
      <LogoMark size={markSize} inkColor={inkColor} goldColor="#A08550" />
      <div style={{ display:'flex', flexDirection:'column', gap:'4px', alignItems:'flex-start' }}>
        <span style={{
          fontFamily:"'Cormorant Garamond', serif",
          fontWeight: 600,
          fontSize: size === 'sm' ? '18px' : '22px',
          letterSpacing: '0.18em',
          color: inkColor,
          lineHeight: 1,
          textTransform: 'uppercase',
        }}>Venture</span>
        <span style={{
          fontFamily:"'Cormorant Garamond', serif",
          fontWeight: 400,
          fontSize: size === 'sm' ? '10px' : '12px',
          letterSpacing: '0.32em',
          color: inkColor,
          lineHeight: 1,
          textTransform: 'uppercase',
        }}>Marketing</span>
      </div>
    </div>
  );
}

// ── Label (section eyebrow) ──────────────────────────────────
function Label({ children, light = false }) {
  return (
    <span style={{
      fontFamily:"'DM Sans', sans-serif",
      fontWeight: 500,
      fontSize: '11px',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: light ? '#A08550' : '#A08550',
      display: 'block',
      marginBottom: '12px',
    }}>{children}</span>
  );
}

// ── Button ────────────────────────────────────────────────────
function Btn({ children, variant = 'primary', onClick, href, style: extra = {} }) {
  const base = {
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 400,
    fontSize: '14px',
    letterSpacing: '0.02em',
    padding: '13px 28px',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-block',
    textDecoration: 'none',
    transition: 'background 0.2s, color 0.2s, border-color 0.2s',
    lineHeight: 1,
    ...extra,
  };
  const styles = {
    primary:   { ...base, background: '#1A1E26', color: '#F8F6F2' },
    secondary: { ...base, background: 'transparent', color: '#1A1E26', border: '1px solid #1A1E26' },
    gold:      { ...base, background: '#A08550', color: '#F8F6F2' },
    ghost:     { ...base, background: 'transparent', color: '#F8F6F2', border: '1px solid rgba(248,246,242,0.4)' },
  };
  const s = styles[variant] || styles.primary;
  if (href) return <a href={href} style={s}>{children}</a>;
  return <button style={s} onClick={onClick}>{children}</button>;
}

// ── Divider ──────────────────────────────────────────────────
function Divider({ color = '#EDE9E3' }) {
  return <hr style={{ border:'none', borderTop:`1px solid ${color}`, margin:0 }} />;
}

// ── Nav ──────────────────────────────────────────────────────
function Nav({ current, navigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const links = [
    { id:'home',     label:'Home' },
    { id:'who',      label:'Who This Is For' },
    { id:'services', label:'Services' },
    { id:'blog',     label:'Insights' },
    { id:'contact',  label:'Contact' },
  ];
  return (
    <header style={{
      position:'sticky', top:0, zIndex:100,
      background:'#F8F6F2',
      borderBottom:'1px solid #EDE9E3',
    }}>
      <div style={{
        maxWidth:'1200px', margin:'0 auto',
        padding:'0 32px',
        height:'68px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
      }}>
        <button onClick={()=>navigate('home')} style={{ background:'none', border:'none', cursor:'pointer', padding:0 }}>
          <Logo dark={true} />
        </button>
        {/* Desktop links */}
        <nav style={{ display:'flex', gap:'36px', alignItems:'center' }} className="vm-desktop-nav">
          {links.filter(l=>l.id!=='home').map(link => (
            <button key={link.id} onClick={()=>navigate(link.id)} style={{
              background:'none', border:'none', cursor:'pointer',
              fontFamily:"'DM Sans', sans-serif",
              fontWeight: 400,
              fontSize:'14px',
              color: current === link.id ? '#1A1E26' : '#5C6270',
              letterSpacing:'0.01em',
              paddingBottom:'3px',
              borderBottom: current === link.id ? '1px solid #A08550' : '1px solid transparent',
              transition:'color 0.15s, border-color 0.15s',
            }}>{link.label}</button>
          ))}
          <Btn variant="primary" onClick={()=>navigate('contact')} style={{padding:'10px 22px', fontSize:'13px'}}>
            Book a Call
          </Btn>
        </nav>
        {/* Mobile hamburger */}
        <button onClick={()=>setMenuOpen(!menuOpen)} className="vm-mobile-nav" style={{
          background:'none', border:'none', cursor:'pointer',
          display:'none', padding:'4px',
          flexDirection:'column', gap:'5px',
        }}>
          {[0,1,2].map(i=>(
            <span key={i} style={{display:'block',width:'22px',height:'1.5px',background:'#1A1E26'}}/>
          ))}
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background:'#F8F6F2', borderTop:'1px solid #EDE9E3',
          padding:'16px 32px 24px',
        }}>
          {links.map(link=>(
            <button key={link.id} onClick={()=>{navigate(link.id);setMenuOpen(false);}} style={{
              display:'block', background:'none', border:'none', cursor:'pointer',
              fontFamily:"'DM Sans', sans-serif", fontSize:'15px',
              color: current===link.id ? '#1A1E26' : '#5C6270',
              padding:'10px 0', width:'100%', textAlign:'left',
              borderBottom:'1px solid #EDE9E3',
            }}>{link.label}</button>
          ))}
        </div>
      )}
    </header>
  );
}

// ── Footer ───────────────────────────────────────────────────
function Footer({ navigate }) {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background:'#1A1E26', color:'#F8F6F2', marginTop:'auto' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'64px 32px 40px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:'48px', marginBottom:'56px' }} className="vm-footer-grid">
          {/* Brand */}
          <div style={{ gridColumn:'span 2' }} className="vm-footer-brand">
            <Logo dark={false} />
            <p style={{ marginTop:'20px', color:'#949BA6', fontSize:'14px', lineHeight:1.7, maxWidth:'280px' }}>
              Clear expert guidance, delivered with calm assurance and practical support.
            </p>
          </div>
          {/* Links */}
          <div>
            <Label light>Navigate</Label>
            {[
              {id:'home',label:'Home'},
              {id:'who',label:'Who This Is For'},
              {id:'services',label:'Services'},
              {id:'blog',label:'Insights'},
              {id:'contact',label:'Contact'},
            ].map(l=>(
              <button key={l.id} onClick={()=>navigate(l.id)} style={{
                display:'block', background:'none', border:'none', cursor:'pointer',
                color:'#949BA6', fontSize:'14px', padding:'5px 0',
                fontFamily:"'DM Sans', sans-serif",
                transition:'color 0.15s',
                textAlign:'left',
              }}
              onMouseEnter={e=>e.currentTarget.style.color='#F8F6F2'}
              onMouseLeave={e=>e.currentTarget.style.color='#949BA6'}
              >{l.label}</button>
            ))}
          </div>
          <div>
            <Label light>Get in touch</Label>
            <button onClick={()=>navigate('contact')} style={{
              display:'block', background:'none', border:'none', cursor:'pointer',
              color:'#949BA6', fontSize:'14px', padding:'5px 0',
              fontFamily:"'DM Sans', sans-serif",
            }}>Book a call</button>
            <button onClick={()=>navigate('contact')} style={{
              display:'block', background:'none', border:'none', cursor:'pointer',
              color:'#949BA6', fontSize:'14px', padding:'5px 0',
              fontFamily:"'DM Sans', sans-serif",
            }}>Chat with us</button>
          </div>
        </div>
        <Divider color="rgba(148,155,166,0.2)" />
        <div style={{ paddingTop:'28px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
          <span style={{ color:'#949BA6', fontSize:'12px' }}>
            © {year} Venture Marketing. All rights reserved.
          </span>
          <span style={{ color:'#5C6270', fontSize:'12px' }}>
            Privacy Policy · Terms
          </span>
        </div>
      </div>
    </footer>
  );
}

// ── Page wrapper ─────────────────────────────────────────────
function Section({ children, bg = '#F8F6F2', style: extra = {} }) {
  return (
    <section style={{ background: bg, ...extra }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px' }}>
        {children}
      </div>
    </section>
  );
}

Object.assign(window, { VM, Logo, LogoMark, Label, Btn, Divider, Nav, Footer, Section });
