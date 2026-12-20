(function(){
var L=LAB,R=L.R,T=L.T,TS=L.TS,$=L.$,W=L.W,H=L.H,lerp=L.lerp,sfx=L.sfx,clamp=L.clamp,ease=L.ease;
var OIL=[226,196,80],WATER=[190,220,235],ETH=[215,230,235],CLOUD=[232,226,200],WHITE=[244,240,228],SAWIT=[214,160,40];
var STEPS={larut:['Prediksi','Tambah pelarut','Kocok','Diamkan 2 menit','Perbesar molekul'],beku:['Prediksi','Masukkan lemari es','Amati 60 menit','Perbesar molekul']};
var OBS=[10,20,30,45,60];
var KEL={10:'Mulai keruh',20:'Atas memadat, putih',30:'Sebagian besar padat',45:'Padat seluruhnya, putih',60:'Padat, putih'};
var SAW={10:'Cair, jernih',20:'Cair, jernih',30:'Cair, jernih',45:'Cair, sedikit keruh',60:'Cair, keruh'};
var st,res={air:null,eth:null,beku:{}},said={},time=0;
function init(m){st={mode:m||'larut',phase:'predict',p1:0,p2:0,shake:0,wait:0,min:0,inFridge:false,zoom:null,zt:0};said={}}
function speck(n,x0,y0,w,h,seed){for(var i=0;i<n;i++){var r=Math.sin((i+seed)*12.9898)*43758.5453;r=r-Math.floor(r);var r2=Math.sin((i+seed)*78.233)*12345.678;r2=r2-Math.floor(r2);R(x0+r*w,y0+r2*h,1,1,[252,252,248])}}
function otube(x,y,top,bottom,split,cloud,lab){var w=12,h=58,lt=y+h*.3,lb=y+h-3,mid=lt+(lb-lt)*split;R(x+1,lt,w-2,lb-lt,bottom);R(x+1,lt,w-2,mid-lt,top);R(x+2,y+h-6,w-4,4,bottom);if(cloud>0)speck(cloud*25,x+2,lt,w-4,lb-lt,x);L.glass(x,y,w,h);TS(lab,x+6,y+62)}
function cup(x,y,col,solid,cloud,l1){var g=L.g;g.strokeStyle='#c8e1e6';g.beginPath();g.moveTo(x,y);g.lineTo(x+34,y);g.lineTo(x+30,y+46);g.lineTo(x+4,y+46);g.closePath();g.stroke();var top=y+12;g.fillStyle=L.rgb(lerp(col,WHITE,cloud*.5));g.beginPath();g.moveTo(x+1,top);g.lineTo(x+33,top);g.lineTo(x+30,y+45);g.lineTo(x+4,y+45);g.fill();if(solid>0){var hh=33*solid;g.fillStyle=L.rgb(WHITE);g.beginPath();g.moveTo(x+1,top);g.lineTo(x+33,top);g.lineTo(x+33-3*hh/33,top+hh);g.lineTo(x+1+3*hh/33,top+hh);g.fill()}if(cloud>0)speck(cloud*30,x+5,top+2,24,30,x);TS('Minyak',x+17,y+52);TS(l1,x+17,y+61)}
function kelState(m){var p=m/60;return {cloud:clamp(p/.17),solid:ease((p-.25)/.45)}}
function sawState(m){return {cloud:ease((m/60-.7)/.3)*.6,solid:0}}
function draw(){time+=DT;if(st.zoom){drawZoom();return}
 if(st.mode=='larut'){L.lab();L.tag(st.wait>0?'DIDIAMKAN':'UJI KELARUTAN');L.rack(130,40,140);var wob=st.shake>0?Math.round(2*Math.sin(time*60)):0;if(st.shake>0){st.shake-=DT;if(Math.random()<.08)sfx.blip(-12)}
  var sep=ease(st.wait/120),mixed=st.shake>0||(st.phase=='wait'&&sep<.3)||st.phase=='shake';
  // tabung 1
  if(st.p1<1)otube(54+wob,130,OIL,lerp(OIL,WATER,st.p1*.5),1-st.p1*.5,0,'+ Air');
  else otube(54+wob,130,mixed?lerp(OIL,CLOUD,.4):OIL,WATER,.5,mixed?.8:0,'+ Air');
  var th=.5-.25*sep;otube(114-wob,130,OIL,st.p2<1?lerp(OIL,CLOUD,st.p2):(sep<1?CLOUD:lerp(CLOUD,ETH,.4)),st.p2<1?1-st.p2*.5:th,st.p2>=1?(.9-.4*sep):0,'+ Etanol');
  if(st.wait>0)T((st.wait/60|0)+':'+L.pad(st.wait%60)+' / 2:00',W/2,40,'#e3c27a',7);
  if(st.phase=='predict')T('Prediksi dulu!',W/2,56,'#e3c27a',7);if(st.shake>0)T('Kocok!',W/2,56,'#e3c27a',8)}
 else{R(0,0,W,H,[34,58,52]);R(14,40,W-28,210,[225,232,235]);R(20,50,W-40,190,[190,215,225]);R(20,110,W-40,3,[240,248,250]);R(20,175,W-40,3,[240,248,250]);R(0,250,W,H-250,[92,58,34]);
  if(!st.inFridge){R(14,40,W-28,210,[236,240,242]);R(W-30,120,4,40,[160,170,175]);TS('Lemari es',W/2,90,'#1f4d3f')}
  L.tag(st.inFridge?st.min+' MENIT':'LEMARI ES');var k=kelState(st.min),s=sawState(st.min);
  if(st.inFridge){cup(32,124,OIL,k.solid,k.cloud,'kelapa');cup(112,124,SAWIT,0,s.cloud,'sawit');R(82,60,4,40,[240,240,240]);R(83,88,2,12,[220,60,60]);R(81,99,6,6,[220,60,60]);TS('5–8 °C',104,70,'#1f4d3f')}
  else{cup(32,262,OIL,0,0,'kelapa');cup(112,262,SAWIT,0,0,'sawit')}
  if(st.phase=='predict')T('Prediksi dulu!',W/2,24,'#e3c27a',7)}}
function water(x,y,a){R(x-3,y-3,6,6,[220,70,60]);[-1,1].forEach(function(s){R(x+5*Math.cos(a+s*.9)-2,y+5*Math.sin(a+s*.9)-2,4,4,[240,240,240])})}
function chainM(x,y,n,kink,col){var g=L.g;g.strokeStyle=L.rgb(col||[240,200,90]);g.lineWidth=2;g.beginPath();var px=x,py=y,ang=0;for(var i=0;i<n;i++){g.lineTo(px,py);if(kink&&i==(n/2|0))ang+=.9;px+=4*Math.cos(ang);py+=(i%2?3:-3)+4*Math.sin(ang)}g.stroke();g.lineWidth=1;R(x-3,y-3,6,6,[220,120,60])}
function rnd(i){var r=Math.sin(i*91.7)*4375.85;return r-Math.floor(r)}
function drawZoom(){st.zt+=DT;var t=Math.min(1,st.zt/7),i;R(0,0,W,H,[16,22,26]);L.tag('ZOOM x1.000.000');L.zoomRing(t);
 if(st.zoom=='larut'){T('Minyak dan air',W/2,30,'#fff',6);var up=ease((t-.2)/.5);
  for(i=0;i<7;i++){var x0=20+rnd(i)*130,y0=120+rnd(i+9)*120;chainM(x0,y0+(60+i*8-y0)*up,8)}
  for(i=0;i<36;i++){var x=12+rnd(i+50)*156,yy0=70+rnd(i+80)*170;water(x+2*Math.sin(time*20+i),yy0+(150+rnd(i+120)*90-yy0)*up,rnd(i)*6)}
  if(up>.9)R(10,140,W-20,1,[120,140,150]);TS('Air sangat polar, minyak nonpolar',W/2,252);TS('→ tidak bercampur. Minyak di atas',W/2,264);TS('karena massa jenisnya lebih kecil',W/2,276)}
 else{TS('Asam laurat',45,30);TS('(jenuh, lurus)',45,40,'#b4c8be');TS('Asam oleat',135,30);TS('(tak jenuh, cis)',135,40,'#b4c8be');R(90,52,1,184,[60,80,80]);var pk=ease((t-.2)/.45);
  for(i=0;i<9;i++){var y1=60+rnd(i)*160,x1=12+rnd(i+3)*40;chainM(x1+(14-x1)*pk,y1+(70+i*18-y1)*pk,11)}
  for(i=0;i<7;i++)chainM(100+rnd(i+20)*40+3*Math.sin(time*15+i),64+i*24+4*Math.sin(time*12+i*2),10,true,[200,160,80]);
  if(pk>.9){TS('rapat → PADAT',45,238,'#e3c27a');TS('renggang → CAIR',135,238,'#e3c27a')}TS('Rantai lurus mudah tersusun rapat,',W/2,258);TS('rantai bengkok (cis) sulit merapat',W/2,270)}
 if(st.zt>7.5){st.zoom=null;afterZoom()}}
var DT=1/30,LAST=0;function loop(now){now=now||0;DT=LAST?Math.min(.1,Math.max(.001,(now-LAST)/1000)):1/30;LAST=now;draw();requestAnimationFrame(loop)}
function stp(){var m={larut:{predict:0,pour:1,shake:2,wait:3,zoomready:4,done:5},beku:{predict:0,fridge:1,watch:2,zoomready:3,done:4}};L.steps(STEPS[st.mode],m[st.mode][st.phase])}
function predict(){stp();if(st.mode=='larut')L.predictUI('Sebelum mencoba, prediksi dulu: pada pelarut manakah minyak kelapa <b>lebih mudah bercampur</b>?',['Air','Etanol 70%'],[1],startPour);
 else L.predictUI('Prediksi dulu: minyak manakah yang akan <b>lebih cepat memadat</b> di lemari es?',['Minyak kelapa Njeleng','Minyak goreng sawit'],[0],startFridge)}
function startPour(){st.phase='pour';stp();L.say('Kedua tabung berisi 2 mL minyak kelapa. Tambahkan 2 mL air ke tabung pertama dan 2 mL etanol 70% ke tabung kedua.','<div class="opts"><button id="pA">Tambahkan air</button><button id="pE">Tambahkan etanol</button></div>');
 function pour(key,btn){L.ac();sfx.drop();btn.disabled=true;var iv=setInterval(function(){st[key]=Math.min(1,st[key]+.06);if(st[key]>=1){clearInterval(iv);if(st.p1>=1&&st.p2>=1)startShake()}},50)}
 $('pA').onclick=function(){pour('p1',$('pA'))};$('pE').onclick=function(){pour('p2',$('pE'))}}
function startShake(){st.phase='shake';stp();L.say('Tutup mulut tabung, lalu kocok kedua tabung.','<div class="opts"><button class="main" id="sh">Kocok tabung</button></div>');$('sh').onclick=function(){L.ac();sfx.shake();$('sh').disabled=true;st.shake=1.6;setTimeout(startWait,1700)}}
function startWait(){st.phase='wait';stp();$('timerBox').hidden=false;$('tml').textContent='Waktu didiamkan';$('tm').max=120;$('tm').value=0;$('tmo').textContent='0:00';
 L.say('Diamkan kedua tabung selama 2 menit. Geser pengatur waktu atau tekan putar otomatis, lalu amati lapisannya.','<div class="opts"><button class="main" id="auto">Putar otomatis</button></div>');
 $('auto').onclick=function(){L.ac();$('auto').disabled=true;var iv=setInterval(function(){var v=Math.min(120,+$('tm').value+3);$('tm').value=v;wait(v);if(v>=120)clearInterval(iv)},80)}}
function wait(v){st.wait=v;$('tmo').textContent=(v/60|0)+':'+L.pad(v%60);if(v>=60&&!said.w1){said.w1=1;sfx.blip(4);var m='Minyak dan air mulai memisah menjadi dua lapisan.';$('say').textContent=m;L.speak(m)}
 if(v>=120&&st.phase=='wait'){st.phase='zoomready';res.air='Memisah menjadi 2 lapisan, minyak di atas';res.eth='Keruh lebih lama, lapisan minyak lebih tipis';table();sfx.win();stp();L.say('Minyak dan air memisah, minyak berada di atas. Campuran minyak dan etanol keruh lebih lama dan lapisannya lebih tipis, karena etanol kurang polar dibanding air. Tekan <b>Perbesar ke molekul</b>.')}}
function startFridge(){st.phase='fridge';stp();L.say('Tuang 20 mL minyak kelapa dan 20 mL minyak sawit ke dua gelas yang sama, lalu masukkan ke lemari es, bukan ke freezer.','<div class="opts"><button class="main" id="fr">Masukkan ke lemari es</button></div>');
 $('fr').onclick=function(){L.ac();sfx.drop();st.inFridge=true;st.phase='watch';stp();$('timerBox').hidden=false;$('tml').textContent='Waktu di lemari es (menit)';$('tm').max=60;$('tm').step=1;$('tm').value=0;$('tmo').textContent='0';
  L.say('Suhu lemari es sekitar 5 sampai 8 derajat Celsius. Geser waktu untuk mengamati setiap 10 menit, atau tekan putar otomatis.','<div class="opts"><button class="main" id="auto">Putar otomatis</button></div>');
  $('auto').onclick=function(){$('auto').disabled=true;var iv=setInterval(function(){var v=Math.min(60,+$('tm').value+1);$('tm').value=v;watch(v);if(v>=60)clearInterval(iv)},140)}}}
var MSG={10:'Sepuluh menit. Minyak kelapa mulai keruh, sedangkan minyak sawit masih cair dan jernih.',20:'Bagian atas minyak kelapa mulai memadat dan berwarna putih.',45:'Minyak kelapa sudah memadat seluruhnya. Minyak sawit mulai sedikit keruh, tetapi masih cair.'};
function watch(v){st.min=v;$('tmo').textContent=v;OBS.forEach(function(o){if(v>=o&&!res.beku[o]){res.beku[o]=1;sfx.blip(o/5);table()}});
 [10,20,45].forEach(function(o){if(v>=o&&!said['m'+o]){said['m'+o]=1;$('say').textContent=MSG[o];L.speak(MSG[o])}});
 if(v>=60&&st.phase=='watch'){st.phase='zoomready';sfx.win();stp();L.say('Setelah satu jam, minyak kelapa padat, sedangkan minyak sawit tetap cair dan hanya keruh. Tekan <b>Perbesar ke molekul</b> untuk melihat penyebabnya.')}}
function afterZoom(){st.phase='done';stp();if(st.mode=='larut'){L.say('Molekul air yang polar saling tarik-menarik dan mendorong rantai minyak yang nonpolar ke atas. Sekarang lanjutkan ke <b>uji pembekuan</b>.','<div class="opts"><button class="main" id="go">Lanjut ke uji pembekuan</button></div>');$('go').onclick=function(){setMode('beku')}}
 else L.say('Minyak kelapa lebih cepat memadat karena didominasi asam lemak jenuh, terutama asam laurat, yang rantainya lurus sehingga mudah tersusun rapat. Minyak sawit kaya asam oleat yang rantainya bengkok. Lanjutkan ke pertanyaan diskusi.');table()}
function table(){var t='<b>Uji kelarutan</b><table><thead><tr><th>Campuran</th><th>Pengamatan</th></tr></thead><tbody><tr><td>Minyak + air</td><td>'+(res.air||'<small>belum diuji</small>')+'</td></tr><tr><td>Minyak + etanol 70%</td><td>'+(res.eth||'<small>belum diuji</small>')+'</td></tr></tbody></table>';
 t+='<p style="margin:14px 0 4px"><b>Uji pembekuan</b></p><div style="overflow-x:auto"><table><thead><tr><th>Menit</th><th>Minyak kelapa</th><th>Minyak sawit</th></tr></thead><tbody>'+OBS.map(function(o){var k=kelState(o),s=sawState(o),done=res.beku[o];return '<tr><td>'+o+'</td><td>'+(done?'<span class="sw" style="background:'+L.rgb(k.solid>.5?WHITE:lerp(OIL,WHITE,k.cloud*.5))+'"></span>'+KEL[o]:'<small>—</small>')+'</td><td>'+(done?'<span class="sw" style="background:'+L.rgb(lerp(SAWIT,WHITE,s.cloud*.5))+'"></span>'+SAW[o]:'<small>—</small>')+'</td></tr>'}).join('')+'</tbody></table></div>';
 $('tablewrap').innerHTML=t;var done=res.air&&res.beku[60];$('concl').classList.toggle('show',!!done);if(done)$('concl').innerHTML='<b>Kesimpulan:</b> minyak kelapa tidak larut dalam air (nonpolar) dan sedikit lebih mudah bercampur dengan etanol. Minyak kelapa lebih cepat memadat daripada minyak sawit karena kaya asam lemak jenuh (asam laurat).';L.postH()}
function tabs(){$('tabs').innerHTML='<button id="tL">Uji kelarutan</button><button id="tB">Uji pembekuan</button>';$('tL').onclick=function(){setMode('larut')};$('tB').onclick=function(){setMode('beku')}}
function setMode(m){init(m);$('timerBox').hidden=true;$('tL').classList.toggle('on',m=='larut');$('tB').classList.toggle('on',m=='beku');predict();table()}
$('tm').oninput=function(e){var v=+e.target.value;if(st.phase=='wait')wait(v);else if(st.phase=='watch')watch(v)};
$('zoom').onclick=function(){L.ac();if(st.phase!='zoomready'&&st.phase!='done'){$('say').textContent='Selesaikan percobaan dulu, lalu perbesar ke molekul.';L.speak($('say').textContent);return}sfx.zoom();st.zoom=st.mode;st.zt=0;var m=st.mode=='larut'?'Kita perbesar sejuta kali. Perhatikan molekul air yang polar dan rantai minyak yang nonpolar.':'Kita perbesar sejuta kali. Bandingkan rantai asam laurat yang lurus dengan asam oleat yang bengkok.';$('say').textContent=m;L.speak(m)};
$('reset').onclick=function(){res={air:null,eth:null,beku:{}};setMode('larut')};
L.toggles();tabs();setMode('larut');requestAnimationFrame(loop);
})();
