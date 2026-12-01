(()=>{const c=document.getElementById("net"),x=c.getContext("2d");let W,H,m={x:-999,y:-999};
  const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener("resize",rs);addEventListener("mousemove",e=>m={x:e.clientX,y:e.clientY});
  const P=Array.from({length:Math.min(70,innerWidth/18)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}));
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  (function f(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    x.fillStyle="rgba(34,211,238,.5)";x.fillRect(p.x,p.y,2,2);
    for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle=`rgba(34,211,238,${.12*(1-d/120)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
    const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<150){x.strokeStyle=`rgba(34,211,238,${.3*(1-d/150)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}});requestAnimationFrame(f)})()})();
