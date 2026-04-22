
// ============================================================
// VENTURE MARKETING — Contact page + AI Agent chat
// ============================================================

function ContactPage({ navigate }) {
  const [form, setForm] = React.useState({ name:'', email:'', business:'', message:'', how:'' });
  const [submitted, setSubmitted] = React.useState(false);
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatMessages, setChatMessages] = React.useState([
    { role:'assistant', text:"Hello. I'm here to help you work out whether Venture Marketing is a good fit — and what a useful next step might look like. What's on your mind?" }
  ]);
  const [chatInput, setChatInput] = React.useState('');
  const [chatLoading, setChatLoading] = React.useState(false);
  const chatEndRef = React.useRef(null);

  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.parentNode.scrollTop = chatEndRef.current.offsetTop;
    }
  }, [chatMessages]);

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { role:'user', text: userMsg }]);
    setChatLoading(true);
    try {
      const history = chatMessages.map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.text,
      }));
      const systemPrompt = `You are a calm, expert marketing guide for Venture Marketing — a process-led marketing agency for growing businesses. Your archetype is Sage (calm expertise) with a Caregiver secondary (supportive, reassuring). 

Your voice: clear, plain Australian English, no jargon, no hype, no exclamation marks. You help visitors understand whether Venture Marketing is right for them and what a useful next step looks like.

Venture Marketing has three services:
1. Brand Foundations (2–4 weeks): archetype, positioning, tone of voice, style guide
2. Digital Presence (4–8 weeks): SEO-optimised website, structured data, AI indexing
3. Living Brand (ongoing): content, strategic guidance, AI-enabled support in the background

Keep responses concise, calm, and helpful. Always end with a gentle invitation to the next step — usually booking a call. Never oversell. Never make guarantees.`;

      const response = await window.claude.complete({
        messages: [
          ...history,
          { role: 'user', content: userMsg }
        ],
        system: systemPrompt,
      });
      setChatMessages(prev => [...prev, { role:'assistant', text: response }]);
    } catch(e) {
      setChatMessages(prev => [...prev, { role:'assistant', text:'Something did not load properly. Please try again, or book a call directly and we will help from there.' }]);
    }
    setChatLoading(false);
  };

  const handleChatKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  };

  return (
    <main>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ background:'#1A1E26' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'96px 32px 80px' }}>
          <Label light>Contact</Label>
          <h1 style={{
            fontFamily:"'Cormorant Garamond', serif", fontWeight:300,
            fontSize:'clamp(36px, 4.5vw, 56px)', lineHeight:1.1,
            letterSpacing:'-0.02em', color:'#F8F6F2', maxWidth:'620px', margin:'0 0 24px',
          }}>
            Let's work out what your marketing needs next.
          </h1>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'16px', color:'#949BA6', maxWidth:'480px', lineHeight:1.75, margin:0 }}>
            Book a call and we will help you get clear on what matters most. Or start a conversation with our AI guide below if you prefer to explore first.
          </p>
        </div>
      </section>

      {/* ── Two options ──────────────────────────────────────── */}
      <section style={{ background:'#EDE9E3', borderBottom:'1px solid #D4D0C9' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'0 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }}>
            <button
              onClick={() => {}}
              style={{
                background:'#F8F6F2',
                border:'none', borderRight:'1px solid #D4D0C9',
                padding:'32px', textAlign:'left', cursor:'default',
              }}>
              <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'6px' }}>Option 01</div>
              <div style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'20px', color:'#1A1E26' }}>Book a Call</div>
              <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color:'#5C6270', marginTop:'4px' }}>Speak directly with the team</div>
            </button>
            <button
              onClick={() => setChatOpen(true)}
              style={{
                background: chatOpen ? '#1A1E26' : '#F8F6F2',
                border:'none',
                padding:'32px', textAlign:'left', cursor:'pointer',
                transition:'background 0.2s',
              }}>
              <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'6px' }}>Option 02</div>
              <div style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'20px', color: chatOpen ? '#F8F6F2' : '#1A1E26' }}>Chat with Our AI Guide</div>
              <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color: chatOpen ? '#949BA6' : '#5C6270', marginTop:'4px' }}>Explore whether we're a fit first</div>
            </button>
          </div>
        </div>
      </section>

      {/* ── Main content ─────────────────────────────────────── */}
      <section style={{ background:'#F8F6F2' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 32px' }}>
          <div style={{ display:'grid', gridTemplateColumns: chatOpen ? '1fr 1fr' : '560px 1fr', gap:'64px', alignItems:'start', transition:'grid-template-columns 0.3s' }} className="vm-contact-grid">

            {/* ── Booking form ─────────────────────────────── */}
            {!submitted ? (
              <div>
                <Label>Book a call</Label>
                <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'28px', color:'#1A1E26', margin:'0 0 8px', letterSpacing:'-0.01em' }}>
                  Tell us a little about where you are.
                </h2>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', margin:'0 0 36px', lineHeight:1.7 }}>
                  We will review your message and follow up with a clear suggestion for a useful next step.
                </p>
                <form onSubmit={handleFormSubmit} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
                  {[
                    { name:'name',     label:'Your name',         type:'text',  required:true },
                    { name:'email',    label:'Email address',     type:'email', required:true },
                    { name:'business', label:'Business name',     type:'text',  required:false },
                  ].map(field => (
                    <div key={field.name}>
                      <label style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'12px', color:'#5C6270', letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'8px' }}>{field.label}{field.required && ' *'}</label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleFormChange}
                        required={field.required}
                        style={{
                          width:'100%', boxSizing:'border-box',
                          fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px',
                          color:'#1A1E26',
                          background:'#F8F6F2',
                          border:'1px solid #EDE9E3',
                          borderBottom:'1px solid #949BA6',
                          padding:'12px 0',
                          outline:'none',
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'12px', color:'#5C6270', letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'8px' }}>How can we help? *</label>
                    <select
                      name="how"
                      value={form.how}
                      onChange={handleFormChange}
                      required
                      style={{
                        width:'100%',
                        fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px',
                        color: form.how ? '#1A1E26' : '#949BA6',
                        background:'#F8F6F2',
                        border:'1px solid #EDE9E3',
                        borderBottom:'1px solid #949BA6',
                        padding:'12px 0',
                        outline:'none', appearance:'none',
                      }}
                    >
                      <option value="">Select an option</option>
                      <option value="brand">Brand Foundations — starting from scratch or rebranding</option>
                      <option value="website">Digital Presence — new or rebuilt website</option>
                      <option value="ongoing">Living Brand — ongoing support and guidance</option>
                      <option value="unsure">Not sure — help me work out where to start</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'12px', color:'#5C6270', letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'8px' }}>Anything else useful to know</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleFormChange}
                      rows={4}
                      style={{
                        width:'100%', boxSizing:'border-box',
                        fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px',
                        color:'#1A1E26', lineHeight:1.65,
                        background:'#F8F6F2',
                        border:'1px solid #EDE9E3',
                        borderBottom:'1px solid #949BA6',
                        padding:'12px 0',
                        outline:'none', resize:'vertical',
                      }}
                    />
                  </div>
                  <div style={{ paddingTop:'8px' }}>
                    <Btn variant="primary" style={{ width:'100%', padding:'16px 28px', textAlign:'center' }}>Send Enquiry</Btn>
                    <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'12px', color:'#949BA6', marginTop:'12px', lineHeight:1.6 }}>
                      We will respond within one business day with a clear suggestion for a useful next step.
                    </p>
                  </div>
                </form>
              </div>
            ) : (
              <div style={{ padding:'48px', background:'#EDE9E3' }}>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'16px' }}>Enquiry received</div>
                <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'28px', color:'#1A1E26', margin:'0 0 16px', letterSpacing:'-0.01em' }}>
                  We will be in touch shortly.
                </h2>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'15px', color:'#5C6270', lineHeight:1.75, margin:0 }}>
                  Your enquiry has been received. We will review it and follow up within one business day with a clear suggestion for a useful next step.
                </p>
              </div>
            )}

            {/* ── AI Chat ──────────────────────────────────── */}
            {chatOpen ? (
              <div style={{ position:'sticky', top:'88px' }}>
                <Label>AI guide</Label>
                <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'22px', color:'#1A1E26', margin:'0 0 4px', letterSpacing:'-0.01em' }}>
                  Chat with us
                </h2>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'13px', color:'#5C6270', margin:'0 0 20px', lineHeight:1.65 }}>
                  Our AI guide can help you understand whether Venture Marketing is a good fit, and what a useful next step might look like.
                </p>
                <div style={{
                  border:'1px solid #EDE9E3',
                  display:'flex', flexDirection:'column',
                  height:'460px',
                }}>
                  {/* Messages */}
                  <div style={{ flex:1, overflowY:'auto', padding:'24px', display:'flex', flexDirection:'column', gap:'16px' }}>
                    {chatMessages.map((msg, i) => (
                      <div key={i} style={{
                        display:'flex',
                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      }}>
                        <div style={{
                          maxWidth:'85%',
                          background: msg.role === 'user' ? '#1A1E26' : '#EDE9E3',
                          color: msg.role === 'user' ? '#F8F6F2' : '#1A1E26',
                          padding:'14px 18px',
                          fontFamily:"'DM Sans', sans-serif",
                          fontWeight:300, fontSize:'14px', lineHeight:1.7,
                        }}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div style={{ display:'flex', gap:'6px', padding:'14px 18px', background:'#EDE9E3', width:'60px' }}>
                        {[0,1,2].map(i => (
                          <span key={i} style={{
                            width:'6px', height:'6px', borderRadius:'50%', background:'#949BA6',
                            animation:`pulse 1.2s ease-in-out ${i*0.2}s infinite`,
                          }}/>
                        ))}
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>
                  {/* Input */}
                  <div style={{ borderTop:'1px solid #EDE9E3', padding:'16px', display:'flex', gap:'12px', alignItems:'flex-end' }}>
                    <textarea
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={handleChatKey}
                      placeholder="Type your message…"
                      rows={2}
                      style={{
                        flex:1, resize:'none',
                        fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px',
                        color:'#1A1E26', background:'transparent',
                        border:'none', outline:'none', lineHeight:1.6,
                      }}
                    />
                    <button
                      onClick={sendChat}
                      disabled={chatLoading || !chatInput.trim()}
                      style={{
                        background: chatInput.trim() ? '#1A1E26' : '#EDE9E3',
                        border:'none', cursor: chatInput.trim() ? 'pointer' : 'default',
                        color: chatInput.trim() ? '#F8F6F2' : '#949BA6',
                        padding:'10px 18px',
                        fontFamily:"'DM Sans', sans-serif", fontSize:'13px',
                        transition:'background 0.15s',
                        flexShrink:0,
                      }}
                    >Send</button>
                  </div>
                </div>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'11px', color:'#949BA6', marginTop:'10px', lineHeight:1.5 }}>
                  This is an AI guide. For detailed advice, book a call with our team.
                </p>
              </div>
            ) : (
              /* Prompt to open chat */
              <div style={{ paddingTop:'40px' }}>
                <div style={{ background:'#EDE9E3', padding:'40px', textAlign:'center' }}>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:500, fontSize:'11px', color:'#A08550', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'12px' }}>Prefer to explore first?</div>
                  <h3 style={{ fontFamily:"'Cormorant Garamond', serif", fontWeight:400, fontSize:'24px', color:'#1A1E26', margin:'0 0 12px', letterSpacing:'-0.01em' }}>
                    Chat with our AI guide.
                  </h3>
                  <p style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:'14px', color:'#5C6270', lineHeight:1.7, margin:'0 0 24px' }}>
                    Not ready to book a call? Ask our AI guide a question about the process, pricing, or whether we are the right fit for your situation.
                  </p>
                  <Btn variant="primary" onClick={() => setChatOpen(true)}>Start a Conversation</Btn>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      <style>{`@keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
    </main>
  );
}

Object.assign(window, { ContactPage });
