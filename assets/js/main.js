(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}var NS='http://www.w3.org/2000/svg';
var G=[['Full dot grid','Dense dots over the whole sole keep your foot planted on the footbar while the carriage moves.',['dots','full coverage','arch band'],'Toeless or half-toe','Low',0],
['Even dots','A medium dot pattern grips the mat for standing work but still lets you roll through your feet.',['dots','medium coverage'],'Closed or toeless','Low',1],
['Light dots','Smaller, spaced dots add hold without fighting your mat. Many people prefer bare feet for flowing yoga.',['small dots','breathable'],'Five-toe or toeless','Low',2],
['Pivot zone','Dots under the toes and heel with a clear patch under the ball of the foot, so turns stay smooth.',['dots','pivot patch'],'Closed or toeless','Low',3],
['Wave lines','Bold rubber stripes across the whole sole for strong hold on bouncy beds. Most parks require their own pair.',['rubber lines','full coverage','reinforced'],'Closed','Mid',4],
['Tread pads','Large rubber pads on both sides, so the sock grips whichever way it turns on the foot.',['double-sided','large pads'],'Closed','Mid or high',5]];
var gg=$('gf-g');function pat(t){while(gg.firstChild)gg.removeChild(gg.firstChild);var x,y,e,d=0;function c(cx,cy,r){e=document.createElementNS(NS,'circle');e.setAttribute('cx',cx);e.setAttribute('cy',cy);e.setAttribute('r',r);e.style.animationDelay=(d++*8)+'ms';gg.appendChild(e);}function rc(x,y,w,h){e=document.createElementNS(NS,'rect');e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('width',w);e.setAttribute('height',h);e.setAttribute('rx',h/2);e.style.animationDelay=(d++*20)+'ms';gg.appendChild(e);}
 if(t===0)for(y=20;y<290;y+=14)for(x=14;x<130;x+=14)c(x+(y/14%2)*7,y,4);if(t===1)for(y=24;y<290;y+=20)for(x=18;x<130;x+=20)c(x+(y/20%2)*10,y,4.5);if(t===2)for(y=30;y<290;y+=26)for(x=22;x<130;x+=26)c(x,y,3.5);
 if(t===3)for(y=20;y<290;y+=14)for(x=14;x<130;x+=14){if(y>90&&y<160&&x>34&&x<110)continue;c(x,y,4);}if(t===4)for(y=24;y<290;y+=22)rc(10,y,120,10);if(t===5){for(y=30;y<290;y+=36){rc(20,y,44,22);rc(76,y+12,44,22);}}}
var ab=[].slice.call(document.querySelectorAll('#gf-a button'));function gf(i){var g=G[i];ab.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i);});$('gf-t').textContent=g[0];$('gf-d').textContent=g[1];$('gf-k').innerHTML=g[2].map(function(t){return '<li>'+t+'</li>';}).join('');$('gf-s').textContent=g[3];$('gf-c').textContent=g[4];pat(g[5]);}
if(gg){ab.forEach(function(b,k){b.addEventListener('click',function(){gf(k);});});gf(0);}
var F=[55,70,80,40,60],W=[0,-22,-30],K=[-25,5,30],sw=0,ss=2;function seg(id,cb){var bs=[].slice.call(document.querySelectorAll('#'+id+' button'));bs.forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.addEventListener('click',function(){bs.forEach(function(o){o.classList.toggle('on',o===b);o.setAttribute('aria-pressed',o===b);});cb(+b.dataset.v);tm();});});}
function tm(){var f=+$('tm-f').value,w=sw;var v=F[f]+W[w]*(ss===2?.5:1)+K[ss];if(ss===1&&w===2)v-=10;v=Math.max(5,Math.min(98,Math.round(v)));$('tm-v').textContent=v;$('tm-arc').setAttribute('stroke-dasharray',v+' 100');$('tm-arc').style.stroke=v<40?'#FF6B6B':v<65?'#F2C14E':'#7ED6B5';$('tm-n').style.transform='rotate('+(v*1.8-90)+'deg)';
 $('tm-m').textContent=v<40?'Slippery. Take it slowly, or switch to grip socks.':v<65?'Some hold. Fine for gentle moves, careful on turns and jumps.':'Good hold. Your feet should stay where you put them.';}
if($('tm-f')){$('tm-f').addEventListener('change',tm);seg('tm-w',function(v){sw=v;});seg('tm-s',function(v){ss=v;});tm();}
})();
