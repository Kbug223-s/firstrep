import { useState, useEffect, useRef } from "react";

// ╔══════════════════════════════════════════════════════╗
// ║  ⚙️  SETUP — UPDATE THESE 4 VALUES BEFORE GOING LIVE ║
// ╚══════════════════════════════════════════════════════╝
const CONFIG = {
  paystackKey: "sk_live_39615b2008965470b2ab08309fe7c7f11aa8f6a0", // → paystack.com/dashboard → Settings → API Keys
  whatsapp:    "2348052544892",                    // → your number without +
  email:       "helpdesk.bazaar@gmail.com",
  storeName:   "WC26 MERCH HUB",
};

const PRODUCTS = [
  { id:1,  name:"Icons Jersey",          cat:"jerseys",      price:8500,  emoji:"👕", badge:"🔥 BESTSELLER",  desc:"Premium player silhouette jersey. Double-stitched breathable fabric.", colors:["Black/Gold","White/Green","Navy/Gold"],      sizes:["S","M","L","XL","XXL"] },
  { id:11, name:"Super Eagles Edition",  cat:"jerseys",      price:9500,  emoji:"🦅", badge:"🇳🇬 NAIJA SPECIAL",desc:"Exclusive Nigeria Super Eagles inspired 2026 colourway.",              colors:["Green/White","White/Green/Gold"],            sizes:["S","M","L","XL","XXL"] },
  { id:2,  name:"Glory Moments Tee",     cat:"tshirts",      price:4500,  emoji:"👕", badge:"",               desc:"Iconic moments graphic tee. 100% pre-shrunk cotton.",                colors:["White","Black","Olive Green"],               sizes:["S","M","L","XL","XXL"] },
  { id:13, name:"World Stars Graphic Tee",cat:"tshirts",     price:4200,  emoji:"👕", badge:"🆕 NEW",           desc:"Stars collage print tee. Soft 180gsm fabric.",                       colors:["White/Gold","Black/White","Ash"],             sizes:["S","M","L","XL","XXL"] },
  { id:3,  name:"Stadium Hoodie",        cat:"hoodies",      price:12000, emoji:"🧥", badge:"⭐ PREMIUM",       desc:"Heavy 380gsm hoodie with stadium panoramic artwork.",                colors:["Black/Gold","Charcoal/Green"],               sizes:["S","M","L","XL","XXL"] },
  { id:4,  name:"WC26 Snapback",         cat:"caps",         price:5000,  emoji:"🧢", badge:"",               desc:"6-panel snapback with embroidered World Cup design.",                colors:["Black","White","Gold"],                      sizes:["One Size"] },
  { id:14, name:"Dad Cap Classic",       cat:"caps",         price:4200,  emoji:"🧢", badge:"🆕 NEW",           desc:"Unstructured low-profile cap with WC26 embroidery.",                 colors:["Black","Olive","Navy"],                      sizes:["One Size"] },
  { id:5,  name:"Magic Reveal Mug",      cat:"mugs",         price:4200,  emoji:"☕", badge:"✨ GIFT IDEA",     desc:"Heat-activated colour-change mug. Player art reveals with hot liquid!",colors:["Classic","Midnight"],                       sizes:["250ml","350ml"] },
  { id:15, name:"WC26 Travel Mug",       cat:"mugs",         price:5500,  emoji:"🧉", badge:"",               desc:"Stainless steel travel mug with stadium art wrap. Keeps hot 6hrs.",  colors:["Black/Gold","Silver/Green"],                 sizes:["350ml","450ml"] },
  { id:6,  name:"Player Phone Case",     cat:"accessories",  price:2800,  emoji:"📱", badge:"🆕 NEW",           desc:"Military-grade shockproof case with player artwork print.",           colors:["Clear/Gold","Matte Black"],                  sizes:["iPhone 14/15","Samsung S23/S24"] },
  { id:8,  name:"Stadium Tote Bag",      cat:"accessories",  price:2500,  emoji:"👜", badge:"",               desc:"Heavyweight canvas tote with World Cup graphic print.",               colors:["Natural/Black","Black/Gold"],                sizes:["One Size"] },
  { id:9,  name:"Gold Enamel Keychain",  cat:"accessories",  price:1500,  emoji:"🔑", badge:"💰 VALUE",         desc:"Zinc alloy enamel keychain in premium gift box.",                    colors:["Gold","Silver"],                             sizes:["One Size"] },
  { id:7,  name:"Iconic Moments Print",  cat:"prints",       price:3500,  emoji:"🖼️", badge:"",               desc:"Museum-quality archival print of iconic moments. Ready to frame.",   colors:["Full Colour","B&W Classic"],                 sizes:["A3 (30×42cm)","A2 (42×60cm)"] },
  { id:16, name:"Player Portrait Print", cat:"prints",       price:4500,  emoji:"🎨", badge:"⭐ PREMIUM",       desc:"Stylised poster art print of legendary players. Giclée quality.",   colors:["Colour Pop","Monochrome"],                   sizes:["A3","A2","A1"] },
  { id:10, name:"Stars Cushion Cover",   cat:"home",         price:6000,  emoji:"🛋️", badge:"",               desc:"Velvet cushion cover with HD player print. Inner insert included.",  colors:["Black/Gold","White/Green"],                  sizes:["40×40cm","50×50cm"] },
  { id:12, name:"Trophy Collectible",    cat:"collectibles", price:15000, emoji:"🏆", badge:"⭐ LIMITED",        desc:"Hand-painted resin trophy replica. Numbered limited edition.",       colors:["Gold Edition","Bronze Edition"],             sizes:["15cm","25cm"] },
];

const CATS = [
  {id:"all",label:"All Items",emoji:"⚽"},{id:"jerseys",label:"Jerseys",emoji:"👕"},
  {id:"tshirts",label:"T-Shirts",emoji:"👕"},{id:"hoodies",label:"Hoodies",emoji:"🧥"},
  {id:"caps",label:"Caps",emoji:"🧢"},{id:"mugs",label:"Mugs",emoji:"☕"},
  {id:"accessories",label:"Accessories",emoji:"🎒"},{id:"prints",label:"Prints",emoji:"🖼️"},
  {id:"home",label:"Home",emoji:"🏠"},{id:"collectibles",label:"Collectibles",emoji:"🏆"},
];

const G = "#f0c040", Gd = "#b8860b", Gl = "#ffd96a", GR = "#008751";
const D = "#06060c", D2 = "#0d0d18", D3 = "#14141f", D4 = "#1c1c2e";
const BR = "rgba(240,192,64,0.18)", TX = "#f5f5f0", DX = "#8888aa";
const F = "'Bebas Neue',cursive";

const BADGE = (b) => {
  if (!b) return null;
  if (b.includes("NAIJA"))   return {bg:"rgba(0,135,81,.18)",   c:"#3ecf8e", bdr:"#008751"};
  if (b.includes("PREMIUM") || b.includes("LIMITED")) return {bg:"rgba(240,192,64,.12)", c:G, bdr:Gd};
  if (b.includes("HOT"))     return {bg:"rgba(239,68,68,.12)",  c:"#f87171", bdr:"#ef4444"};
  if (b.includes("NEW"))     return {bg:"rgba(99,179,237,.12)", c:"#90cdf4", bdr:"#63b3ed"};
  if (b.includes("GIFT"))    return {bg:"rgba(183,148,244,.12)",c:"#d6bcfa", bdr:"#b794f4"};
  if (b.includes("VALUE"))   return {bg:"rgba(72,187,120,.12)", c:"#9ae6b4", bdr:"#48bb78"};
  return {bg:"rgba(240,192,64,.1)", c:G, bdr:Gd};
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#06060c;color:#f5f5f0;font-family:'Outfit',sans-serif;margin:0}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#06060c}::-webkit-scrollbar-thumb{background:#b8860b;border-radius:3px}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes pulse{0%,100%{box-shadow:0 0 18px rgba(240,192,64,.3)}50%{box-shadow:0 0 36px rgba(240,192,64,.65)}}
@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.sh{background:linear-gradient(90deg,#f0c040 0%,#fff8e0 40%,#f0c040 60%,#b8860b 100%);background-size:200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s infinite}
.card{transition:transform .3s,box-shadow .3s;animation:fadeUp .45s ease both}
.card:hover{transform:translateY(-5px);box-shadow:0 18px 40px rgba(0,0,0,.6),0 0 28px rgba(240,192,64,.1)}
.card:hover .cth{transform:scale(1.06)}
.cth{transition:transform .3s}
.bg{background:linear-gradient(135deg,#f0c040,#b8860b);color:#000;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-weight:700;letter-spacing:.05em;transition:all .2s}
.bg:hover{background:linear-gradient(135deg,#ffd96a,#f0c040);transform:translateY(-2px);box-shadow:0 7px 18px rgba(240,192,64,.4)}
.bg:disabled{opacity:.5;cursor:not-allowed;transform:none}
.bo{background:transparent;border:1px solid rgba(240,192,64,.2);color:#f5f5f0;cursor:pointer;font-family:'Outfit',sans-serif;transition:all .2s}
.bo:hover{border-color:#f0c040;color:#f0c040}
.cb{background:#14141f;border:1px solid rgba(240,192,64,.15);color:#8888aa;cursor:pointer;font-family:'Outfit',sans-serif;font-size:13px;transition:all .2s;white-space:nowrap}
.cb:hover,.cb.on{background:rgba(240,192,64,.1);border-color:#f0c040;color:#f0c040}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:100;backdrop-filter:blur(6px)}
input,select{background:#14141f;border:1px solid rgba(240,192,64,.2);color:#f5f5f0;font-family:'Outfit',sans-serif;padding:10px 13px;border-radius:8px;font-size:14px;width:100%;outline:none;transition:border-color .2s}
input:focus,select:focus{border-color:#f0c040}
label{font-size:11px;color:#8888aa;letter-spacing:.1em;text-transform:uppercase;display:block;margin-bottom:5px;font-weight:600}
.pu{animation:pulse 2s ease infinite}
`;

export default function WC26Store() {
  const [cart,         setCart]         = useState([]);
  const [cat,          setCat]          = useState("all");
  const [showCart,     setShowCart]     = useState(false);
  const [showCO,       setShowCO]       = useState(false);
  const [showAI,       setShowAI]       = useState(false);
  const [selProd,      setSelProd]      = useState(null);
  const [opts,         setOpts]         = useState({});
  const [msgs,         setMsgs]         = useState([{r:"a",t:"⚽ Hey! I'm WC26 Bot — your personal World Cup merch guide. Tell me your vibe and I'll find the perfect item for you 🔥"}]);
  const [inp,          setInp]          = useState("");
  const [thinking,     setThinking]     = useState(false);
  const [form,         setForm]         = useState({name:"",email:"",phone:"",addr:""});
  const [ref,          setRef]          = useState(null);
  const chatEnd = useRef(null);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v1/inline.js"; s.async = true;
    document.head.appendChild(s);
    return () => { try{document.head.removeChild(s);}catch(e){} };
  }, []);

  useEffect(() => { chatEnd.current?.scrollIntoView({behavior:"smooth"}); }, [msgs]);

  const add = (p, o={}) => {
    const key = `${p.id}-${JSON.stringify(o)}`;
    setCart(c => { const ex=c.find(i=>i.key===key); if(ex) return c.map(i=>i.key===key?{...i,qty:i.qty+1}:i); return [...c,{...p,key,o,qty:1}]; });
    setSelProd(null);
  };
  const upd = (key,d) => setCart(c=>{ const it=c.find(i=>i.key===key); if(!it) return c; if(it.qty+d<=0) return c.filter(i=>i.key!==key); return c.map(i=>i.key===key?{...i,qty:i.qty+d}:i); });
  const tot  = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const cnt  = cart.reduce((s,i)=>s+i.qty,0);
  const filt = cat==="all" ? PRODUCTS : PRODUCTS.filter(p=>p.cat===cat);

  const ask = async () => {
    const m = inp.trim(); if(!m||thinking) return;
    const um = {r:"u",t:m}; setMsgs(p=>[...p,um]); setInp(""); setThinking(true);
    try {
      const pl = PRODUCTS.map(p=>`${p.name} ₦${p.price.toLocaleString()} — ${p.desc}`).join("\n");
      const hist = [...msgs.slice(-8),um].map(x=>({role:x.r==="u"?"user":"assistant",content:x.t}));
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:300,
          system:`You are WC26 Bot for WC26 MERCH HUB — Nigeria's World Cup 2026 merchandise store. Help customers find the best merch.

Products:\n${pl}

Rules: Keep replies SHORT (2-3 sentences max). Always mention specific product names + ₦ prices. Use ⚽🔥🏆 emojis. Push toward "add to cart". For Nigerian pride → push Super Eagles Edition ₦9,500. Bulk orders → WhatsApp +${CONFIG.whatsapp}`,
          messages:hist
        })
      });
      const d = await res.json();
      setMsgs(p=>[...p,{r:"a",t:d.content[0]?.text||"Check our products above! ⚽"}]);
    } catch { setMsgs(p=>[...p,{r:"a",t:"Connection dropped! Browse above or WhatsApp us 📱"}]); }
    setThinking(false);
  };

  const pay = () => {
    if(!form.name||!form.email||!form.phone){alert("Please fill Name, Email and Phone");return;}
    if(!window.PaystackPop){alert("Payment still loading — try again in a moment");return;}
    window.PaystackPop.setup({
      key:CONFIG.paystackKey, email:form.email, amount:tot*100, currency:"NGN",
      ref:"WC26_"+Date.now(),
      metadata:{custom_fields:[
        {display_name:"Name",    variable_name:"name",    value:form.name},
        {display_name:"Phone",   variable_name:"phone",   value:form.phone},
        {display_name:"Address", variable_name:"address", value:form.addr},
        {display_name:"Items",   variable_name:"items",   value:cart.map(i=>`${i.name} x${i.qty}`).join(", ")},
      ]},
      callback:(r)=>{setRef(r.reference);setCart([]);setShowCO(false);setShowCart(false);},
      onClose:()=>{}
    }).openIframe();
  };

  const S = { /* reusable style helpers */
    modal: {position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:200,background:D2,border:`1px solid ${BR}`,borderRadius:16,padding:28,maxHeight:"88vh",overflowY:"auto"},
    input_row: {marginBottom:13},
    close: {background:"none",border:"none",color:TX,fontSize:22,cursor:"pointer"},
  };

  return (
    <div style={{minHeight:"100vh",background:D,fontFamily:"'Outfit',sans-serif"}}>
      <style>{CSS}</style>

      {/* ── SETUP BANNER */}
      <div style={{background:"#0f0f00",borderBottom:`1px solid ${Gd}`,padding:"7px 20px",fontSize:12,color:"#ffdd44",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
        ⚠️ <strong>SETUP REQUIRED:</strong> Replace <code style={{background:"#1a1a00",padding:"1px 6px",borderRadius:3}}>pk_live_YOUR_PAYSTACK_PUBLIC_KEY</code> and the WhatsApp number in the <code>CONFIG</code> object at the top of this file.
      </div>

      {/* ── TICKER */}
      <div style={{background:GR,padding:"6px 0",overflow:"hidden"}}>
        <div style={{display:"flex",animation:"ticker 28s linear infinite",width:"200%"}}>
          {[0,1].map(k=>(
            <div key={k} style={{display:"flex",gap:60,whiteSpace:"nowrap",paddingRight:60}}>
              {["⚽ FIFA WORLD CUP 2026 — USA • CANADA • MEXICO","🔥 LIMITED EDITION MERCH — ORDER WHILE STOCK LASTS","🇳🇬 SUPER EAGLES EDITION NOW IN STOCK","🚚 FREE DELIVERY IN LAGOS OVER ₦15,000","📱 BULK ORDERS VIA WHATSAPP"].map((t,j)=>(
                <span key={j} style={{fontSize:11,fontWeight:700,letterSpacing:".1em",color:"#fff",textTransform:"uppercase"}}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── HEADER */}
      <header style={{position:"sticky",top:0,zIndex:50,background:"rgba(6,6,12,.97)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${BR}`,padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:28,animation:"float 3s ease infinite"}}>⚽</span>
          <div>
            <div style={{fontFamily:F,fontSize:22,letterSpacing:".15em",color:G,lineHeight:1}}>WC26 MERCH</div>
            <div style={{fontSize:9,color:DX,letterSpacing:".2em",textTransform:"uppercase"}}>World Cup 2026 Store</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer"
            style={{background:"#25D366",color:"#fff",padding:"7px 14px",borderRadius:20,fontSize:12,fontWeight:700,textDecoration:"none",display:"flex",alignItems:"center",gap:5}}>
            📱 WhatsApp
          </a>
          <button onClick={()=>setShowCart(true)} className="bg" style={{padding:"8px 18px",borderRadius:20,fontSize:13,display:"flex",alignItems:"center",gap:6}}>
            🛒 Cart
            {cnt>0&&<span style={{background:GR,color:"#fff",fontSize:10,fontWeight:800,width:18,height:18,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>{cnt}</span>}
          </button>
        </div>
      </header>

      {/* ── HERO */}
      <section style={{background:`radial-gradient(ellipse at 20% 50%,rgba(0,135,81,.14) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(240,192,64,.09) 0%,transparent 50%),${D2}`,padding:"80px 24px 60px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,opacity:.025,backgroundImage:"radial-gradient(circle,#fff 1px,transparent 1px)",backgroundSize:"30px 30px"}}/>
        <div style={{maxWidth:820,margin:"0 auto",position:"relative"}}>
          <div style={{display:"inline-block",background:"rgba(240,192,64,.08)",border:`1px solid ${G}`,color:G,fontSize:11,fontWeight:700,letterSpacing:".2em",padding:"6px 18px",borderRadius:20,marginBottom:20,textTransform:"uppercase"}}>
            🌍 FIFA World Cup 2026 — Exclusive Merch Collection
          </div>
          <h1 style={{fontFamily:F,fontSize:"clamp(52px,10vw,106px)",lineHeight:.9,marginBottom:16,letterSpacing:".02em"}}>
            <span className="sh">WEAR THE</span><br/>
            <span style={{color:"#fff"}}>BEAUTIFUL</span><br/>
            <span className="sh">GAME</span>
          </h1>
          <p style={{fontSize:"clamp(14px,2.5vw,17px)",color:DX,maxWidth:500,margin:"0 auto 32px",lineHeight:1.6}}>
            Premium World Cup 2026 merchandise — players, moments, stars. Printed on quality gear. Ships to all 36 states across Nigeria.
          </p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="bg" style={{padding:"14px 32px",borderRadius:8,fontSize:16,letterSpacing:".05em"}} onClick={()=>document.getElementById("prods")?.scrollIntoView({behavior:"smooth"})}>
              SHOP NOW ⚡
            </button>
            <button className="bo" style={{padding:"14px 32px",borderRadius:8,fontSize:16}} onClick={()=>setShowAI(true)}>
              ⚽ Ask AI Agent
            </button>
          </div>
          <div style={{display:"flex",gap:36,justifyContent:"center",marginTop:48,flexWrap:"wrap"}}>
            {[["16+","Merch Types"],["48hr","Delivery Lagos"],["100%","Quality Assured"],["4.9 ⭐","Rating"]].map(([n,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontFamily:F,fontSize:30,color:G,letterSpacing:".05em"}}>{n}</div>
                <div style={{fontSize:10,color:DX,letterSpacing:".1em",textTransform:"uppercase"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY BAR */}
      <div style={{background:D2,borderTop:`1px solid ${BR}`,borderBottom:`1px solid ${BR}`,padding:"10px 24px",overflowX:"auto",display:"flex",gap:8}}>
        {CATS.map(c=>(
          <button key={c.id} onClick={()=>setCat(c.id)} className={`cb${cat===c.id?" on":""}`} style={{padding:"7px 16px",borderRadius:20}}>
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {/* ── PRODUCTS */}
      <section id="prods" style={{maxWidth:1200,margin:"0 auto",padding:"44px 24px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:26}}>
          <h2 style={{fontFamily:F,fontSize:34,letterSpacing:".1em"}}>
            <span className="sh">{cat==="all"?"ALL PRODUCTS":CATS.find(c=>c.id===cat)?.label.toUpperCase()}</span>
          </h2>
          <span style={{color:DX,fontSize:13}}>{filt.length} items</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
          {filt.map((p,i)=>{
            const bs=BADGE(p.badge);
            return (
              <div key={p.id} className="card" style={{background:D3,border:`1px solid ${BR}`,borderRadius:14,overflow:"hidden",cursor:"pointer",animationDelay:`${i*.04}s`}} onClick={()=>{setSelProd(p);setOpts({color:p.colors[0],size:p.sizes[0]});}}>
                <div className="cth" style={{height:165,background:`linear-gradient(135deg,${D4},#1a1a2e)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:56,position:"relative"}}>
                  <span style={{animation:"float 3s ease infinite"}}>{p.emoji}</span>
                  {p.badge&&bs&&<div style={{position:"absolute",top:10,left:10,fontSize:10,fontWeight:700,letterSpacing:".05em",padding:"3px 8px",borderRadius:4,textTransform:"uppercase",background:bs.bg,color:bs.c,border:`1px solid ${bs.bdr}`}}>{p.badge}</div>}
                </div>
                <div style={{padding:"13px 15px"}}>
                  <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{p.name}</div>
                  <div style={{fontSize:12,color:DX,marginBottom:11,lineHeight:1.4,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{p.desc}</div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div style={{fontFamily:F,fontSize:21,color:G,letterSpacing:".04em"}}>₦{p.price.toLocaleString()}</div>
                    <button className="bg" style={{padding:"5px 13px",borderRadius:20,fontSize:12}} onClick={e=>{e.stopPropagation();add(p,{color:p.colors[0],size:p.sizes[0]});}}>+ Cart</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── BULK CTA */}
      <section style={{background:"linear-gradient(135deg,#008751,#005c37)",padding:"50px 24px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,opacity:.03,backgroundImage:"radial-gradient(circle,#fff 1px,transparent 1px)",backgroundSize:"20px 20px"}}/>
        <div style={{position:"relative",maxWidth:600,margin:"0 auto"}}>
          <div style={{fontSize:44,marginBottom:10}}>📦</div>
          <h2 style={{fontFamily:F,fontSize:38,letterSpacing:".1em",marginBottom:10}}>BULK / CUSTOM ORDERS?</h2>
          <p style={{color:"rgba(255,255,255,.8)",marginBottom:22,fontSize:15,lineHeight:1.5}}>Corporate merch, team jerseys, event giveaways — WhatsApp us for wholesale pricing on 20+ units.</p>
          <a href={`https://wa.me/${CONFIG.whatsapp}?text=Hi!+I+want+to+enquire+about+bulk+WC26+merch+orders.`} target="_blank" rel="noreferrer"
            style={{background:"#fff",color:"#008751",padding:"13px 30px",borderRadius:8,fontSize:15,fontWeight:800,textDecoration:"none",display:"inline-block",letterSpacing:".05em"}}>
            📲 WHATSAPP US NOW
          </a>
        </div>
      </section>

      {/* ── FOOTER */}
      <footer style={{background:D2,borderTop:`1px solid ${BR}`,padding:"30px 24px",textAlign:"center"}}>
        <div style={{fontFamily:F,fontSize:26,color:G,letterSpacing:".2em",marginBottom:6}}>⚽ WC26 MERCH HUB</div>
        <p style={{color:DX,fontSize:13,marginBottom:12}}>Nigeria's Premier World Cup 2026 Merchandise Store</p>
        <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",fontSize:12,color:DX}}>
          <span>📧 {CONFIG.email}</span><span>•</span>
          <span>📱 +{CONFIG.whatsapp}</span><span>•</span>
          <span>🚚 Nationwide Shipping</span><span>•</span>
          <span>🔒 Paystack Secured</span>
        </div>
        <p style={{marginTop:12,fontSize:10,color:"#444"}}>© 2026 WC26 Merch Hub. This store sells original fan merchandise inspired by the World Cup and is not affiliated with or endorsed by FIFA®.</p>
      </footer>

      {/* ════════ OVERLAYS ════════ */}

      {/* ORDER SUCCESS */}
      {ref&&(
        <>
          <div className="ov" onClick={()=>setRef(null)}/>
          <div style={{...S.modal,width:"min(400px,92vw)",textAlign:"center"}}>
            <div style={{fontSize:60,marginBottom:14,animation:"float 2s ease infinite"}}>🏆</div>
            <h2 style={{fontFamily:F,fontSize:34,color:G,letterSpacing:".1em",marginBottom:8}}>ORDER CONFIRMED!</h2>
            <p style={{color:DX,marginBottom:14,fontSize:14,lineHeight:1.5}}>Payment successful! We'll contact you to confirm delivery details.</p>
            <div style={{background:D4,borderRadius:8,padding:10,marginBottom:18,fontFamily:"monospace",fontSize:12,color:G}}>REF: {ref}</div>
            <a href={`https://wa.me/${CONFIG.whatsapp}?text=Hi!+My+WC26+order+ref+is+${ref}.+Please+confirm+my+delivery.`} target="_blank" rel="noreferrer"
              style={{display:"block",background:"#25D366",color:"#fff",padding:"13px",borderRadius:8,fontSize:14,fontWeight:700,textDecoration:"none",marginBottom:10}}>
              📱 Confirm on WhatsApp
            </a>
            <button onClick={()=>setRef(null)} className="bo" style={{width:"100%",padding:12,borderRadius:8,fontSize:14}}>Continue Shopping</button>
          </div>
        </>
      )}

      {/* CART SIDEBAR */}
      {showCart&&(
        <>
          <div className="ov" onClick={()=>setShowCart(false)}/>
          <div style={{position:"fixed",right:0,top:0,bottom:0,width:"min(420px,100vw)",background:D2,borderLeft:`1px solid ${BR}`,zIndex:200,display:"flex",flexDirection:"column"}}>
            <div style={{padding:"17px 22px",borderBottom:`1px solid ${BR}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3 style={{fontFamily:F,fontSize:24,letterSpacing:".1em"}}>🛒 MY CART ({cnt})</h3>
              <button onClick={()=>setShowCart(false)} style={S.close}>✕</button>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"10px 22px"}}>
              {cart.length===0?(
                <div style={{textAlign:"center",padding:"60px 20px",color:DX}}>
                  <div style={{fontSize:44,marginBottom:10}}>⚽</div>
                  <p>Your cart is empty</p>
                  <button className="bg" style={{marginTop:14,padding:"10px 24px",borderRadius:8}} onClick={()=>setShowCart(false)}>Browse Products</button>
                </div>
              ):cart.map(item=>(
                <div key={item.key} style={{display:"flex",gap:12,padding:"13px 0",borderBottom:`1px solid ${BR}`}}>
                  <div style={{width:56,height:56,background:D4,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{item.emoji}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:14,marginBottom:2}}>{item.name}</div>
                    <div style={{fontSize:11,color:DX,marginBottom:6}}>{item.o?.color} • {item.o?.size}</div>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        {["−","+"].map((sym,di)=>(
                          <button key={sym} onClick={()=>upd(item.key,di?1:-1)} style={{width:26,height:26,background:D4,border:`1px solid ${BR}`,color:TX,borderRadius:4,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>{sym}</button>
                        ))}
                        <span style={{fontSize:14,fontWeight:600,minWidth:18,textAlign:"center"}}>{item.qty}</span>
                      </div>
                      <span style={{fontFamily:F,fontSize:18,color:G}}>₦{(item.price*item.qty).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length>0&&(
              <div style={{padding:"16px 22px",borderTop:`1px solid ${BR}`}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                  <span>Total</span>
                  <span style={{fontFamily:F,fontSize:26,color:G}}>₦{tot.toLocaleString()}</span>
                </div>
                <button className="bg pu" style={{width:"100%",padding:14,borderRadius:8,fontSize:15,letterSpacing:".05em"}} onClick={()=>{setShowCart(false);setShowCO(true);}}>
                  CHECKOUT — PAY WITH PAYSTACK
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* CHECKOUT */}
      {showCO&&(
        <>
          <div className="ov" onClick={()=>setShowCO(false)}/>
          <div style={{...S.modal,width:"min(480px,92vw)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{fontFamily:F,fontSize:26,letterSpacing:".1em"}}>🔒 CHECKOUT</h3>
              <button onClick={()=>setShowCO(false)} style={S.close}>✕</button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {[["Full Name *","text","Enter your full name","name"],["Email Address *","email","your@email.com","email"],["Phone Number *","tel","+234 800 000 0000","phone"],["Delivery Address","text","Street, City, State","addr"]].map(([l,t,ph,k])=>(
                <div key={k}><label>{l}</label><input type={t} placeholder={ph} value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}/></div>
              ))}
              <div style={{background:D3,borderRadius:10,padding:14,border:`1px solid ${BR}`}}>
                <div style={{fontSize:11,color:DX,letterSpacing:".1em",textTransform:"uppercase",marginBottom:10,fontWeight:600}}>Order Summary</div>
                {cart.map(i=>(
                  <div key={i.key} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4}}>
                    <span>{i.name} ×{i.qty}</span>
                    <span style={{color:G}}>₦{(i.price*i.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{borderTop:`1px solid ${BR}`,marginTop:10,paddingTop:10,display:"flex",justifyContent:"space-between",fontWeight:700}}>
                  <span>TOTAL</span>
                  <span style={{fontFamily:F,fontSize:22,color:G}}>₦{tot.toLocaleString()}</span>
                </div>
              </div>
              <button className="bg pu" style={{width:"100%",padding:14,borderRadius:8,fontSize:15,letterSpacing:".05em"}} onClick={pay}>
                🔒 PAY ₦{tot.toLocaleString()} NOW
              </button>
              <p style={{fontSize:11,color:DX,textAlign:"center"}}>🔐 Secured by Paystack • Cards, Bank Transfer & USSD</p>
            </div>
          </div>
        </>
      )}

      {/* PRODUCT MODAL */}
      {selProd&&(
        <>
          <div className="ov" onClick={()=>setSelProd(null)}/>
          <div style={{...S.modal,width:"min(510px,92vw)"}}>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:8}}>
              <button onClick={()=>setSelProd(null)} style={S.close}>✕</button>
            </div>
            <div style={{display:"flex",gap:22,flexWrap:"wrap"}}>
              <div style={{width:150,height:150,background:D4,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:68,flexShrink:0,animation:"float 3s ease infinite"}}>{selProd.emoji}</div>
              <div style={{flex:1,minWidth:180}}>
                {selProd.badge&&(()=>{const bs=BADGE(selProd.badge);return bs?<div style={{display:"inline-block",fontSize:10,fontWeight:700,letterSpacing:".05em",padding:"3px 8px",borderRadius:4,textTransform:"uppercase",marginBottom:8,background:bs.bg,color:bs.c,border:`1px solid ${bs.bdr}`}}>{selProd.badge}</div>:null;})()}
                <h2 style={{fontFamily:F,fontSize:28,letterSpacing:".1em",marginBottom:6}}>{selProd.name}</h2>
                <p style={{fontSize:13,color:DX,marginBottom:13,lineHeight:1.6}}>{selProd.desc}</p>
                <div style={{fontFamily:F,fontSize:32,color:G,marginBottom:16}}>₦{selProd.price.toLocaleString()}</div>
                {[["Colour","color",selProd.colors],["Size","size",selProd.sizes]].map(([lbl,key,vals])=>(
                  <div key={key} style={{marginBottom:12}}>
                    <label>{lbl}</label>
                    <select value={opts[key]||vals[0]} onChange={e=>setOpts(o=>({...o,[key]:e.target.value}))}>
                      {vals.map(v=><option key={v}>{v}</option>)}
                    </select>
                  </div>
                ))}
                <button className="bg" style={{width:"100%",padding:14,borderRadius:8,fontSize:15}} onClick={()=>add(selProd,opts)}>
                  🛒 ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── AI AGENT BUBBLE */}
      {!showAI&&(
        <button onClick={()=>setShowAI(true)} className="bg pu"
          style={{position:"fixed",bottom:24,right:24,width:60,height:60,borderRadius:"50%",fontSize:24,display:"flex",alignItems:"center",justifyContent:"center",zIndex:90,boxShadow:`0 4px 22px rgba(240,192,64,.5)`}}>
          ⚽
        </button>
      )}

      {/* ── AI AGENT CHAT */}
      {showAI&&(
        <div style={{position:"fixed",bottom:24,right:24,width:"min(360px,calc(100vw - 28px))",height:480,background:D2,border:`1px solid ${BR}`,borderRadius:16,zIndex:150,display:"flex",flexDirection:"column",boxShadow:`0 20px 60px rgba(0,0,0,.65),0 0 40px rgba(240,192,64,.08)`}}>
          <div style={{padding:"12px 16px",background:`linear-gradient(135deg,${D4},#1a1a30)`,borderBottom:`1px solid ${BR}`,borderRadius:"16px 16px 0 0",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,background:G,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>⚽</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:14}}>WC26 Shopping Bot</div>
              <div style={{fontSize:11,color:"#4ade80",display:"flex",alignItems:"center",gap:5}}>
                <span style={{width:6,height:6,background:"#4ade80",borderRadius:"50%",display:"inline-block"}}/>
                Online · Powered by Claude AI
              </div>
            </div>
            <button onClick={()=>setShowAI(false)} style={{background:"none",border:"none",color:DX,cursor:"pointer",fontSize:18}}>✕</button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:m.r==="u"?"flex-end":"flex-start"}}>
                <div style={{maxWidth:"82%",padding:"10px 13px",borderRadius:m.r==="u"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.r==="u"?`linear-gradient(135deg,${Gd},${G})`:`${D4}`,color:m.r==="u"?"#000":TX,fontSize:13,lineHeight:1.5,border:m.r==="a"?`1px solid ${BR}`:"none"}}>
                  {m.t}
                </div>
              </div>
            ))}
            {thinking&&(
              <div style={{display:"flex",justifyContent:"flex-start"}}>
                <div style={{padding:"10px 14px",borderRadius:"16px 16px 16px 4px",background:D4,border:`1px solid ${BR}`,fontSize:16,letterSpacing:4,color:G}}>⚽⚽⚽</div>
              </div>
            )}
            <div ref={chatEnd}/>
          </div>
          <div style={{padding:"10px 12px",borderTop:`1px solid ${BR}`,display:"flex",gap:8}}>
            <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!thinking&&ask()}
              placeholder="Ask about products..." style={{flex:1,borderRadius:20,padding:"8px 12px",fontSize:13}}/>
            <button onClick={ask} disabled={thinking} className="bg" style={{padding:"8px 14px",borderRadius:20,fontSize:14,flexShrink:0}}>↑</button>
          </div>
        </div>
      )}
    </div>
  );
}
