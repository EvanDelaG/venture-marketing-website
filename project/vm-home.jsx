
// ============================================================
// VENTURE MARKETING — Homepage
// ============================================================

function HomePage({ navigate }) {
  const steps = [
    {
      num: '01',
      title: 'Brand Foundations',
      body: 'Establish who you are, what you stand for, and how to communicate it. Archetype, tone of voice, and positioning — all built on a clear strategic base.',
      cta: 'Learn more',
    },
    {
      num: '02',
      title: 'Digital Presence',
      body: 'A structured, SEO-optimised website built from your foundations. Clear messaging, fast performance, and content structured for both people and AI systems.',
      cta: 'Learn more',
    },
    {
      num: '03',
      title: 'Living Brand',
      body: 'Ongoing guidance, content, and AI-enabled support that keeps your marketing moving — without the overhead of a traditional agency relationship.',
      cta: 'Learn more',
    },
  ];

  const audiences = [
    { label: 'Business owners', desc: 'You know marketing needs attention but are not sure where to start or what to prioritise.' },
    { label: 'Marketing coordinators', desc: 'You need stronger strategic direction and outside clarity to support the work you are already doing.' },
    { label: 'Lean teams', desc: 'You have limited time and budget, and need a process-led partner who keeps complexity in the background.' },
  ];

  return (
    <main>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26', color:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'120px 32px 96px' }}>
          <Label light>A three-step marketing framework</Label>
          <h1 style={{
            fontFamily:"'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize:'clamp(42px, 5.5vw, 68px)',
            lineHeight: 1.1,
            letterSpacing:'-0.02em',
            color:'#F8F6F2',
            maxWidth:'760px',
            margin:'0 0 28px',
          }}>
            Get clear on what your<br/>marketing needs next.
          </h1>
          <p style={{
            fontFamily:"'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize:'17px',
            lineHeight: 1.75,
            color:'#949BA6',
            maxWidth:'520px',
            margin:'0 0 44px',
          }}>
            Venture Marketing helps growing businesses make sense of marketing through calm expert guidance, a clear process, and supportive delivery that keeps complexity in the background.
          </p>
          <div style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>
            <Btn variant="gold" onClick={()=>navigate('contact')}>Book a Call</Btn>
            <Btn variant="ghost" onClick={()=>navigate('contact')}>Chat with Us</Btn>
          </div>
        </div>
      </section>

      {/* ── Process intro ─────────────────────────────────────── */}
      <section style={{ background:'#F8F6F2', borderBottom:'1px solid #EDE9E3' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'64px', alignItems:'center' }} className="vm-2col">
            <div>
              <Label>The process</Label>
              <h2 style={{
                fontFamily:"'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize:'clamp(28px, 3vw, 38px)',
                lineHeight: 1.2,
                letterSpacing:'-0.01em',
                color:'#1A1E26',
                margin:'0 0 20px',
              }}>A structured path from confusion to confident action.</h2>
              <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', lineHeight:1.75, color:'#5C6270', margin:'0 0 32px' }}>
                The process is built as a logical sequence — each step creates a stronger foundation for the next. You do not need a fully formed plan before we start. Part of the work is helping you get clear on what matters most.
              </p>
              <Btn variant="secondary" onClick={()=>navigate('services')}>View all services</Btn>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:'0' }}>
              {steps.map((step, i) => (
                <div key={step.num} style={{
                  padding:'28px 0',
                  borderTop: i === 0 ? '1px solid #EDE9E3' : '1px solid #EDE9E3',
                  borderBottom: i === steps.length - 1 ? '1px solid #EDE9E3' : 'none',
                  display:'flex', gap:'24px', alignItems:'flex-start',
                  cursor:'pointer',
                }}
                onClick={()=>navigate('services')}
                >
                  <span style={{
                    fontFamily:"'DM Sans', sans-serif",
                    fontWeight:500, fontSize:'11px',
                    color:'#A08550', letterSpacing:'0.1em',
                    flexShrink:0, paddingTop:'3px',
                  }}>{step.num}</span>
                  <div>
                    <div style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'20px', color:'#1A1E26', marginBottom:'6px' }}>{step.title}</div>
                    <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.65 }}>{step.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Who it's for strip ─────────────────────────────────── */}
      <section style={{ background:'#EDE9E3' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'48px', flexWrap:'wrap', gap:'16px' }}>
            <div>
              <Label>Who this is for</Label>
              <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(24px, 2.5vw, 32px)', color:'#1A1E26', margin:0, letterSpacing:'-0.01em' }}>
                For businesses that know marketing matters — and need a clearer path forward.
              </h2>
            </div>
            <Btn variant="secondary" onClick={()=>navigate('who')}>See if this fits</Btn>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'2px' }} className="vm-3col">
            {audiences.map((a, i) => (
              <div key={i} style={{ background:'#F8F6F2', padding:'36px 32px' }}>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'14px' }}>{a.label}</div>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#5C6270', lineHeight:1.7, margin:0 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pull quote / philosophy ────────────────────────────── */}
      <section style={{ background:'#1A1E26' }}>
        <div style={{ maxWidth:'900px', margin:'0 auto', padding:'96px 32px', textAlign:'center' }}>
          <Label light>Our approach</Label>
          <blockquote style={{
            fontFamily:"'Cormorant Garamond', serif",
            fontWeight:300, fontSize:'clamp(26px, 3vw, 40px)',
            lineHeight:1.3, letterSpacing:'-0.01em',
            color:'#F8F6F2', margin:'0 0 32px', fontStyle:'italic',
          }}>
            "Good marketing decisions usually start with clarity, not more activity."
          </blockquote>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#949BA6', lineHeight:1.7 }}>
            When the direction is unclear, the work around it will be too. We help you cut through the noise with a structured process and calm expert guidance.
          </p>
        </div>
      </section>

      {/* ── Latest insights ────────────────────────────────────── */}
      <BlogPreview navigate={navigate} />

      {/* ── CTA Banner ─────────────────────────────────────────── */}
      <section style={{ background:'#A08550' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'32px' }}>
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(24px, 2.5vw, 34px)', color:'#F8F6F2', margin:'0 0 10px', letterSpacing:'-0.01em' }}>
              Ready to get some clarity?
            </h2>
            <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'rgba(248,246,242,0.8)', margin:0, lineHeight:1.6 }}>
              Book a call or start a conversation. We will help you work out what matters most.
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

Object.assign(window, { HomePage });
