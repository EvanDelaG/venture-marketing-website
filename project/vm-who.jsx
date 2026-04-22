
// ============================================================
// VENTURE MARKETING — Who This Is For page
// ============================================================

function WhoPage({ navigate }) {
  const profiles = [
    {
      num: '01',
      title: 'The business owner who feels stuck',
      subtitle: 'You know marketing needs attention. You are not sure where to start.',
      pain: [
        'You have tried a few things but nothing has stuck or compounded.',
        'You are not sure whether you need a rebrand, a new website, better content, or something else entirely.',
        'You spend money on marketing activity without feeling confident it is the right activity.',
        'You feel like you are always behind — reacting rather than building.',
      ],
      outcome: 'You leave with a clear picture of what matters most and a structured path to act on it — without having to understand all the mechanics yourself.',
      tone: 'reassuring',
    },
    {
      num: '02',
      title: 'The marketing coordinator or manager',
      subtitle: 'You understand the landscape. You need stronger direction and outside clarity.',
      pain: [
        'You are managing execution but the strategy above you is vague or absent.',
        'Decisions are made ad hoc and the work lacks a clear foundation.',
        'You need outside perspective and structure to build credibility internally.',
        'You want a process-led partner who makes your job easier, not more complicated.',
      ],
      outcome: 'You get clear strategic foundations and a structured process you can align the team around — with expert support that backs up your recommendations.',
      tone: 'direct',
    },
    {
      num: '03',
      title: 'The lean team with limited bandwidth',
      subtitle: 'You have a small team, limited budget, and no time for agency theatre.',
      pain: [
        'Traditional agency models feel too slow, too expensive, and too opaque.',
        'You need a partner who delivers clarity quickly and keeps complexity in the background.',
        'You need the work to move at a pace that matches your business, not an agency timetable.',
        'You want outcomes you can understand and act on — not jargon-heavy reports.',
      ],
      outcome: 'You get efficient, expert-led guidance structured to reduce complexity — not add to it. The process stays clear, the work moves forward.',
      tone: 'efficient',
    },
  ];

  const notFor = [
    'Businesses looking for a quick fix or guaranteed results',
    'Teams that want to outsource thinking entirely and disappear',
    'Organisations that need large-scale campaign execution or media buying',
    'Anyone who needs a fully staffed agency team from day one',
  ];

  return (
    <main>

      {/* ── Page hero ────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26', color:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px 80px' }}>
          <Label light>Who this is for</Label>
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
            For growing businesses that need a clearer path forward.
          </h1>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', lineHeight:1.75, color:'#949BA6', maxWidth:'500px', margin:0 }}>
            Venture Marketing works best when a business knows marketing is not working well enough — but needs help understanding what to do next.
          </p>
        </div>
      </section>

      {/* ── Profiles ─────────────────────────────────────────── */}
      <section style={{ background:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:'0' }}>
            {profiles.map((p, i) => (
              <div key={p.num} style={{
                padding:'56px 0',
                borderTop:'1px solid #EDE9E3',
                display:'grid',
                gridTemplateColumns:'240px 1fr 1fr',
                gap:'48px',
                alignItems:'start',
              }} className="vm-who-row">
                <div>
                  <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', display:'block', marginBottom:'14px' }}>{p.num}</span>
                  <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'22px', color:'#1A1E26', margin:'0 0 8px', lineHeight:1.3, letterSpacing:'-0.01em' }}>{p.title}</h2>
                  <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', margin:0, lineHeight:1.65, fontStyle:'italic' }}>{p.subtitle}</p>
                </div>
                <div>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#949BA6', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'16px' }}>Where you might be</div>
                  <ul style={{ margin:0, padding:0, listStyle:'none', display:'flex', flexDirection:'column', gap:'10px' }}>
                    {p.pain.map((item, j) => (
                      <li key={j} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
                        <span style={{ color:'#A08550', flexShrink:0, marginTop:'5px', fontSize:'10px' }}>◆</span>
                        <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.65 }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#949BA6', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'16px' }}>What you get</div>
                  <div style={{ background:'#EDE9E3', padding:'24px', borderLeft:'2px solid #A08550' }}>
                    <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#1A1E26', lineHeight:1.7, margin:0 }}>{p.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderTop:'1px solid #EDE9E3', paddingTop:'2px' }} />
          </div>
        </div>
      </section>

      {/* ── Not for ──────────────────────────────────────────── */}
      <section style={{ background:'#EDE9E3' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'start' }} className="vm-2col">
            <div>
              <Label>Honest about fit</Label>
              <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(24px, 2.5vw, 32px)', color:'#1A1E26', margin:'0 0 20px', letterSpacing:'-0.01em', lineHeight:1.2 }}>
                Who we are probably not the right fit for.
              </h2>
              <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#5C6270', lineHeight:1.75, margin:'0 0 28px' }}>
                Being direct about fit saves everyone time. If your situation calls for something different, we will say so clearly and point you in the right direction.
              </p>
            </div>
            <div>
              <ul style={{ margin:0, padding:0, listStyle:'none', display:'flex', flexDirection:'column', gap:'0' }}>
                {notFor.map((item, i) => (
                  <li key={i} style={{
                    fontFamily:"'DM Sans', sans-serif",
                    fontWeight:300, fontSize:'15px',
                    color:'#5C6270',
                    lineHeight:1.65,
                    padding:'18px 0',
                    borderBottom: i < notFor.length - 1 ? '1px solid rgba(148,155,166,0.3)' : 'none',
                    display:'flex', gap:'14px', alignItems:'flex-start',
                  }}>
                    <span style={{ color:'#949BA6', flexShrink:0, marginTop:'5px', fontSize:'10px' }}>—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'32px' }}>
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(22px, 2.5vw, 30px)', color:'#F8F6F2', margin:'0 0 10px', letterSpacing:'-0.01em' }}>
              Sounds like a fit?
            </h2>
            <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#949BA6', margin:0, lineHeight:1.6 }}>
              Book a call and we will help you work out what matters most.
            </p>
          </div>
          <div style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>
            <Btn variant="gold" onClick={()=>navigate('contact')}>Book a Call</Btn>
            <Btn variant="ghost" onClick={()=>navigate('services')}>See the services</Btn>
          </div>
        </div>
      </section>

    </main>
  );
}

Object.assign(window, { WhoPage });
