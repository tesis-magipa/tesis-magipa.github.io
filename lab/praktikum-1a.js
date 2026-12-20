(function(){
var L=LAB,R=L.R,T=L.T,TS=L.TS,$=L.$,W=L.W,lerp=L.lerp,chain=L.chain,sfx=L.sfx;
var S=[{n:'Air kelapa',l:['Air','kelapa'],c:[232,238,220],iod:[176,112,40],ben:'ppt'},
 {n:'Santan encer',l:['Santan',''],c:[250,246,235],iod:[176,112,40],ben:'weak'},
 {n:'Air ampas',l:['Air','ampas'],c:[240,234,220],iod:[176,112,40],ben:'trace'},
 {n:'Larutan pati',l:['Pati',''],c:[238,238,232],iod:[29,32,80],ben:'none'},
 {n:'Larutan glukosa',l:['Glukosa',''],c:[226,238,244],iod:[176,112,40],ben:'ppt'}];
var TX=[22,54,86,118,150],BEN=[60,110,200];
var PATH={ppt:[[60,110,200],[70,140,160],[90,160,90],[215,190,60],[220,120,50]],weak:[[60,110,200],[70,140,160],[90,160,90],[150,180,70]],trace:[[60,110,200],[70,130,175]],none:[[60,110,200],[60,110,200]]};
var TXT={iod:['Kuning kecokelatan','Pati (−)'],iodP:['Biru tua kehitaman','Pati (+)'],ppt:['Endapan merah bata','Gula pereduksi banyak'],weak:['Hijau kekuningan','Gula pereduksi sedikit'],trace:['Biru kehijauan','Sangat sedikit/negatif'],none:['Tetap biru','Negatif']};
var STEPS={iod:['Prediksi','Teteskan iodin','Perbesar molekul','Simpulkan'],ben:['Prediksi','Tambah Benedict','Panaskan 5 menit','Perbesar molekul']};
var st,res=S.map(function(){return {iod:null,ben:null}}),said={},time=0;
function init(m){st={mode:m||'iod',tube:S.map(function(s){return {col:s.c.slice(),iod:false,ppt:0}}),phase:'predict',heat:0,zoom:null,zt:0,drop:null,pred:null};said={}}
function tube(x,y,col,ppt,hi){var w=12,h=58,lt=y+h*.45;R(x+1,lt,w-2,h*.55-3,col);R(x+2,y+h-6,w-4,4,col);if(ppt>0){var ph=8*ppt;R(x+2,y+h-3-ph,w-4,ph,[168,58,30])}L.glass(x,y,w,h,hi);R(x+3,lt+2,1,h*.4,lerp(col,[255,255,255],.5))}
function draw(){time+=DT;var g=L.g;
 if(st.zoom){drawZoom();return}
 L.lab();var heating=st.mode=='ben'&&(st.phase=='heat'||st.phase=='zoomready'||st.phase=='done');
 if(heating)L.bath(time);var y=heating?120:130;L.rack(y);
 st.tube.forEach(function(t,i){tube(TX[i]-6,y,t.col,t.ppt,st.phase=='drop'&&!t.iod)});
 S.forEach(function(s,i){var ly=heating?222:y+62;TS(s.l[0],TX[i],ly);if(s.l[1])TS(s.l[1],TX[i],ly+9)});
 L.tag(st.mode=='iod'?'UJI IODIN':'UJI BENEDICT');
 if(heating){T((st.heat/60|0)+':'+L.pad(st.heat%60)+' / 5:00',W/2,40,'#e3c27a',7);if(st.heat>0&&st.heat<300&&Math.random()<.12)sfx.bub()}
 if(st.drop){var d=st.drop;d.t+=DT*1.67;L.pipette(TX[d.i],100,d.t*1.4,[176,112,40]);if(d.t>=1){st.drop=null;d.done()}}
 else if(st.phase=='drop'){T('Ketuk tabung',W/2,56,'#e3c27a',6);T('untuk meneteskan',W/2,66,'#e3c27a',6)}
 if(st.phase=='predict')T('Prediksi dulu!',W/2,56,'#e3c27a',7)}
function drawZoom(){st.zt+=DT;var t=Math.min(1,st.zt/7);R(0,0,W,L.H,[16,22,26]);L.tag('ZOOM x1.000.000');L.zoomRing(t);var i,x,y;
 if(st.zoom=='iod'){T('Amilosa (pati)',W/2,30,'#fff',6);var yc=150,gl=L.clamp((t-.55)/.3);if(gl>0)R(14,yc-24,W-28,48,lerp([16,22,26],[30,34,110],gl*.9));
  for(x=14;x<W-14;x++)R(x,yc+14*Math.sin((x-14)/7+3.14),2,2,[120,110,90]);
  for(i=0;i<9;i++){var tx=22+i*17,sx=tx+((i*37)%60-30),sy=i%2?60+(i*13)%30:250-(i*11)%25,k=L.clamp((t-.15-(i%4)*.05)/.35),xx=sx+(tx-sx)*k,yy=sy+(yc-sy)*k,c=lerp([150,70,160],[90,100,230],gl);for(var j=0;j<3;j++)R(xx-4+j*3,yy-1,2,2,c)}
  for(x=14;x<W-14;x++){y=yc+14*Math.sin((x-14)/7);R(x,y,2,2,[235,220,170]);if(x%12==0)R(x-2,y-2,5,5,[250,235,190])}
  TS('I₃⁻ masuk ke heliks amilosa',W/2,200,'#d2a6ec');TS('→ kompleks biru kehitaman',W/2,212,'#d2a6ec');TS('Gula sederhana tidak berbentuk',W/2,250);TS('heliks, jadi tetap kuning',W/2,262)}
 else{T('Gula + ion Cu²⁺',W/2,30,'#fff',6);var C=[[50,110],[130,100],[90,160],[45,200],[140,195]],g=L.g;g.strokeStyle='rgb(240,225,170)';g.lineWidth=2;
  C.forEach(function(p){var cx=p[0],cy=p[1];g.beginPath();for(var a=0;a<7;a++){var r=(a*60-90)*Math.PI/180;g.lineTo(cx+12*Math.cos(r),cy+12*Math.sin(r))}g.stroke();R(cx-3,cy-15,6,6,[220,70,60]);g.beginPath();g.moveTo(cx+10,cy-6);g.lineTo(cx+20,cy-14);g.stroke();R(cx+18,cy-18,6,6,[240,200,90])});g.lineWidth=1;
  for(i=0;i<16;i++){var c2=C[i%5],sx2=(i*53)%W,sy2=(i*29)%80+(i%2?0:160),k2=L.clamp((t-.15-(i%5)*.03)/.3);x=sx2+(c2[0]+18-sx2)*k2;y=sy2+(c2[1]-6-sy2)*k2;var rd=L.clamp((t-.55-(i%3)*.04)/.15);if(rd>0){y+=(244-y)*L.clamp((t-.65)/.25)+(i%4)*2;x+=((i*17)%20-10)*rd}R(x-2,y-2,5,5,lerp([70,130,230],[168,58,30],rd))}
  if(t>.7){R(14,242,W-28,8,[168,58,30]);TS('Cu₂O mengendap',W/2,230,'#f0a078')}TS('Gugus aldehida mereduksi Cu²⁺',W/2,262);TS('menjadi Cu₂O (merah bata)',W/2,274)}
 if(st.zt>7.5){st.zoom=null;afterZoom()}}
var DT=1/30,LAST=0;function loop(now){now=now||0;DT=LAST?Math.min(.1,Math.max(.001,(now-LAST)/1000)):1/30;LAST=now;draw();requestAnimationFrame(loop)}
function stp(){var cur={predict:0,drop:1,add:1,heat:2,zoomready:2,done:3}[st.phase];L.steps(STEPS[st.mode],cur)}
function predict(){var iod=st.mode=='iod';stp();
 L.predictUI(iod?'Sebelum meneteskan iodin, coba prediksi: tabung mana yang akan berubah menjadi <b>biru tua kehitaman</b>?':'Sebelum memanaskan, coba prediksi: tabung mana yang akan membentuk <b>endapan merah bata</b>?',S.map(function(s){return s.n}),iod?[3]:[0,4],iod?startDrop:startAdd)}
function startDrop(){st.phase='drop';stp();L.say('Ketuk setiap tabung di layar untuk meneteskan 2–3 tetes larutan iodin. Amati perubahan warnanya.','<div class="opts">'+S.map(function(s,i){return '<button data-d="'+i+'">Tetesi '+s.n+'</button>'}).join('')+'</div>');
 Array.prototype.forEach.call($('act').querySelectorAll('[data-d]'),function(b){b.onclick=function(){dropIod(+b.getAttribute('data-d'))}})}
function dropIod(i){L.ac();if(st.phase!='drop'||st.drop||st.tube[i].iod)return;
 st.drop={i:i,t:0,done:function(){sfx.drop();var s=S[i],t=st.tube[i];t.iod=true;var k=0,from=t.col.slice(),iv=setInterval(function(){k+=.08;t.col=lerp(from,s.iod,k);if(k>=1){clearInterval(iv);var pos=i==3;sfx.blip(pos?12:0);res[i].iod=pos?'iodP':'iod';table();var b=$('act').querySelector('[data-d="'+i+'"]');if(b)b.disabled=true;
  $('say').innerHTML=pos?'<b>Larutan pati</b> berubah menjadi biru tua kehitaman. Pati terdeteksi!':'<b>'+s.n+'</b> tetap kuning kecokelatan. Tidak ada pati.';L.speak($('say').textContent);
  if(st.tube.every(function(x){return x.iod})){st.phase='zoomready';stp();setTimeout(function(){L.say('Semua tabung sudah diuji. Hanya larutan pati yang berubah biru tua kehitaman. Tekan tombol <b>Perbesar ke molekul</b> untuk melihat penyebabnya.')},2200)}}},50)}}}
function startAdd(){st.phase='add';stp();L.say('Tambahkan 2 mililiter pereaksi Benedict yang berwarna biru ke setiap tabung.','<div class="opts"><button class="main" id="addB">Tambahkan Benedict ke semua tabung</button></div>');
 $('addB').onclick=function(){L.ac();sfx.drop();$('addB').disabled=true;var k=0,from=st.tube.map(function(t){return t.col.slice()}),iv=setInterval(function(){k+=.06;st.tube.forEach(function(t,i){t.col=lerp(from[i],BEN,k)});if(k>=1){clearInterval(iv);startHeat()}},50)}}
function startHeat(){st.phase='heat';stp();$('timerBox').hidden=false;$('tml').textContent='Waktu pemanasan';$('tm').max=300;
 L.say('Masukkan tabung ke penangas air mendidih. Geser pengatur waktu pemanasan sampai 5 menit, atau tekan putar otomatis.','<div class="opts"><button class="main" id="auto">Putar otomatis</button></div>');
 $('auto').onclick=function(){L.ac();$('auto').disabled=true;var iv=setInterval(function(){var v=Math.min(300,+$('tm').value+5);$('tm').value=v;heat(v);if(v>=300)clearInterval(iv)},80)}}
function heat(v){st.heat=v;$('tmo').textContent=(v/60|0)+':'+L.pad(v%60);var p=v/300;st.tube.forEach(function(t,i){t.col=chain(PATH[S[i].ben],p);t.ppt=S[i].ben=='ppt'?L.clamp((p-.7)/.3):0});
 [[60,'Satu menit. Warna mulai berubah kehijauan pada beberapa tabung.'],[150,'Hijau mulai menjadi kuning. Gula pereduksi sedang bereaksi.'],[240,'Air kelapa dan glukosa berubah jingga. Endapan mulai terbentuk.']].forEach(function(a){if(v>=a[0]&&!said[a[0]]){said[a[0]]=1;sfx.blip(a[0]/30);$('say').textContent=a[1];L.speak(a[1])}});
 if(v>=300&&st.phase=='heat'){st.phase='zoomready';S.forEach(function(s,i){res[i].ben=s.ben});table();sfx.win();stp();L.say('Pemanasan selesai! Air kelapa dan glukosa membentuk <b>endapan merah bata</b>, santan hijau kekuningan, air ampas biru kehijauan, dan pati tetap biru. Tekan <b>Perbesar ke molekul</b> untuk melihat reaksinya.')}}
function afterZoom(){st.phase='done';stp();var iod=st.mode=='iod';L.say(iod?'Ion triiodida masuk ke dalam heliks amilosa sehingga warnanya biru kehitaman. Gula sederhana tidak berbentuk heliks. Sekarang lanjutkan ke <b>Uji Benedict</b>.':'Gugus aldehida pada gula pereduksi mereduksi ion tembaga dua yang berwarna biru menjadi tembaga satu oksida berwarna merah bata yang mengendap. Lihat kesimpulan di tabel pengamatan.',iod?'<div class="opts"><button class="main" id="goB">Lanjut ke uji Benedict</button></div>':'');if(iod)$('goB').onclick=function(){setMode('ben')};table()}
function table(){var cell=function(s,k){if(!k)return '<small>belum diuji</small>';var col=k=='iodP'?s.iod:k=='iod'?[176,112,40]:chain(PATH[k],1);return '<span class="sw" style="background:'+L.rgb(col)+'"></span>'+TXT[k][0]+'<br><small>'+TXT[k][1]+'</small>'};
 $('tablewrap').innerHTML='<table><thead><tr><th>Sampel</th><th>Uji iodin</th><th>Uji Benedict</th></tr></thead><tbody>'+S.map(function(s,i){return '<tr><td>'+s.n+'</td><td>'+cell(s,res[i].iod)+'</td><td>'+cell(s,res[i].ben)+'</td></tr>'}).join('')+'</tbody></table>';
 var done=res.every(function(r){return r.iod&&r.ben});$('concl').classList.toggle('show',done);if(done)$('concl').innerHTML='<b>Kesimpulan:</b> bahan <i>Njeleng</i> tidak mengandung pati, tetapi air kelapa kaya gula pereduksi, santan mengandung sedikit gula pereduksi, dan air ampas hampir tidak mengandung gula pereduksi.';L.postH()}
function tabs(){$('tabs').innerHTML='<button id="tIod">Uji iodin</button><button id="tBen">Uji Benedict</button>';$('tIod').onclick=function(){setMode('iod')};$('tBen').onclick=function(){setMode('ben')}}
function setMode(m){init(m);$('tm').value=0;$('tmo').textContent='0:00';$('timerBox').hidden=true;$('tIod').classList.toggle('on',m=='iod');$('tBen').classList.toggle('on',m=='ben');predict();table()}
$('tm').oninput=function(e){if(st.phase=='heat')heat(+e.target.value)};
$('zoom').onclick=function(){L.ac();if(st.phase!='zoomready'&&st.phase!='done'){$('say').textContent='Selesaikan percobaan dulu, lalu perbesar ke molekul.';L.speak($('say').textContent);return}sfx.zoom();st.zoom=st.mode;st.zt=0;var m=st.mode=='iod'?'Kita perbesar sejuta kali. Ini molekul amilosa yang berbentuk heliks. Perhatikan ion triiodida yang masuk ke dalamnya.':'Kita perbesar sejuta kali. Ion tembaga dua berwarna biru mendekati gugus aldehida pada molekul gula.';$('say').textContent=m;L.speak(m)};
$('reset').onclick=function(){res=S.map(function(){return {iod:null,ben:null}});setMode('iod')};
L.cv.onclick=function(e){var x=L.canvasX(e),i=-1;TX.forEach(function(t,j){if(Math.abs(t-x)<14)i=j});if(i>=0&&st.phase=='drop')dropIod(i)};
L.toggles();tabs();setMode('iod');requestAnimationFrame(loop);
})();
