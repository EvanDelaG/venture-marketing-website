
// ============================================================
// VENTURE MARKETING — Blog / Insights page
// ============================================================

const POSTS = [
  {
    id: 'clarity-before-activity',
    category: 'Strategy',
    title: 'Why clarity comes before activity in marketing',
    excerpt: 'When businesses feel stuck in marketing, the issue is often not effort. It is a lack of clear priorities. Before adding more channels or content, the more useful question is: do we know what we are trying to build?',
    date: 'April 2026',
    readTime: '4 min read',
    featured: true,
  },
  {
    id: 'brand-foundations-matter',
    category: 'Brand',
    title: 'What brand foundations actually do for a growing business',
    excerpt: 'Brand strategy is often treated as optional — something to do when you have more time or budget. In practice, the absence of clear foundations is one of the most common reasons marketing activity fails to compound.',
    date: 'March 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 'ai-search-structured-content',
    category: 'Digital',
    title: 'How AI search systems read your website — and what it means for your content',
    excerpt: 'AI-powered search overviews are changing which content gets surfaced and why. Understanding how these systems prioritise information helps you structure content that works for both people and machines.',
    date: 'March 2026',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 'tone-of-voice-guide',
    category: 'Brand',
    title: 'A practical guide to tone of voice for growing businesses',
    excerpt: 'Tone of voice is not about clever wordplay. It is about choosing how your brand communicates consistently — so every touchpoint reinforces the same impression.',
    date: 'February 2026',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 'seo-foundations',
    category: 'Digital',
    title: 'SEO foundations: what matters before you start creating content',
    excerpt: 'SEO is easier to get right from the start than it is to fix later. These are the structural decisions that determine how well your website performs — before a single blog post is written.',
    date: 'February 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 'working-with-agency',
    category: 'Strategy',
    title: 'How to get more from a marketing agency relationship',
    excerpt: 'Most marketing agency relationships underdeliver — not because of poor execution, but because the brief is unclear, the process is opaque, and expectations are never aligned. Here is how to change that.',
    date: 'January 2026',
    readTime: '4 min read',
    featured: false,
  },
];

const FAQS = [
  {
    q: 'What does Venture Marketing actually do?',
    a: 'Venture Marketing is a process-led marketing partner for growing businesses. We provide staged brand and marketing support — from brand foundations and strategy through to an optimised digital presence and ongoing guidance. The process is structured so each step builds on the last.',
  },
  {
    q: 'Where do we start if we already have a brand?',
    a: 'You do not need to start at Step 01 if solid foundations are already in place. We will assess what you have, identify any gaps, and recommend the most useful entry point. Often, Step 02 (Digital Presence) or Step 03 (Living Brand) is the right starting point.',
  },
  {
    q: 'How is this different from a traditional marketing agency?',
    a: 'Traditional agencies often operate as suppliers — taking briefs and producing outputs. Venture Marketing operates as a strategic partner, guiding the process and keeping clients informed at every stage. The model is designed to reduce complexity, not add to it.',
  },
  {
    q: 'How long does each step take?',
    a: 'Brand Foundations typically takes 2–4 weeks. Digital Presence takes 4–8 weeks depending on scope. Living Brand is an ongoing monthly engagement. Timelines are always discussed and agreed upfront.',
  },
  {
    q: 'Do you use AI in your work?',
    a: 'Yes — but it stays in the background. The technology that supports our process improves efficiency and enables better outcomes, but clients experience the benefit as simplicity and dependable guidance, not as a technology product.',
  },
  {
    q: 'What size of business do you work with?',
    a: 'We work best with growing businesses — typically those with 5–50 people — that have visible marketing challenges but limited internal marketing capability or strategic direction. The fit is strongest when a business knows marketing matters but is not sure what to do next.',
  },
];

function PostCard({ post, featured = false, onClick }) {
  const [hovered, setHovered] = React.useState(false);
  if (featured) {
    return (
      <div
        onClick={() => onClick(post)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? '#1A1E26' : '#EDE9E3',
          padding:'48px',
          cursor:'pointer',
          transition:'background 0.2s',
          gridColumn:'span 2',
        }}
        className="vm-featured-post"
      >
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px', flexWrap:'wrap', gap:'12px' }}>
          <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase' }}>{post.category}</span>
          <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'12px', color: hovered ? '#949BA6' : '#5C6270' }}>{post.date} · {post.readTime}</span>
        </div>
        <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'32px', color: hovered ? '#F8F6F2' : '#1A1E26', margin:'0 0 16px', lineHeight:1.2, letterSpacing:'-0.01em', maxWidth:'600px' }}>{post.title}</h2>
        <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color: hovered ? '#949BA6' : '#5C6270', lineHeight:1.75, margin:'0 0 28px', maxWidth:'560px' }}>{post.excerpt}</p>
        <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:400, fontSize:'13px', color:'#A08550', letterSpacing:'0.05em', borderBottom:'1px solid #A08550', paddingBottom:'2px' }}>Read article →</span>
      </div>
    );
  }
  return (
    <div
      onClick={() => onClick(post)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#1A1E26' : '#F8F6F2',
        padding:'36px',
        cursor:'pointer',
        transition:'background 0.2s',
        border:'1px solid #EDE9E3',
      }}
    >
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'16px', flexWrap:'wrap', gap:'8px' }}>
        <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase' }}>{post.category}</span>
        <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'12px', color: hovered ? '#949BA6' : '#949BA6' }}>{post.readTime}</span>
      </div>
      <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'22px', color: hovered ? '#F8F6F2' : '#1A1E26', margin:'0 0 12px', lineHeight:1.25, letterSpacing:'-0.01em' }}>{post.title}</h3>
      <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color: hovered ? '#949BA6' : '#5C6270', lineHeight:1.7, margin:'0 0 20px' }}>{post.excerpt}</p>
      <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:400, fontSize:'13px', color:'#A08550', letterSpacing:'0.05em' }}>Read →</span>
    </div>
  );
}

function ArticleView({ post, onBack }) {
  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(post.title);

  const shareLinks = [
    { label:'LinkedIn', url:`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}` },
    { label:'X / Twitter', url:`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}` },
    { label:'Facebook', url:`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
  ];

  return (
    <main>
      <section style={{ background:'#1A1E26' }}>
        <div style={{ maxWidth:'800px', margin:'0 auto', padding:'80px 32px 64px' }}>
          <button onClick={onBack} style={{ background:'none', border:'none', cursor:'pointer', fontFamily:"'DM Sans', sans-serif", fontSize:'13px', color:'#949BA6', marginBottom:'32px', padding:0, display:'flex', alignItems:'center', gap:'6px' }}>← Back to Insights</button>
          <Label light>{post.category}</Label>
          <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:300, fontSize:'clamp(30px, 4vw, 48px)', color:'#F8F6F2', margin:'0 0 20px', lineHeight:1.15, letterSpacing:'-0.02em' }}>{post.title}</h1>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color:'#949BA6' }}>{post.date} · {post.readTime}</p>
        </div>
      </section>
      <section style={{ background:'#F8F6F2' }}>
        <div style={{ maxWidth:'720px', margin:'0 auto', padding:'64px 32px' }}>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'17px', color:'#1A1E26', lineHeight:1.8, marginBottom:'28px' }}>{post.excerpt}</p>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', color:'#5C6270', lineHeight:1.8, marginBottom:'28px' }}>
            Marketing decisions are easier to get right when there is a clear foundation beneath them. The process is not complicated — but it does need to be structured. When each step builds on the last, progress feels manageable and the work begins to compound.
          </p>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', color:'#5C6270', lineHeight:1.8, marginBottom:'48px' }}>
            The businesses that get the most from their marketing activity are usually those with a clearly defined position, a consistent voice, and a digital presence that earns trust quickly. None of those things happen by accident — they are the result of deliberate, structured decisions made early in the process.
          </p>
          <Divider />
          <div style={{ paddingTop:'36px' }}>
            <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#949BA6', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'16px' }}>Share this article</div>
            <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
              {shareLinks.map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                  fontFamily:"'DM Sans', sans-serif", fontSize:'13px', color:'#1A1E26',
                  border:'1px solid #EDE9E3', padding:'8px 18px',
                  textDecoration:'none', transition:'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e=>{e.currentTarget.style.background='#1A1E26';e.currentTarget.style.color='#F8F6F2';}}
                onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#1A1E26';}}
                >{s.label}</a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function BlogPage({ navigate }) {
  const [activePost, setActivePost] = React.useState(null);
  const [openFaq, setOpenFaq] = React.useState(null);

  if (activePost) {
    return <ArticleView post={activePost} onBack={() => setActivePost(null)} />;
  }

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px 80px' }}>
          <Label light>Insights</Label>
          <h1 style={{
            fontFamily:"'Cormorant Garamond', serif", fontWeight:300,
            fontSize:'clamp(36px, 4.5vw, 56px)', lineHeight:1.1,
            letterSpacing:'-0.02em', color:'#F8F6F2', maxWidth:'620px', margin:'0 0 20px',
          }}>
            Practical thinking on marketing, brand, and digital clarity.
          </h1>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', color:'#949BA6', maxWidth:'460px', lineHeight:1.7, margin:0 }}>
            Grounded perspective for growing businesses that want useful guidance — not performative thought leadership.
          </p>
        </div>
      </section>

      {/* ── Articles grid ────────────────────────────────────── */}
      <section style={{ background:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'2px' }} className="vm-blog-grid">
            {POSTS.map((post, i) => (
              <PostCard key={post.id} post={post} featured={i === 0} onClick={setActivePost} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ section ──────────────────────────────────────── */}
      <section style={{ background:'#EDE9E3' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:'64px', alignItems:'start' }} className="vm-2col">
            <div>
              <Label>Common questions</Label>
              <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(24px, 2.5vw, 32px)', color:'#1A1E26', margin:'0 0 20px', letterSpacing:'-0.01em', lineHeight:1.2 }}>
                Frequently asked questions.
              </h2>
              <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.7, margin:'0 0 28px' }}>
                If your question is not here, book a call and we will give you a direct answer.
              </p>
              <Btn variant="secondary" onClick={()=>navigate('contact')}>Book a Call</Btn>
            </div>
            <div>
              {FAQS.map((faq, i) => (
                <div key={i} style={{ borderTop:'1px solid rgba(148,155,166,0.3)' }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{
                      width:'100%', background:'none', border:'none', cursor:'pointer',
                      textAlign:'left', padding:'22px 0',
                      display:'flex', justifyContent:'space-between', alignItems:'center', gap:'16px',
                    }}
                  >
                    <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:400, fontSize:'15px', color:'#1A1E26', lineHeight:1.4 }}>{faq.q}</span>
                    <span style={{ color:'#A08550', flexShrink:0, fontSize:'18px', transition:'transform 0.2s', transform: openFaq === i ? 'rotate(45deg)' : 'none' }}>+</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ paddingBottom:'24px' }}>
                      <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.75, margin:0 }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
              <div style={{ borderTop:'1px solid rgba(148,155,166,0.3)' }} />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

// FAQ JSON-LD schema (injected into main HTML)
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map(faq => ({
    "@type": "Question",
    "name": faq.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.a,
    }
  }))
};

Object.assign(window, { BlogPage, FAQ_SCHEMA, POSTS });
