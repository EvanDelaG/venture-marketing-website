// ============================================================
// VENTURE MARKETING — Blog preview component (used on homepage)
// ============================================================

function BlogPreview({ navigate }) {
  const preview = typeof POSTS !== 'undefined' ? POSTS.slice(0,3) : [];
  return (
    <section style={{ background:'#F8F6F2' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'48px', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <Label>Latest insights</Label>
            <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'clamp(24px, 2.5vw, 32px)', color:'#1A1E26', margin:0, letterSpacing:'-0.01em' }}>
              Practical thinking on marketing and brand.
            </h2>
          </div>
          <Btn variant="secondary" onClick={()=>navigate('blog')}>All insights</Btn>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2px' }} className="vm-3col">
          {preview.map((post, i) => {
            const [hovered, setHovered] = React.useState(false);
            return (
              <div key={post.id}
                onClick={()=>navigate('blog')}
                onMouseEnter={()=>setHovered(true)}
                onMouseLeave={()=>setHovered(false)}
                style={{ background: hovered ? '#1A1E26' : '#EDE9E3', padding:'36px', cursor:'pointer', transition:'background 0.2s' }}
              >
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'14px' }}>{post.category}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'20px', color: hovered?'#F8F6F2':'#1A1E26', margin:'0 0 12px', lineHeight:1.25, letterSpacing:'-0.01em' }}>{post.title}</h3>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color: hovered?'#949BA6':'#5C6270', lineHeight:1.65, margin:'0 0 20px' }}>{post.excerpt.substring(0,120)}…</p>
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:400, fontSize:'12px', color:'#A08550' }}>{post.date} · {post.readTime}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { BlogPreview });
