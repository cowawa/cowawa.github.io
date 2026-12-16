'use strict';
window.LAB_CONFIG={
circle:['Angle θ',0,360,60,'°'],derivative:['Position u',-3.14,3.14,.7,'rad'],voltagewave:['Phase constant β',1,4,2,'rad/unit'],wave:['Wave number k',1,4,2,'rad/unit'],standing:['Wave number k',1,3,1.5,'rad/unit'],lineStanding:['Phase ωt',0,6.283,0,'rad'],lissajous:['Phase θ',0,6.283,1,'rad'],normal:['Standard deviation σ',.4,1.8,1,''],bivariate:['Correlation ρ',-.85,.85,.4,''],vectors:['Angle between vectors',15,165,60,'°'],dot:['Angle between vectors',0,180,60,'°'],projection:['Angle between vectors',10,170,50,'°'],cross:['Angle between vectors',15,165,60,'°'],convolution:['Shift t',0,2,1,'s'],shear:['Shear factor s',-1.5,1.5,.6,''],quadratic:['Coefficient of v²',.3,3,2.5,''],reflection:['Incidence angle θᵢ',0,75,40,'°'],snell:['Incidence angle θ₁',0,75,30,'°'],step:['Time constant τ',.3,2.5,1,'s'],lc:['Phase ωt',0,6.283,0,'rad']};
Object.assign(window.LAB_CONFIG,{chargefield:['Observation radius r',.5,2,1,'m'],rcdischarge:['Discharge time t',0,5,1,'s'],gradientfield:['Observation point x',-1,1,.6,''],projectile:['Launch angle θ',15,75,45,'°'],idealgas:['Gas volume V',10,40,24,'L'],logistic:['Growth rate r',.1,1,.5,'h⁻¹']});
window.VisualLab=class{
constructor(canvas,model='cross',value=60){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.model=model;this.value=value;this.mode=3;this.autoView=false;this.blend=1;this.yaw=-.55;this.pitch=.35;this.time=0;this.paused=matchMedia('(prefers-reduced-motion: reduce)').matches;this.active=true;this.last=0;this.drag=null;canvas.addEventListener('pointerdown',e=>{this.drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(this.drag&&this.mode===3){this.yaw+=(e.clientX-this.drag[0])*.008;this.pitch=Math.max(-1.2,Math.min(1.2,this.pitch+(e.clientY-this.drag[1])*.008));this.drag=[e.clientX,e.clientY]}});canvas.addEventListener('pointerup',()=>this.drag=null);canvas.addEventListener('pointercancel',()=>this.drag=null);this.frame=t=>{if(this.active){if(!this.paused)this.time+=Math.min(.05,(t-(this.last||t))/1000);this.draw()}this.last=t;requestAnimationFrame(this.frame)};requestAnimationFrame(this.frame)}
set(model,value){this.model=model;this.value=value;this.time=0;this.yaw=-.55;this.pitch=.35;this.active=true}
P(a){let[x,y,z]=a;const b=this.blend;let yaw=this.yaw*b,pitch=this.pitch*b;if(b>0){let xx=x*Math.cos(yaw)+z*Math.sin(yaw),zz=-x*Math.sin(yaw)+z*Math.cos(yaw);let yy=y*Math.cos(pitch)-zz*Math.sin(pitch);z=y*Math.sin(pitch)+zz*Math.cos(pitch);x=xx;y=yy}const d=6/(6+b*z);return [this.W/2+x*this.S*d,this.H*.54-y*this.S*d]}
line(points,color='#334f51',width=1,dash=[]){const c=this.ctx;c.beginPath();points.forEach((p,i)=>{let[x,y]=this.P(p);i?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])}
poly(points,color){const c=this.ctx;c.beginPath();points.forEach((p,i)=>{let[x,y]=this.P(p);i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.fillStyle=color;c.fill()}
dot(p,color='#efbd6e',radius=5){const [x,y]=this.P(p),c=this.ctx;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fillStyle=color;c.fill()}
text(p,t,color='#a5b6b7',dx=10,dy=-10){let[x,y]=this.P(p);const c=this.ctx;c.font='15px "DM Sans",sans-serif';c.fillStyle=color;c.fillText(t,x+dx,y+dy)}
arrow(a,b,color,label){this.line([a,b],color,3);const A=this.P(a),B=this.P(b),ang=Math.atan2(B[1]-A[1],B[0]-A[0]),c=this.ctx;c.beginPath();c.moveTo(B[0],B[1]);c.lineTo(B[0]-12*Math.cos(ang-.38),B[1]-12*Math.sin(ang-.38));c.lineTo(B[0]-12*Math.cos(ang+.38),B[1]-12*Math.sin(ang+.38));c.closePath();c.fillStyle=color;c.fill();if(label)this.text(b,label,color)}
curve(fn,min,max,color,width=3,n=100){this.line(Array.from({length:n+1},(_,i)=>fn(min+(max-min)*i/n)),color,width)}
grid(){for(let n=-2;n<=2;n+=.5){this.line([[n,-1.5,0],[n,1.5,0]],'#20383e');this.line([[-2,n,0],[2,n,0]],'#20383e')}this.line([[-2.3,0,0],[2.3,0,0]],'#577478');this.line([[0,-1.6,0],[0,1.8,0]],'#577478')}
draw(){const target=this.autoView?(1-Math.cos(2*Math.PI*this.time/16))/2:(this.mode===3?1:0);this.blend=this.autoView?target:this.blend+(target-this.blend)*.10;const c=this.ctx,rect=this.canvas.getBoundingClientRect();this.W=Math.max(320,rect.width);this.H=Math.max(200,rect.height);const d=Math.min(devicePixelRatio||1,2);if(this.canvas.width!==Math.round(this.W*d)||this.canvas.height!==Math.round(this.H*d)){this.canvas.width=Math.round(this.W*d);this.canvas.height=Math.round(this.H*d)}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,this.W,this.H);this.S=Math.min(this.W/5.8,this.H/4.8);const a=this.value,t=this.time,cyan='#8de4bd',gold='#efbd6e',blue='#78b8f1',purple='#ba9de7';let result='',note='Drag to rotate · 2D and 3D show the same calculation from a different viewpoint. Lengths are normalized teaching coordinates.';this.grid();
if(['vectors','dot','projection','cross'].includes(this.model)){let th=a*Math.PI/180,A=[1.5,0,0],B=[1.5*Math.cos(th),1.5*Math.sin(th),0],O=[-.6,-.5,0],shift=p=>p.map((v,i)=>v+O[i]),sum=A.map((v,i)=>v+B[i]);this.poly([O,shift(A),shift(sum),shift(B)],'#8de4bd14');this.line([shift(A),shift(sum),shift(B)],'#486760',1,[4,5]);this.arrow(O,shift(A),cyan,this.model==='projection'?'b':'a');this.arrow(O,shift(B),gold,this.model==='projection'?'a':'b');if(this.model==='vectors'){this.arrow(O,shift(sum),purple,'a+b');result=`a=(1.5,0,0), b=(${B[0].toFixed(2)},${B[1].toFixed(2)},0) · a+b=(${sum[0].toFixed(2)},${sum[1].toFixed(2)},0)`}else if(this.model==='cross'){let n=[0,0,2.25*Math.sin(th)];if(this.blend<.03){this.dot(O,blue,9);this.dot(O,'#0b151a',3);this.text(O,'a × b: +z (out of plane)',blue,10,25)}else this.arrow(O,shift(n),blue,'a × b');result=`|a × b| = 2.25 sin(${a.toFixed(0)}°) = ${(2.25*Math.sin(th)).toFixed(3)} · equal to the parallelogram area.`}else{this.arrow(O,shift([B[0],0,0]),purple,this.model==='projection'?'proj_b a':'projₐ b');this.line([shift(B),shift([B[0],0,0])],gold,1,[4,5]);result=this.model==='dot'?`a · b = 2.25 cos(${a.toFixed(0)}°) = ${(2.25*Math.cos(th)).toFixed(3)}`:`proj_b a = (${B[0].toFixed(3)}, 0, 0) · the vertical component ${B[1].toFixed(3)} is perpendicular to b.`}}
else if(this.model==='circle'){let th=a*Math.PI/180;this.curve(u=>[Math.cos(u),Math.sin(u),0],0,2*Math.PI,cyan);this.arrow([0,0,0],[Math.cos(th),Math.sin(th),0],gold,'z');this.line([[Math.cos(th),0,0],[Math.cos(th),Math.sin(th),0],[0,Math.sin(th),0]],purple,2,[4,4]);this.text([1.8,0,0],'Re');this.text([0,1.5,0],'Im');result=`Re z = ${Math.cos(th).toFixed(3)} · Im z = ${Math.sin(th).toFixed(3)} · |z| = 1`;note='The complex plane set into 3D space. No new physical component is added.'}
else if(this.model==='derivative'){this.curve(u=>[u*.65,Math.sin(u),0],-3.14,3.14,cyan);this.curve(u=>[u*.65,Math.sin(a)+Math.cos(a)*(u-a),0],a-.8,a+.8,gold);this.dot([a*.65,Math.sin(a),0]);this.text([2.1,0,0],'u');result=`u=${a.toFixed(2)} rad · sin u=${Math.sin(a).toFixed(3)} · slope cos u=${Math.cos(a).toFixed(3)}`}
else if(['wave','voltagewave','standing','lineStanding'].includes(this.model)){let line=this.model==='lineStanding',st=this.model==='standing',phase=line?a+t:t,k=line?Math.PI:a;const fn=x=>line?1.2*Math.cos(k*x)*Math.cos(phase):st?1.2*Math.sin(k*x)*Math.cos(phase):.8*Math.sin(k*x-phase);this.curve(x=>[x,fn(x),0],-2,line?0:2,cyan);this.dot([line?-1:.4,fn(line?-1:.4),0]);this.text([1.7,-1.3,0],line?'z / (λ/2)':this.model==='voltagewave'?'z':'x');result=line?`v/V₀=2 cos(βz) cos(ωt) · load z=0 · phase ${(phase%(2*Math.PI)).toFixed(2)} rad`:st?`node position x=nπ/k · node spacing π/k=${(Math.PI/k).toFixed(3)}`:`${this.model==='voltagewave'?'β':'k'}=${k.toFixed(2)}, ω=1 · phase velocity=${(1/k).toFixed(3)} (${this.model==='voltagewave'?'+z':'+x'})`;note='The curve is displacement or voltage on a plane. The 3D viewpoint does not add a third physical component.'}
else if(this.model==='lissajous'){this.curve(u=>[1.4*Math.cos(u),Math.sin(2*u),0],0,2*Math.PI,cyan);this.dot([1.4*Math.cos(a),Math.sin(2*a),0]);result=`x=cos θ=${Math.cos(a).toFixed(3)} · y=sin 2θ=${Math.sin(2*a).toFixed(3)} · display x-axis scaled by 1.4`}
else if(this.model==='normal'){const f=x=>Math.exp(-x*x/(2*a*a))/(a*Math.sqrt(2*Math.PI));this.poly([[-2,-.8,0],...Array.from({length:101},(_,i)=>{let x=-2+i*.04;return[x,-.8+f(x*1.5)*2.5,0]}),[2,-.8,0]],'#8de4bd22');this.curve(x=>[x,-.8+f(x*1.5)*2.5,0],-2,2,cyan);this.text([1.8,-.8,0],'x');result=`μ=0, σ=${a.toFixed(2)} · f(0)=${f(0).toFixed(4)} · area under the whole real line=1`;note='Plot range x=−3…3. Tails beyond the frame still count as probability. Height is density, area is probability.'}
else if(this.model==='bivariate'||this.model==='quadratic'){let normal=this.model==='bivariate';const f=(x,z)=>normal?Math.exp(-(x*x-2*a*x*z+z*z)/(2*(1-a*a)))/(2*Math.PI*Math.sqrt(1-a*a)):(x*x+a*z*z);let scaled=(x,z)=>{const zz=z*this.blend;return [x,-.9+f(x,zz)*(normal?5:.22),zz]};if(this.mode===2){this.curve(x=>scaled(x,0),-1.8,1.8,cyan);note='2D is the slice at second variable=0; 3D is the whole surface. The surface height is the computed function value.'}else{for(let z=-1.8;z<=1.81;z+=.18)this.curve(x=>scaled(x,z),-1.8,1.8,z>0?cyan:blue,1,40);for(let x=-1.8;x<=1.81;x+=.18)this.curve(z=>scaled(x,z),-1.8,1.8,'#567e76',1,40);note='Drag to rotate · 2D is the slice at second variable=0. The surface height is the computed function value.'}this.text([1.9,-.9,0],normal?'x':'u');this.text([0,-.9,1.9],normal?'y':'v');result=normal?`ρ=${a.toFixed(2)} · f(0,0)=${f(0,0).toFixed(4)} · |ρ|<1`:`q(u,v)=u²+${a.toFixed(2)}v² · q(1,1)=${(1+a).toFixed(2)} · minimum q(0,0)=0`}
else if(this.model==='convolution'){const xx=u=>-1.5+u*1.5;let lo=Math.max(0,a-1),hi=Math.min(1,a),area=Math.max(0,hi-lo);this.poly([[xx(0),-.8,0],[xx(0),.6,0],[xx(1),.6,0],[xx(1),-.8,0]],'#8de4bd33');this.line([[xx(0),-.8,0],[xx(0),.6,0],[xx(1),.6,0],[xx(1),-.8,0]],cyan,3);this.line([[xx(a-1),-.8,0],[xx(a-1),.85,0],[xx(a),.85,0],[xx(a),-.8,0]],gold,3);if(area>0)this.poly([[xx(lo),-.8,0],[xx(lo),.6,0],[xx(hi),.6,0],[xx(hi),-.8,0]],'#efbd6e55');this.text([-.8,1.2,0],'x(u) × h(t−u)',gold);result=`t=${a.toFixed(2)} s · overlap length=max(0,min(1,t)−max(0,t−1))=${area.toFixed(3)} · y(t)=${area.toFixed(3)}`;note='Both signals are 1 high and 1 second wide. The small height offset only keeps the two apart on screen.'}
else if(this.model==='shear'){const trans=(x,y)=>[x+a*y,y,0];this.poly([trans(0,0),trans(1,0),trans(1,1),trans(0,1)],'#8de4bd33');for(let v=-1;v<=1;v+=.25){this.line([trans(-1,v),trans(1,v)],cyan);this.line([trans(v,-1),trans(v,1)],cyan)}this.arrow([0,0,0],trans(1,0),gold,'A e₁');this.arrow([0,0,0],trans(0,1),purple,'A e₂');result=`A=[[1,${a.toFixed(2)}],[0,1]] · det A=1 · area of the unit square=1`}
else if(this.model==='reflection'||this.model==='snell'){let th=a*Math.PI/180,th2=Math.asin(Math.sin(th)/1.5);this.poly([[-2,0,-.8],[2,0,-.8],[2,0,.8],[-2,0,.8]],'#78b8f120');this.line([[0,-1.6,0],[0,1.6,0]],'#94a9aa',1,[5,5]);let src=[-1.7*Math.sin(th),1.7*Math.cos(th),0];this.arrow(src,[0,0,0],gold,'');this.arrow([0,0,0],[1.7*Math.sin(th),1.7*Math.cos(th),0],cyan,'reflected');if(this.model==='snell'){this.arrow([0,0,0],[1.7*Math.sin(th2),-1.7*Math.cos(th2),0],blue,'refracted');this.text([-2,1,0],'n₁=1');this.text([-2,-1,0],'n₂=1.5');result=`θ₁=${a.toFixed(1)}° · θ₂=${(th2*180/Math.PI).toFixed(2)}° · sin θ₁=1.5 sin θ₂`}else result=`θᵢ=θᵣ=${a.toFixed(1)}°`;note='Angles are measured from the dashed normal. Ray length and width do not show an energy ratio.'}
else if(this.model==='step'){this.curve(x=>[-2+x*.65,-.8+1.5*(1-Math.exp(-x/a)),0],0,6,cyan);let tt=t%6;this.dot([-2+tt*.65,-.8+1.5*(1-Math.exp(-tt/a)),0]);this.line([[-2,-.8+1.5,0],[1.9,-.8+1.5,0]],gold,1,[5,5]);this.text([1.8,-.8,0],'t / s');result=`τ=${a.toFixed(2)} s · y(τ)=0.6321 · t=${tt.toFixed(2)} s gives y=${(1-Math.exp(-tt/a)).toFixed(3)}`;note='Response from rest to a unit step. The same response replays from the start every 6 seconds.'}
else if(this.model==='lc'){let phase=a+t,ue=Math.cos(phase)**2,ub=Math.sin(phase)**2;for(const[x,h,col,label]of[[-.9,ue,gold,'electric'],[.65,ub,cyan,'magnetic']]){this.poly([[x,-1,0],[x+.6,-1,0],[x+.6,-1+2*h,0],[x,-1+2*h,0]],col+'aa');this.poly([[x+.6,-1,0],[x+.6,-1,.35],[x+.6,-1+2*h,.35],[x+.6,-1+2*h,0]],col+'55');this.poly([[x,-1+2*h,0],[x+.6,-1+2*h,0],[x+.6,-1+2*h,.35],[x,-1+2*h,.35]],col+'77');this.text([x,-1.3,0],label,col,-10,10)}result=`Uᴇ/Utotal=${ue.toFixed(3)} · Uʙ/Utotal=${ub.toFixed(3)} · sum=1`;note='Energy fractions of a lossless LC pair. Bar height is energy, not component size.'}
// Topic-specific calculated models. Geometry is educational, not product CAD.
else if(this.model==='chargefield'){
 const r=a,E=8.988/(r*r),rr=.8*r;
 this.dot([0,0,0],gold,10);this.text([0,0,0],'+1 nC',gold,12,-15);
 for(const latitude of [-.65,0,.65]){
  const cl=Math.cos(latitude),sl=Math.sin(latitude);
  this.curve(u=>[rr*cl*Math.cos(u),rr*sl,rr*cl*Math.sin(u)],0,2*Math.PI,'#39595e',1);
  for(let j=0;j<6;j++){
   const u=j*Math.PI/3,dir=[cl*Math.cos(u),sl,cl*Math.sin(u)];
   this.arrow(dir.map(v=>v*rr),dir.map(v=>v*(rr+E*.018)),cyan,'');
  }
 }
 this.dot([rr,0,0],blue,5);this.line([[0,0,0],[rr,0,0]],blue,1,[4,4]);
 this.text([rr,0,0],'r',blue,5,22);
 result=`q=+1 nC · r=${r.toFixed(2)} m · |E|=8.988/r²=${E.toFixed(3)} V/m`;
 note='Arrow length follows field magnitude. These are observation points on spheres of equal radius, not the path of a moving charge. 2D is a head-on projection.';
}
else if(this.model==='rcdischarge'){
 const seconds=a,V=5*Math.exp(-seconds),Q=100*V;
 for(const x of [-1.4,-.85]){
  this.poly([[x,-.9,-.5],[x,.9,-.5],[x,.9,.5],[x,-.9,.5]],x<-1?gold+'44':blue+'44');
  this.line([[x,-.9,-.5],[x,.9,-.5],[x,.9,.5],[x,-.9,.5],[x,-.9,-.5]],x<-1?gold:blue,2);
 }
 for(let i=0;i<8;i++){
  const y=-.7+(i%4)*.46,z=i<4?-.26:.26;
  this.dot([-1.4,y,z],gold,1+3*V/5);this.dot([-.85,y,z],blue,1+3*V/5);
 }
 this.text([-1.5,1.1,0],'+ / −',gold);this.text([-1.5,-1.2,0],'100 μF',cyan);
 this.curve(s=>[-.3+s*.48,-.9+1.8*Math.exp(-s),0],0,5,cyan,3);
 this.dot([-.3+seconds*.48,-.9+1.8*V/5,0],gold,6);
 this.line([[-.3,-.9,0],[2.1,-.9,0]],blue,1);this.text([1.8,-1.2,0],'t / s',blue,-10,0);
 result=`R=10 kΩ · C=100 μF · τ=1 s · t=${seconds.toFixed(2)} s · V=${V.toFixed(3)} V · Q=${Q.toFixed(2)} μC`;
 note='One time value drives both the voltage curve and the charge drawn on the plates. Dot size is a schematic of charge, not a count or size of electrons. Curve height 0…5 V.';
}
else if(this.model==='gradientfield'){
 const xx=a,yy=.6,f=(x,y)=>x*x+y*y;
 const pos=(x,y)=>[x,-.9+.42*f(x,y),y*this.blend];
 for(let y=-1.4;y<=1.41;y+=.28)this.curve(x=>pos(x,y),-1.4,1.4,'#42645e',1,32);
 for(let x=-1.4;x<=1.41;x+=.28)this.curve(y=>pos(x,y),-1.4,1.4,'#42645e',1,32);
 const origin=[xx,-1,yy*this.blend],grad=[2*xx,2*yy];
 this.dot(pos(xx,yy),gold,6);this.line([origin,pos(xx,yy)],gold,1,[3,4]);
 this.arrow(origin,[xx+.3*grad[0],-1,(yy+.3*grad[1])*this.blend],cyan,'∇f');
 this.text([-1.7,-1,0],'x',blue);this.text([0,-1,1.6*this.blend],'y',blue);
 result=`f=x²+y² · (x,y)=(${xx.toFixed(2)},0.60) · f=${f(xx,yy).toFixed(3)} · ∇f=(${(2*xx).toFixed(2)},1.20)`;
 note='The gold dot sits at the function value and the green vector points along the increase in the input plane. The vector is drawn at 0.3× and the height at 0.42×. 2D folds the y depth away; it is not a different function.';
}
else if(this.model==='projectile'){
 const angle=a*Math.PI/180,v=10,g=9.81,T=2*v*Math.sin(angle)/g,R=v*Math.cos(angle)*T;
 const point=s=>[-1.8+.34*v*Math.cos(angle)*s,-1+.34*(v*Math.sin(angle)*s-.5*g*s*s),0];
 this.poly([[-2,-1,-.65],[2,-1,-.65],[2,-1,.65],[-2,-1,.65]],'#8de4bd11');
 this.curve(point,0,T,cyan,3);const tt=(t%5)/5*T,p=point(tt);
 this.dot(p,gold,8);const vx=v*Math.cos(angle),vy=v*Math.sin(angle)-g*tt;
 this.arrow(p,[p[0]+vx*.045,p[1]+vy*.045,0],blue,'v');
 this.text([-1.8,-1.25,0],'0 m',blue,-10,5);this.text([1.5,-1.25,0],'x',blue,0,5);
 result=`v₀=10 m/s · θ=${a.toFixed(1)}° · t=${tt.toFixed(2)} s · flight time=${T.toFixed(3)} s · range=${R.toFixed(3)} m`;
 note='No air resistance, launch and landing at the same height. x and y share one screen scale. One flight plays over 5 seconds and the physics time is the t above. The motion stays inside one vertical plane.';
}
else if(this.model==='idealgas'){
 const litres=a,volume=litres*.001,p=8.314*300/volume,left=-1.6,right=left+litres*.09;
 const ring=x=>[[x,-.85,-.65],[x,.85,-.65],[x,.85,.65],[x,-.85,.65],[x,-.85,-.65]];
 this.line(ring(left),blue,2);this.poly(ring(right).slice(0,4),gold+'44');this.line(ring(right),gold,3);
 for(const [y,z]of[[-.85,-.65],[.85,-.65],[.85,.65],[-.85,.65]])this.line([[left,y,z],[right,y,z]],'#527572',1);
 for(let j=0;j<22;j++){
  const q=(j*.618+t*.09)%1,yy=.65*Math.sin(j*2.4+t*.8),zz=.48*Math.cos(j*1.9+t*.7);
  this.dot([left+(right-left)*(.06+.88*q),yy,zz],cyan,3);
 }
 this.text([right,1.05,0],'piston',gold,-22,-6);
 result=`n=1 mol · T=300 K · V=${litres.toFixed(1)} L · p=${(p/1000).toFixed(2)} kPa (absolute)`;
 note='The slider compares isothermal states. Piston position follows volume and pressure varies inversely. The dots are a schematic of the gas, not a simulation of molecules or collisions.';
}
else if(this.model==='logistic'){
 const r=a,K=1000,N0=100,fn=s=>K/(1+(K/N0-1)*Math.exp(-r*s));
 const point=s=>[-1.9+s*.38,-1+fn(s)/500,0];
 this.curve(point,0,10,cyan,3);const tt=(t%12)/12*10;this.dot(point(tt),gold,7);
 this.line([[-1.9,1,0],[1.9,1,0]],gold,1,[5,5]);this.text([-1.9,1,0],'K=1000',gold,0,-12);
 this.text([1.6,-1.25,0],'t / h',blue,-5,0);this.text([-1.9,-1,0],'0',blue,-20,5);
 result=`N₀=100 · K=1000 · r=${r.toFixed(2)} h⁻¹ · t=${tt.toFixed(2)} h · N(t)=${fn(tt).toFixed(2)} · N(4 h)=${fn(4).toFixed(2)}`;
 note='Curve height is population, not a spatial position. 2D and 3D only change the viewpoint of one flat graph. Only r moves; K and N₀ stay fixed. Ten model hours play inside a 12-second loop.';
}

if(this.onupdate)this.onupdate(result,note);
}
};
