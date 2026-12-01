import React,{useState,useEffect,useRef} from 'react';
import htm from 'htm';
const html=htm.bind(React.createElement);

/* ====== EDIT ME ====== */
const CFG={
  name:"Sashank Marasini",
  email:"sashankm095@gmail.com",
  linkedin:"https://www.linkedin.com/in/sashank-marasini-391998253/",
  github:"https://github.com/SashankMarasini",
  cv:"assets/Sashank_Marasini_CV.pdf",
  photo:"assets/sashank.jpg",            // put your photo in client/public/assets/
};
/* ===================== */

const dv=(n,v="original")=>`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-${v}.svg`;
const SKILLS=[
 ["HTML",dv("html5"),"Languages",90],["CSS",dv("css3"),"Languages",85],["JavaScript",dv("javascript"),"Languages",80],
 ["Python",dv("python"),"Languages",70],["Java",dv("java"),"Languages",75],["SQL",dv("mysql"),"Databases",75],
 ["React",dv("react"),"Web",70],["Node.js",dv("nodejs"),"Web",65],["Express",dv("express"),"Web",65],["Bootstrap",dv("bootstrap"),"Web",75],
 ["MongoDB",dv("mongodb"),"Databases",65],["Oracle",dv("oracle"),"Databases",60],["MySQL",dv("mysql"),"Databases",75],
 ["Git",dv("git"),"Tools",75],["VS Code",dv("vscode"),"Tools",90],["Maven",dv("maven"),"Tools",60],["AWS",dv("amazonwebservices","plain-wordmark"),"Cloud",55]
];
const CATS=["All","Languages","Web","Databases","Tools","Cloud"];
const PROJECTS=[
 {t:"Corexa – Online Gaming Store",d:"A Java web application built with JSP, Servlets and Maven on a MySQL database. It has a responsive storefront, secure database integration and tools for managing the business.",tools:["Java","JSP","Servlets","Maven","MySQL","HTML","CSS","JavaScript"],art:"corexa"},
 {t:"CharBird – Online Meal Ordering",d:"A full-stack MERN app where customers browse a menu, build an order and place it online, with a back end that stores and tracks every order.",tools:["MongoDB","Express","React","Node.js"],art:"charbird"},
 {t:"Smart Parking System",d:"An IoT concept that detects whether each parking slot is free and shows live availability, so drivers spend less time circling.",tools:["IoT","Sensors","Microcontroller"],art:"iot"},
 {t:"Intemporelle – Watch Showcase",d:"A watch showcase website with a clean layout, product sections and light interactivity for smooth browsing.",tools:["HTML","CSS","JavaScript"],img:"assets/intemporelle.png"},
 {t:"We Care – Beauty Billing System",d:"A Python billing tool for a cosmetics store that records items, calculates totals and generates invoices.",tools:["Python"],img:"assets/wecare.png",dark:1},
 {t:"Gym Management System",d:"A Java system for managing member records, tracking fees, running basic reports and maintaining gym plans and policies.",tools:["Java"],img:"assets/gym.png"}
];
const NAV=[["about","About"],["skills","Skills"],["projects","Projects"],["shell","Terminal"],["contact","Contact"]];

function useType(words){
  const [t,setT]=useState(""),s=useRef({w:0,c:0,d:0});
  useEffect(()=>{const id=setInterval(()=>{const o=s.current,w=words[o.w];
    if(!o.d){o.c++;if(o.c>=w.length+12)o.d=1}else{o.c--;if(o.c<=0){o.d=0;o.w=(o.w+1)%words.length}}
    setT(w.slice(0,Math.max(0,Math.min(o.c,w.length))))},85);return()=>clearInterval(id)},[]);
  return t;
}
function Rv({children,cls="",...p}){
  const r=useRef();
  useEffect(()=>{const io=new IntersectionObserver(e=>e[0].isIntersecting&&(r.current.classList.add("in"),io.disconnect()),{threshold:.12});io.observe(r.current);return()=>io.disconnect()},[]);
  return html`<div ref=${r} class=${"rv "+cls} ...${p}>${children}</div>`;
}
function Count({to}){
  const [n,setN]=useState(0),r=useRef();
  useEffect(()=>{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();let i=0;const id=setInterval(()=>{i++;setN(Math.round(to*i/30));i>=30&&clearInterval(id)},35)}});io.observe(r.current);return()=>io.disconnect()},[]);
  return html`<b ref=${r}>${n}+</b>`;
}

function Boot({done}){
  const L=["> booting sashank.dev v1.0","> loading modules: react, node, java, sql","> mounting /projects … 6 found","> verifying secure connection … ok","> status: ready to build"];
  const [p,setP]=useState(0),[out,setOut]=useState(false);
  const fin=()=>{setOut(true);setTimeout(done,500)};
  useEffect(()=>{const t=setInterval(()=>setP(x=>x+2),45);return()=>clearInterval(t)},[]);
  useEffect(()=>{if(p>=100)setTimeout(fin,350)},[p>=100]);
  const n=Math.min(L.length,Math.floor(p/18)+1);
  return html`<div class=${"boot"+(out?" out":"")}>
    <div class="term" style=${{width:"min(640px,92vw)"}}>
      <div class="th"><i></i><i></i><i></i><span>sashank@portfolio: ~/boot</span></div>
      <div class="tb">${L.slice(0,n).map((l,i)=>html`<p key=${i} class=${i==n-1&&p<100?"w":"m"}>${l}</p>`)}
        <div class="prog"><div style=${{width:Math.min(p,100)+"%"}}></div></div>
        <p class="w">[${Math.min(p,100)}%] ${p>=100?"ready":"initializing"} <span class="cur"></span></p></div>
      <button class="skip" onClick=${fin}>skip intro ›</button>
    </div></div>`;
}

function Hero(){
  const role=useType(["Web Developer","Full-Stack (MERN) Builder","Java & SQL Developer","Curious IoT Tinkerer"]);
  return html`<section class="hero" id="home">
    <div>
      <span class="badge"><i></i>Open to internships & freelance work</span>
      <h1>Sashank Marasini</h1>
      <div class="role">${role}<span class="cur"></span></div>
      <div class="tags"><span class="tag">[ WEB_DEV ]</span><span class="tag">[ MERN_STACK ]</span><span class="tag">[ JAVA_SQL ]</span><span class="tag">[ IoT ]</span></div>
      <p class="lead">I build responsive, user-centric web applications, from the database to the interface.</p>
      <div class="row">
        <a class="btn" href=${CFG.cv} download>↓ download_cv.pdf</a>
        <a class="btn g" href="#projects">view_projects()</a>
        <a class="btn g" href="#contact">init_contact()</a>
      </div>
    </div>
    <div class="term hterm">
      <div class="th"><i></i><i></i><i></i><span>sashank@portfolio: ~</span></div>
      <div class="tb">
        <p>> whoami</p><p class="w">sashank — student @ Islington College (BIC)</p>
        <p>> stack --list</p><p class="w">[html, css, js, react, node, java, sql, python]</p>
        <p>> focus</p><p class="w">full-stack web · databases · IoT</p>
        <p>> status</p><p class="w">online, ready to build</p>
        <p>> sashank@portfolio:~$ <span class="cur"></span></p>
      </div></div></section>`;
}

function About(){
  const [ok,setOk]=useState(true);
  return html`<section id="about"><${Rv}>
    <h2>About me</h2><div class="sub">// who is behind the code</div>
    <div class="about">
      <div class="photo">${ok&&html`<img src=${CFG.photo} alt="Sashank Marasini" onError=${()=>setOk(false)}/>`}<span></span>${ok&&null}<em class="ph">your photo goes here<br/>assets/sashank.jpg</em></div>
      <div>
        <p>Hi, I’m Sashank, a BSc (Hons) Computing student at Islington College in Kathmandu, studying with London Metropolitan University. I enjoy turning ideas into responsive web apps that are quick to use and easy to maintain.</p>
        <p>My work covers the whole stack: HTML, CSS and JavaScript on the front end, React and Node for MERN projects, and Java, SQL and Oracle for data-heavy back ends. I also like debugging, optimising queries and exploring IoT.</p>
        <p>Away from the keyboard I’m finishing AWS Academy courses in cloud, data engineering and machine learning, and I’m looking for an internship where I can ship real features and learn from a team.</p>
        <div class="stats">
          <div class="stat"><${Count} to=${6}/><small>projects built</small></div>
          <div class="stat"><${Count} to=${5}/><small>languages</small></div>
          <div class="stat"><${Count} to=${4}/><small>AWS courses</small></div>
          <div class="stat"><${Count} to=${2}/><small>years of study</small></div>
        </div>
      </div></div>
    <div class="tl">
      <div><small>2024 – present</small><h3>BSc (Hons) Computing</h3><p>Islington College · London Metropolitan University, Kathmandu</p></div>
      <div><small>AWS Academy</small><h3>Cloud Foundations · Data Engineering · ML Foundations · ML for NLP</h3></div>
      <div><small>2022 – 2024</small><h3>NEB (SLC)</h3><p>Little Flower School, Birtamode, Jhapa</p></div>
    </div></${Rv}></section>`;
}

function Tilt({s}){
  const r=useRef(),[w,setW]=useState(0);
  useEffect(()=>{const t=setTimeout(()=>setW(s[3]),150);return()=>clearTimeout(t)},[]);
  const mv=e=>{const b=r.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;r.current.style.transform=`perspective(600px) rotateY(${x*18}deg) rotateX(${-y*18}deg) scale(1.04)`};
  return html`<div class="sk" ref=${r} onMouseMove=${mv} onMouseLeave=${()=>r.current.style.transform=""}>
    <img src=${s[1]} alt="" loading="lazy" onError=${e=>e.target.style.display="none"}/><b>${s[0]}</b>
    <div class="lv"><i style=${{width:w+"%"}}></i></div><small>${s[3]}%</small></div>`;
}
function Skills(){
  const [c,setC]=useState("All");
  return html`<section id="skills"><${Rv}>
    <h2>Skills</h2><div class="sub">// hover the cards, filter by category</div>
    <div class="tabs">${CATS.map(k=>html`<button key=${k} class=${c==k?"on":""} onClick=${()=>setC(k)}>${k}</button>`)}</div>
    <div class="sg">${SKILLS.filter(s=>c=="All"||s[2]==c).map(s=>html`<${Tilt} key=${s[0]+c} s=${s}/>`)}</div>
    <p style=${{color:"var(--mu)",fontSize:".8rem",marginTop:"18px",fontFamily:"var(--mono)"}}>Soft skills: communication, teamwork, time management, problem solving, adaptability.</p>
  </${Rv}></section>`;
}

function Art({k}){
  const g={corexa:["#0891b2","#6366f1"],charbird:["#f59e0b","#ef4444"],iot:["#22c55e","#0891b2"]}[k];
  const shapes={
    corexa:html`<rect x="110" y="62" width="180" height="82" rx="38" fill="#0f172a" stroke="#fff" stroke-width="3"/><path d="M148 88v28M134 102h28" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="238" cy="94" r="8" fill="#fff"/><circle cx="260" cy="112" r="8" fill="#fff"/>`,
    charbird:html`<ellipse cx="190" cy="108" rx="60" ry="44" fill="#fff"/><circle cx="238" cy="78" r="26" fill="#fff"/><path d="M260 76l28 8-28 10z" fill="#0f172a"/><circle cx="244" cy="72" r="4" fill="#0f172a"/><path d="M175 150l-6 22M205 150l6 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    iot:html`<rect x="140" y="60" width="120" height="100" rx="14" fill="#0f172a" stroke="#fff" stroke-width="3"/><text x="200" y="130" text-anchor="middle" font-size="62" font-weight="800" font-family="sans-serif" fill="#fff">P</text><path d="M168 38a46 46 0 0 1 64 0M180 50a30 30 0 0 1 40 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
  }[k];
  return html`<svg viewBox="0 0 400 200" role="img" aria-label=${k+" illustration"}><defs><linearGradient id=${"g"+k} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color=${g[0]}/><stop offset="1" stop-color=${g[1]}/></linearGradient></defs><rect width="400" height="200" fill=${"url(#g"+k+")"}/>${shapes}</svg>`;
}
const norm=p=>({t:p.title,d:p.description,tools:p.tools||[],art:p.art,img:p.img,dark:p.dark,gh:p.github||CFG.github,live:p.live});
function Projects(){
  const [list,setList]=useState(PROJECTS.map(p=>({...p,gh:CFG.github})));
  useEffect(() => {
    fetch("https://portfolio2-0-8gvq.onrender.com/api/projects")
      .then(r => {
        if (!r.ok) throw new Error("Failed to load projects");
        return r.json();
      })
      .then(d => {
        if (d.length) setList(d.map(norm));
      })
      .catch(err => console.error("Projects loading error:", err));
  }, []);
  return html`<section id="projects"><${Rv}>
    <h2>Projects</h2><div class="sub">// things I’ve built (loaded from MongoDB)</div>
    <div class="pg">${list.map(p=>html`<article class="pc" key=${p.t}>
      <div class="pi" style=${p.dark?{background:"#334155"}:{}}>${p.art?html`<${Art} k=${p.art}/>`:html`<img src=${p.img} alt=${p.t+" logo"} loading="lazy"/>`}</div>
      <div class="pb"><h3>${p.t}</h3><p>${p.d}</p>
        <div class="tg">${p.tools.map(t=>html`<span key=${t}>${t}</span>`)}</div>
        <div class="row" style=${{gap:"16px"}}><a href=${p.gh} target="_blank" rel="noopener">GitHub ↗</a>${p.live&&html`<a href=${p.live} target="_blank" rel="noopener">Live demo ↗</a>`}</div></div></article>`)}</div>
  </${Rv}></section>`;
}
function Shell(){
  const [log,setLog]=useState([["m","Try: help"]]),[v,setV]=useState(""),box=useRef();
  const R={
    help:"commands: about · skills · projects · contact · resume · whoami · clear · sudo hire-me",
    about:"Sashank Marasini — web developer, BSc (Hons) Computing @ Islington College.",
    whoami:"a curious builder who likes shipping things that work.",
    skills:"html css js react node express mongodb java sql oracle python git aws",
    projects:"corexa · charbird · smart-parking · intemporelle · we-care · gym-mgmt",
    contact:"sashankm095@gmail.com — or use the form below.",
    "sudo hire-me":"[sudo] permission granted ✔ Sashank has been added to your team. Say hello below!"
  };
  const run=e=>{e.preventDefault();const c=v.trim().toLowerCase();setV("");
    if(c=="clear")return setLog([]);
    if(c=="resume"){window.open(CFG.cv);}
    setLog(l=>[...l,["w","$ "+v],["c",c=="resume"?"opening resume…":R[c]||`command not found: ${c}. type help`]])};
  useEffect(()=>{box.current.scrollTop=1e5},[log]);
  return html`<section id="shell"><${Rv}>
    <h2>Interactive terminal</h2><div class="sub">// type a command, recruiters welcome</div>
    <div class="term sh"><div class="th"><i></i><i></i><i></i><span>guest@sashank.dev</span></div>
      <div class="tb" ref=${box} onClick=${e=>e.currentTarget.querySelector("input").focus()}>
        ${log.map((l,i)=>html`<p key=${i} class=${l[0]=="w"?"w":l[0]=="m"?"m":""}>${l[1]}</p>`)}
        <form onSubmit=${run}><span>$</span><input value=${v} onInput=${e=>setV(e.target.value)} aria-label="terminal input" autoComplete="off" spellCheck="false"/></form>
      </div></div></${Rv}></section>`;
}

const Ico={
  li:html`<svg viewBox="0 0 24 24"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3Zm-1.5-10.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S13 13 13 14.3V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.9-1.5c3.1 0 3.7 2 3.7 4.7Z"/></svg>`,
  gh:html`<svg viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  ml:html`<svg viewBox="0 0 24 24"><path d="M2 5.500A1.500 1.500 0 0 1 3.500 4h17A1.500 1.500 0 0 1 22 5.500v13a1.500 1.500 0 0 1-1.500 1.500h-17A1.500 1.500 0 0 1 2 18.500Zm2.200.5L12 12.200 19.800 6Zm15.800 1.800-8 6.300-8-6.300V18h16Z"/></svg>`
};
function Contact(){
  const [st,setSt]=useState(["",""]);
  const send=async e=>{e.preventDefault();const f=e.target;setSt(["","sending…"]);
    const body=Object.fromEntries(new FormData(f));
    try{const r=await fetch("https://portfolio2-0-8gvq.onrender.com/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();
      if(r.ok){setSt(["ok","Message sent. I’ll reply soon."]);f.reset()}else setSt(["er",d.error||"Could not send. Please email me directly."])}
    catch{setSt(["er","Network error. Please email me directly."])}};
  return html`<section id="contact"><${Rv}>
    <h2>Contact me</h2><div class="sub">// let’s build something together</div>
    <div class="ct">
      <div class="cl">
        <a href=${CFG.linkedin} target="_blank" rel="noopener">${Ico.li}<div><b>LinkedIn</b><small>sashank-marasini</small></div></a>
        <a href=${CFG.github} target="_blank" rel="noopener">${Ico.gh}<div><b>GitHub</b><small>SashankMarasini</small></div></a>
        <a href=${"mailto:"+CFG.email}>${Ico.ml}<div><b>Email</b><small>${CFG.email}</small></div></a>
      </div>
      <form class="f" onSubmit=${send}>
        <input name="website" style=${{display:"none"}} tabIndex="-1" autoComplete="off"/>
        <label>Name<input name="name" required placeholder="Your name"/></label>
        <label>Email<input name="email" type="email" required placeholder="you@company.com"/></label>
        <label>Organization<input name="organization" placeholder="Company or school"/></label>
        <label>Message<textarea name="message" rows="5" required placeholder="How can I help?"></textarea></label>
        <button class="btn" type="submit" disabled=${st[1]=="sending…"}>send_message()</button>
        <div class=${"st "+st[0]} role="status">${st[1]}</div>
      </form>
    </div></${Rv}></section>`;
}

function Palette({close}){
  const [q,setQ]=useState("");
  const items=[...NAV.map(n=>[n[1],()=>location.hash=n[0]]),["Download CV",()=>window.open(CFG.cv)],["Open GitHub",()=>window.open(CFG.github)],["Open LinkedIn",()=>window.open(CFG.linkedin)]].filter(i=>i[0].toLowerCase().includes(q.toLowerCase()));
  return html`<div class="pal" onClick=${close}><div onClick=${e=>e.stopPropagation()}>
    <input autoFocus placeholder="Jump to…" value=${q} onInput=${e=>setQ(e.target.value)} onKeyDown=${e=>e.key=="Enter"&&items[0]&&(items[0][1](),close())}/>
    ${items.map(i=>html`<button key=${i[0]} onClick=${()=>{i[1]();close()}}>${i[0]}</button>`)}</div></div>`;
}

function App(){
  const [boot,setBoot]=useState(true),[pal,setPal]=useState(false),[sc,setSc]=useState(0);
  useEffect(()=>{
    const k=e=>{if((e.ctrlKey||e.metaKey)&&e.key=="k"){e.preventDefault();setPal(p=>!p)}if(e.key=="Escape")setPal(false)};
    const s=()=>setSc(scrollY/(document.body.scrollHeight-innerHeight)*100);
    addEventListener("keydown",k);addEventListener("scroll",s);return()=>{removeEventListener("keydown",k);removeEventListener("scroll",s)}},[]);
  return html`<div>
    ${boot&&html`<${Boot} done=${()=>setBoot(false)}/>`}
    <div class="bar" style=${{width:sc+"%"}}></div>
    <nav><a class="logo" href="#home"><b>SM</b>sashank<span style=${{color:"var(--c)"}}>.dev</span></a>
      <div class="links">${NAV.slice(0,3).map(n=>html`<a key=${n[0]} href=${"#"+n[0]}>${n[1]}</a>`)}<a href="#contact" class="btn">Execute_Contact()</a></div></nav>
    <main><${Hero}/><${About}/><${Skills}/><${Projects}/><${Shell}/><${Contact}/></main>
    <footer>© ${new Date().getFullYear()} Sashank Marasini · built with React</footer>
    <div class="hint">Ctrl + K</div>
    ${pal&&html`<${Palette} close=${()=>setPal(false)}/>`}
  </div>`;
}
export default App;

