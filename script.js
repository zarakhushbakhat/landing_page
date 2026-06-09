const cvs=document.getElementById('cvs');
const cx=cvs.getContext('2d');
let W,H,pts=[];
function resize(){W=cvs.width=window.innerWidth;H=cvs.height=window.innerHeight}
resize();window.addEventListener('resize',resize);
function Pt(){
  this.x=Math.random()*W;this.y=Math.random()*H;
  this.r=Math.random()*1.4+.3;
  this.vx=(Math.random()-.5)*.28;this.vy=(Math.random()-.5)*.28;
  this.a=Math.random()*.45+.1;
  this.c=Math.random()>.5?'99,102,241':'34,211,238';
}
for(let i=0;i<130;i++)pts.push(new Pt());
function draw(){
  cx.clearRect(0,0,W,H);
  pts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=W;if(p.x>W)p.x=0;
    if(p.y<0)p.y=H;if(p.y>H)p.y=0;
    cx.beginPath();cx.arc(p.x,p.y,p.r,0,Math.PI*2);
    cx.fillStyle=`rgba(${p.c},${p.a})`;cx.fill();
  });
  for(let i=0;i<pts.length;i++){
    for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<90){
        cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);
        cx.strokeStyle=`rgba(99,102,241,${.05*(1-d/90)})`;cx.lineWidth=.5;cx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
draw();

// ── NAV ──
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',scrollY>40);
});

// ── HAMBURGER ──
const hamBtn=document.getElementById('ham');
const mobM=document.getElementById('mobmenu');
hamBtn.addEventListener('click',()=>{
  hamBtn.classList.toggle('open');
  mobM.classList.toggle('open');
});
function closeMob(){hamBtn.classList.remove('open');mobM.classList.remove('open')}

// ── PARALLAX ──
document.addEventListener('mousemove',e=>{
  const cx2=window.innerWidth/2,cy2=window.innerHeight/2;
  const dx=(e.clientX-cx2)/cx2,dy=(e.clientY-cy2)/cy2;
  const s=document.getElementById('scene');
  if(s)s.style.transform=`translate(${dx*12}px,${dy*9}px)`;
});

// ── SCROLL REVEAL ──
const obs=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'),i*120);
      obs.unobserve(e.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));