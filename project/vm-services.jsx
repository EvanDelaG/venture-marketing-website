
// ============================================================
// VENTURE MARKETING — Services page
// ============================================================

function ServicesPage({ navigate }) {
  const services = [
    {
      num: '01',
      title: 'Brand Foundations',
      tagline: 'Establish who you are and how to communicate it.',
      intro: 'The first step in the Venture Marketing process is getting clear on brand identity, positioning, and voice. Every strategic and creative decision that follows is built on this foundation. Without it, marketing activity lacks direction.',
      includes: [
        'Brand archetype and personality mapping',
        'Positioning and strategic direction',
        'Tone of voice strategy and language guidelines',
        'Brand style guide covering colour, typography, and usage rules',
        'Naming and messaging framework',
      ],
      outcome: 'A clear, documented brand foundation your team can use to make consistent decisions — from website copy to client proposals.',
      duration: 'Typically 2–4 weeks',
      ideal: 'New businesses, rebrands, or any organisation without a documented brand foundation.',
    },
    {
      num: '02',
      title: 'Digital Presence',
      tagline: 'A structured, SEO-optimised website built from your foundations.',
      intro: 'Step two takes your brand foundation and builds it into a clear, fast, and well-structured digital presence. The site is designed to guide visitors through your thinking, answer the right questions, and earn trust — with both people and AI search systems.',
      includes: [
        'Website strategy, information architecture, and copy',
        'SEO structure aligned to search intent and AI Overviews best practices',
        'Structured data and schema markup for rich results',
        'Content hierarchy designed for readability and scannability',
        'Performance optimisation and mobile-first build',
        'AI indexing guidance so systems can prioritise your key content',
      ],
      outcome: 'A professional website that works as a reliable, structured platform for your marketing — not just a digital brochure.',
      duration: 'Typically 4–8 weeks',
      ideal: 'Businesses launching, relaunching, or rebuilding their digital presence on a clear strategic foundation.',
    },
    {
      num: '03',
      title: 'Living Brand',
      tagline: 'Ongoing guidance, content, and AI-enabled support.',
      intro: 'Step three is the ongoing relationship — where the brand stays active, informed, and aligned as your business evolves. Support continues beyond diagnosis so clients feel momentum, not abandonment. The technology enabling this step stays in the background; what you experience is simplicity and dependable outcomes.',
      includes: [
        'Monthly strategic review and priority setting',
        'Content production aligned to brand and SEO foundations',
        'AI-enabled marketing support (kept backstage — you experience the outcomes)',
        'Performance reporting in plain language',
        'Iterative improvement of website, content, and messaging',
        'Direct access to expert guidance when decisions need to be made',
      ],
      outcome: 'A marketing function that keeps moving, stays consistent, and builds on a clear foundation — without the overhead of a traditional agency retainer.',
      duration: 'Ongoing monthly engagement',
      ideal: 'Businesses that have completed Brand Foundations and Digital Presence, or organisations with existing assets that need active guidance and support.',
    },
  ];

  return (
    <main>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26', color:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px 80px' }}>
          <Label light>Services</Label>
          <h1 style={{
            fontFamily:"'Cormorant Garamond', serif",
            fontWeight:300,
            fontSize:'clamp(36px, 4.5vw, 58px)',
            lineHeight:1.1,
            letterSpacing:'-0.02em',
            color:'#F8F6F2',
            maxWidth:'680px',
            margin:'0 0 24px',
          }}>
            A structured process where each step builds on the last.
          </h1>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', lineHeight:1.75, color:'#949BA6', maxWidth:'520px', margin:0 }}>
            The Venture Marketing framework is designed as a logical sequence. You do not need to start at the beginning if you already have foundations in place — but each step creates a stronger base for the next.
          </p>
        </div>
      </section>

      {/* ── Step nav strip ───────────────────────────────────── */}
      <section style={{ background:'#EDE9E3', borderBottom:'1px solid #D4D0C9' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'0 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)' }}>
            {services.map((s, i) => (
              <div key={s.num} style={{
                padding:'24px 0',
                borderRight: i < services.length - 1 ? '1px solid #D4D0C9' : 'none',
                paddingRight: i < services.length - 1 ? '32px' : 0,
                paddingLeft: i > 0 ? '32px' : 0,
              }}>
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', display:'block', marginBottom:'4px' }}>{s.num}</span>
                <span style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'18px', color:'#1A1E26' }}>{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services detail ──────────────────────────────────── */}
      {services.map((s, i) => (
        <section key={s.num} style={{ background: i % 2 === 0 ? '#F8F6F2' : '#EDE9E3' }}>
          <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:'64px', alignItems:'start' }} className="vm-2col">
              {/* Left */}
              <div>
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', display:'block', marginBottom:'12px' }}>{s.num}</span>
                <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'34px', color:'#1A1E26', margin:'0 0 10px', letterSpacing:'-0.01em', lineHeight:1.15 }}>{s.title}</h2>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', margin:'0 0 28px', lineHeight:1.65, fontStyle:'italic' }}>{s.tagline}</p>
                <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'28px' }}>
                  <div style={{ display:'flex', gap:'10px', alignItems:'flex-start' }}>
                    <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#949BA6', letterSpacing:'0.1em', textTransform:'uppercase', flexShrink:0, paddingTop:'1px' }}>Timeline</span>
                    <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270' }}>{s.duration}</span>
                  </div>
                </div>
                <Btn variant="primary" onClick={()=>navigate('contact')}>Enquire about this step</Btn>
              </div>
              {/* Right */}
              <div>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#1A1E26', lineHeight:1.75, margin:'0 0 36px' }}>{s.intro}</p>

                <div style={{ marginBottom:'36px' }}>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#949BA6', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'16px' }}>What's included</div>
                  <ul style={{ margin:0, padding:0, listStyle:'none', display:'flex', flexDirection:'column', gap:'10px' }}>
                    {s.includes.map((item, j) => (
                      <li key={j} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
                        <span style={{ color:'#A08550', flexShrink:0, marginTop:'5px', fontSize:'10px' }}>◆</span>
                        <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.65 }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: i % 2 === 0 ? '#EDE9E3' : '#F8F6F2', padding:'24px 28px', borderLeft:'2px solid #A08550' }}>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'10px' }}>Outcome</div>
                  <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#1A1E26', lineHeight:1.7, margin:0 }}>{s.outcome}</p>
                </div>

                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color:'#949BA6', marginTop:'20px', lineHeight:1.6 }}>
                  <strong style={{fontWeight:500, color:'#5C6270'}}>Ideal for: </strong>{s.ideal}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section style={{ background:'#A08550' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'32px' }}>
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(22px, 2.5vw, 32px)', color:'#F8F6F2', margin:'0 0 10px', letterSpacing:'-0.01em' }}>
              Not sure which step is right for you?
            </h2>
            <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'rgba(248,246,242,0.8)', margin:0, lineHeight:1.6 }}>
              We can help you work out where to start. Book a call and we will make the next step clear.
            </p>
          </div>
          <div style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>
            <Btn variant="primary" onClick={()=>navigate('contact')}>Book a Call</Btn>
            <Btn variant="ghost" onClick={()=>navigate('contact')}>Chat with Us</Btn>
          </div>
        </div>
      </section>

    </main>
  );
}

Object.assign(window, { ServicesPage });
