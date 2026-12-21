/* Mesin bersama praktikum pixel 8-bit (ES2015) */
var LAB=(function(){
var cv=document.getElementById('cv'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
var W=180,H=320,$=function(i){return document.getElementById(i)};
function pad(n){n=String(n);return n.length<2?'0'+n:n}
function clamp(t){return Math.max(0,Math.min(1,t))}
function lerp(a,b,t){t=clamp(t);return a.map(function(v,i){return v+(b[i]-v)*t})}
function chain(cs,t){t=clamp(t)*(cs.length-1);var i=Math.min(Math.floor(t),cs.length-2);return lerp(cs[i],cs[i+1],t-i)}
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function rgb(c){return 'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')'}
function R(x,y,w,h,c){g.fillStyle=typeof c=='string'?c:rgb(c);g.fillRect(x|0,y|0,Math.max(1,w|0),Math.max(1,h|0))}
function T(s,x,y,c,sz,al){g.font=(sz||7)+'px "Press Start 2P",monospace';g.textAlign=al||'center';g.textBaseline='top';g.fillStyle='#0a0c0e';g.fillText(s,x+1,y+1);g.fillStyle=c||'#fff';g.fillText(s,x,y)}
function TS(s,x,y,c,al){g.font='bold 8px Inter,Arial,sans-serif';g.textAlign=al||'center';g.textBaseline='top';g.fillStyle='#0a0c0e';g.fillText(s,x+1,y+1);g.fillStyle=c||'#fff';g.fillText(s,x,y)}
function lab(){R(0,0,W,H,[34,58,52]);g.strokeStyle='#28443c';g.lineWidth=1;for(var y=20;y<200;y+=16)for(var x=((y/16|0)%2?0:-8);x<W;x+=16)g.strokeRect(x+.5,y+.5,15,15);R(0,200,W,14,[120,78,46]);R(0,214,W,H-214,[92,58,34]);for(var x2=0;x2<W;x2+=12)R(x2,214,1,H,[84,52,30])}
var GL='#c8e1e6';
function glass(x,y,w,h,hi){var c=hi?'#e3c27a':GL;R(x,y,1,h-4,c);R(x+w,y,1,h-4,c);R(x+1,y+h-3,w-1,1,c);R(x+2,y+h-2,w-3,1,c);R(x-1,y,w+3,1,GL)}
function rack(y,x0,x1){x0=x0||14;x1=x1||W-14;R(x0,y+30,x1-x0,6,[150,100,60]);R(x0,y+36,4,34,[130,86,50]);R(x1-4,y+36,4,34,[130,86,50])}
function bath(t,x0,y0,x1,y1){x0=x0||12;y0=y0||150;x1=x1||W-12;y1=y1||205;R(x0,y0,x1-x0,y1-y0,[150,190,200]);R(x0,y0,x1-x0,2,[200,225,230]);R(x0-2,y0-2,2,y1-y0+4,GL);R(x1,y0-2,2,y1-y0+4,GL);R(x0-2,y1,x1-x0+4,2,GL);R(x0+8,y1+2,x1-x0-16,7,[70,70,76]);g.strokeStyle='#e6f5fa';for(var i=0;i<12;i++){var r=((i*9301+49297)%233280)/233280,x=x0+4+r*(x1-x0-10),y=y1-2-((t*30*(0.6+r)+r*50)%(y1-y0-4));g.strokeRect(x|0,y|0,2,2)}var fl=(t*8|0)%2;g.fillStyle='rgb(250,150,40)';for(var xx=x0+16;xx<x1-16;xx+=10){g.beginPath();g.moveTo(xx,y1+9);g.lineTo(xx+4,y1+9);g.lineTo(xx+2,y1+4-fl*2);g.fill()}}
function pipette(x,y,dt,col){R(x-2,y-30,5,30,[220,230,235]);R(x-4,y-40,9,10,[200,60,60]);if(dt>=0&&dt<=1)R(x-2,y+6+dt*22,4,4,col)}
function tag(s){g.fillStyle='#fff';g.beginPath();g.moveTo(6,8);g.lineTo(10,11);g.lineTo(6,14);g.moveTo(10,8);g.lineTo(14,11);g.lineTo(10,14);g.fill();T(s,18,8,'#fff',5,'left')}
function zoomRing(t){if(t<.15){var r=10+t/.15*140;g.strokeStyle='#e3c27a';g.lineWidth=2;g.beginPath();g.arc(90,160,r,0,7);g.stroke();g.lineWidth=1}}
/* suara */
var AC=null,sfxOn=true,voiceOn=true,voices=[];
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state=='suspended'){try{AC.resume()}catch(e){}}return AC}
function tone(f,d,type,v,t0,f2){var a=ac();if(!a||!sfxOn)return;try{var o=a.createOscillator(),gn=a.createGain(),t=a.currentTime+(t0||0);o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v||.06,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
var sfx={drop:function(){tone(1400,.12,'sine',.12,0,300)},blip:function(n){tone(660*Math.pow(2,(n||0)/12),.1,'square',.05)},win:function(){[0,4,7,12].forEach(function(n,i){tone(523*Math.pow(2,n/12),.12,'square',.06,i*.1)})},bad:function(){tone(220,.25,'square',.05,0,120)},bub:function(){tone(500+Math.random()*500,.05,'sine',.04,0,1600)},zoom:function(){tone(300,.4,'sawtooth',.04,0,1800)},shake:function(){for(var i=0;i<8;i++)tone(180+Math.random()*80,.05,'square',.03,i*.09)}};
function vscore(v){return (/natural|neural|online/i.test(v.name)?6:0)+(/premium|enhanced|siri/i.test(v.name)?5:0)+(/google/i.test(v.name)?4:0)+(/damayanti|gadis|ardi/i.test(v.name)?2:0)+(/^id[-_]ID/i.test(v.lang)?1:0)-(/espeak|compact/i.test(v.name)?6:0)}
var chosen=null;
function lv(){try{voices=speechSynthesis.getVoices().filter(function(v){return /^id|indones/i.test(v.lang+' '+v.name)}).sort(function(a,b){return vscore(b)-vscore(a)})}catch(e){voices=[]}
 var saved=null;try{saved=localStorage.getItem('emodul-voice')}catch(e){}
 chosen=voices.filter(function(v){return v.name===saved})[0]||voices[0]||null;
 var sel=$('vsel');if(!sel)return;
 if(!voices.length){sel.innerHTML='<option>Suara bawaan perangkat</option>';sel.disabled=true;return}
 sel.disabled=false;sel.innerHTML=voices.map(function(v,i){return '<option value="'+i+'"'+(v===chosen?' selected':'')+'>'+v.name.replace(/^(Microsoft|Google)\s*/,'')+(i===0?' (disarankan)':'')+'</option>'}).join('')}
try{lv();speechSynthesis.onvoiceschanged=lv}catch(e){}
setTimeout(lv,600);setTimeout(lv,2000);
var armed=false;['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,function(){armed=true},true)});
function clean(t){return t.replace(/<[^>]+>/g,'').replace(/Cu²⁺/g,'tembaga dua').replace(/Cu₂O/g,'tembaga satu oksida').replace(/I₃⁻/g,'ion triiodida').replace(/\s*→\s*/g,', lalu ').replace(/(\d)\s*[–-]\s*(\d)/g,'$1 sampai $2').replace(/(\d)\s*°\s*C/g,'$1 derajat Celsius').replace(/(\d)\s*%/g,'$1 persen').replace(/(\d)\s*mL\b/g,'$1 mililiter').replace(/\s+/g,' ').trim()}
function speak(t){if(!voiceOn||!armed)return;try{speechSynthesis.cancel();
 var parts=clean(t).match(/[^.!?]+[.!?]*/g)||[clean(t)];
 parts.forEach(function(p){p=p.trim();if(!p)return;var u=new SpeechSynthesisUtterance(p);u.lang=chosen?chosen.lang:'id-ID';if(chosen)u.voice=chosen;u.rate=.94;u.pitch=1;u.volume=1;speechSynthesis.speak(u)})}
 catch(e){var n=$('vnote');if(n)n.textContent='Narasi suara tidak didukung di peramban ini. Teks narasi tetap tampil.'}}
function voicePicker(){var sel=$('vsel');if(!sel)return;sel.onchange=function(){chosen=voices[+sel.value]||null;try{localStorage.setItem('emodul-voice',chosen?chosen.name:'')}catch(e){}armed=true;speak('Halo, ini suara narator yang kamu pilih.')};lv()}
function say(t,act){$('say').innerHTML=t;$('act').innerHTML=act||'';speak(t)}
function steps(list,cur){$('steps').innerHTML=list.map(function(s,i){return '<li class="'+(i<cur?'done':i==cur?'now':'')+'">'+(i+1)+'. '+s+'</li>'}).join('')}
function predictUI(q,opts,correct,onDone){say(q,'<div class="opts">'+opts.map(function(o,i){return '<button data-p="'+i+'">'+o+'</button>'}).join('')+'</div><p class="fb" id="fb"></p>');
  Array.prototype.forEach.call($('act').querySelectorAll('[data-p]'),function(b){b.onclick=function(){ac();var i=+b.getAttribute('data-p'),ok=correct.indexOf(i)>=0;Array.prototype.forEach.call($('act').querySelectorAll('[data-p]'),function(x){x.disabled=true});b.classList.add(ok?'good':'bad');if(ok)sfx.win();else sfx.bad();var m=ok?'Prediksimu tepat! Sekarang buktikan dengan percobaan.':'Belum tepat, tapi tidak apa-apa. Mari buktikan lewat percobaan.';$('fb').textContent=m;speak(m);setTimeout(onDone,1900)}})}
function toggles(){voicePicker();$('voice').onclick=function(e){voiceOn=!voiceOn;var b=e.currentTarget;b.classList.toggle('on',voiceOn);b.setAttribute('aria-pressed',voiceOn);b.textContent='Narasi suara: '+(voiceOn?'aktif':'mati');if(!voiceOn)try{speechSynthesis.cancel()}catch(x){}};
  $('sfx').onclick=function(e){sfxOn=!sfxOn;var b=e.currentTarget;b.classList.toggle('on',sfxOn);b.setAttribute('aria-pressed',sfxOn);b.textContent='Efek bunyi: '+(sfxOn?'aktif':'mati')}}
function canvasX(e){var r=cv.getBoundingClientRect();return (e.clientX-r.left)*W/r.width}
/* tinggi untuk iframe induk */
function postH(){try{var m=document.querySelector('main');parent.postMessage({labH:Math.ceil((m?m.getBoundingClientRect().height:document.body.offsetHeight)+12),lab:location.pathname},'*')}catch(e){}}
window.addEventListener('load',postH);window.addEventListener('resize',postH);setInterval(postH,1000);
return {cv:cv,g:g,W:W,H:H,$:$,pad:pad,clamp:clamp,lerp:lerp,chain:chain,ease:ease,rgb:rgb,R:R,T:T,TS:TS,lab:lab,glass:glass,rack:rack,bath:bath,pipette:pipette,tag:tag,zoomRing:zoomRing,ac:ac,sfx:sfx,speak:speak,say:say,steps:steps,predictUI:predictUI,toggles:toggles,canvasX:canvasX,postH:postH};
})();
