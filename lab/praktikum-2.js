(function(){
var L=LAB,R=L.R,T=L.T,TS=L.TS,$=L.$,W=L.W,H=L.H,lerp=L.lerp,sfx=L.sfx,clamp=L.clamp,ease=L.ease;
var SANTAN=[248,244,232],TELUR=[236,232,200],OIL=[226,196,80];
var TX=[18,44,70,110,136,162];
var st,time=0;
var INFO={heat:{ids:[0,3],n:'Dipanaskan',san:'Menggumpal, muncul tetesan minyak',tel:'Putih pekat, menggumpal',msg:'Putih telur berubah menjadi putih pekat dan menggumpal. Santan juga menggumpal dan mulai muncul tetesan minyak di permukaannya.'},
 cuka:{ids:[1,4],n:'Ditambah cuka',san:'Pecah: gumpalan putih dan lapisan minyak tipis',tel:'Keruh dengan gumpalan halus',msg:'Santan pecah: muncul gumpalan putih dan lapisan minyak tipis di atas. Larutan putih telur menjadi keruh dengan gumpalan halus.'},
 alk:{ids:[2,5],n:'Ditambah alkohol',san:'Keruh, terbentuk endapan putih',tel:'Keruh, terbentuk gumpalan putih',msg:'Kedua tabung menjadi keruh dan terbentuk endapan atau gumpalan putih.'}};
function init(){st={phase:'predict',k:{heat:0,cuka:0,alk:0},done:{},busy:null,heatT:0,drop:null,shake:0,zoom:false,zt:0}}
function tubeS(i){var c=i<3?SANTAN:TELUR,h=st.k.heat,cu=st.k.cuka,a=st.k.alk;var m=[{clump:h,oil:h*.8,cloud:h*.3},{clump:cu,oil:cu*.6,cloud:0},{clump:a*.8,oil:0,cloud:a*.6},{clump:h,oil:0,cloud:h},{clump:cu*.5,oil:0,cloud:cu*.7},{clump:a*.8,oil:0,cloud:a*.8}][i];m.col=c;return m}
function ptube(x,y,s,seed,h){h=h||58;var w=12,lt=y+h*.45,lb=y+h-3,col=lerp(s.col,[250,250,245],s.cloud*.6);R(x+1,lt,w-2,lb-lt,col);R(x+2,y+h-6,w-4,4,col);if(s.oil>0)R(x+1,lt,w-2,5*s.oil,OIL);
 for(var i=0;i<(s.clump*9|0);i++){var r=Math.sin((i+seed*10)*12.99)*437.5;r-=Math.floor(r);var r2=Math.sin((i+seed*10)*78.2)*123.4;r2-=Math.floor(r2);R(x+2+r*(w-5),lt+6+r2*(lb-lt-8),3,3,[255,255,255])}L.glass(x,y,w,h)}
function draw(){time+=DT;if(st.zoom){drawZoom();return}
 L.lab();var heating=st.busy=='heat';L.tag(heating?'DIPANASKAN':st.busy=='cuka'?'DITETESI CUKA':st.busy=='alk'?'DITETESI ALKOHOL 70%':'DENATURASI PROTEIN');
 if(heating){L.bath(time,4,64,66,122);T((st.heatT/60|0)+':'+L.pad(st.heatT%60)+' / 5:00',122,40,'#e3c27a',7);if(st.heatT>0&&st.heatT<300&&Math.random()<.12)sfx.bub()}
 L.rack(130);var wob=st.shake>0?Math.round(2*Math.sin(time*60)):0;if(st.shake>0)st.shake-=DT;
 for(var i=0;i<6;i++){var s=tubeS(i),x=TX[i]-6,y=130,ids=st.busy?INFO[st.busy].ids:[];
  if(heating&&ids.indexOf(i)>=0){x=i==0?14:42;y=70;ptube(x,y,s,i,48);TS(String(i+1),x+6,124)}else{ptube(x+(ids.indexOf(i)>=0?wob:0),y,s,i);TS(String(i+1),TX[i],192)}}
 TS('Santan',44,204);TS('Putih telur',136,204);
 if(st.drop){var d=st.drop;d.t+=DT*1.67;L.pipette(TX[d.i],100,d.t*1.4,d.col);if(d.t>=1){st.drop=null;d.done()}}
 if(st.phase=='predict')T('Prediksi dulu!',W/2,56,'#e3c27a',7);if(st.shake>0)T('Kocok perlahan',W/2,56,'#e3c27a',6)}
function protein(cx,cy,un,seed){var g=L.g;g.strokeStyle='rgb(240,200,90)';g.lineWidth=2;g.beginPath();for(var i=0;i<22;i++){var a=i*1.1+seed,rad=8+3*Math.sin(i*1.7),fx=cx+rad*Math.cos(a),fy=cy+rad*Math.sin(a),ux=cx-40+i*4,uy=cy+6*Math.sin(i*.9+seed);g.lineTo(fx+(ux-fx)*un,fy+(uy-fy)*un)}g.stroke();g.lineWidth=1}
function drawZoom(){st.zt+=DT;var t=Math.min(1,st.zt/10);R(0,0,W,H,[16,22,26]);L.tag('ZOOM x1.000.000');if(t<.1)L.zoomRing(t*1.5);
 if(t<.5){var tt=t/.5;T('Protein rusak',W/2,30,'#fff',6);var un=ease((tt-.2)/.4),ag=ease((tt-.65)/.3);[[55,90],[125,100],[60,170],[130,180],[92,135]].forEach(function(p,j){protein(p[0]+(92-p[0])*ag*.5,p[1]+(140-p[1])*ag*.5,un,j)});
  TS('Panas, asam, dan alkohol memutus',W/2,250);TS('ikatan lemah → protein terbuka',W/2,262);TS('lalu menggumpal',W/2,274)}
 else{var t2=(t-.5)/.5;T('Minyak keluar',W/2,30,'#fff',6);var br=ease((t2-.2)/.3),up=ease((t2-.5)/.45),g=L.g;
  [[40,150],[90,180],[140,150],[60,210],[120,215]].forEach(function(p,j){var yy=p[1]+(74-p[1])*up,xx=p[0]+(90-p[0])*up*.6,rr=9+up*2;g.fillStyle=L.rgb(OIL);g.beginPath();g.arc(xx,yy,rr,0,7);g.fill();if(br<1)for(var k=0;k<10;k++){var a=k*.63+br*2*(j%2?1:-1),rad=rr+3+br*14;R(xx+rad*Math.cos(a)-1,yy+rad*Math.sin(a)-1,3,3,[240,240,240])}});
  if(up>.8){R(20,60,W-40,10,OIL);TS('lapisan minyak',W/2,46,'#e3c27a')}TS('Protein tak lagi membungkus butiran',W/2,250);TS('minyak → minyak bergabung dan naik.',W/2,262);TS('Inilah prinsip Njeleng!',W/2,274,'#e3c27a')}
 if(st.zt>10.5){st.zoom=false;afterZoom()}}
var DT=1/30,LAST=0;function loop(now){now=now||0;DT=LAST?Math.min(.1,Math.max(.001,(now-LAST)/1000)):1/30;LAST=now;draw();requestAnimationFrame(loop)}
function stp(){var list=['Prediksi','Panaskan 1 & 4','Cuka ke 2 & 5','Alkohol ke 3 & 6','Perbesar molekul'],keys=[null,'heat','cuka','alk',null];
 $('steps').innerHTML=list.map(function(s,i){var c='';if(i==0)c=st.phase=='predict'?'now':'done';else if(i<4)c=st.done[keys[i]]?'done':(st.busy==keys[i]?'now':'');else c=st.phase=='zoomready'?'now':st.phase=='done'?'done':'';return '<li class="'+c+'">'+(i+1)+'. '+s+'</li>'}).join('')}
function tabs(){$('tabs').innerHTML='<button id="bH">Panaskan</button><button id="bC">Tetesi cuka</button><button id="bA">Tetesi alkohol</button>';$('bH').onclick=doHeat;$('bC').onclick=function(){doDrop('cuka')};$('bA').onclick=function(){doDrop('alk')};lock()}
function lock(){var dis=st.phase=='predict'||!!st.busy;$('bH').disabled=dis||!!st.done.heat;$('bC').disabled=dis||!!st.done.cuka;$('bA').disabled=dis||!!st.done.alk}
function predict(){stp();L.predictUI('Tabung 1–3 berisi santan encer, tabung 4–6 berisi larutan putih telur. Prediksi dulu: perlakuan mana yang dapat <b>merusak struktur protein</b> (denaturasi)?',['Hanya pemanasan','Pemanasan dan cuka','Pemanasan, cuka, dan alkohol'],[2],ready)}
function ready(){st.phase='treat';stp();lock();L.say('Pilih perlakuan di bagian <b>Pilih percobaan</b>: panaskan tabung 1 dan 4, teteskan cuka ke tabung 2 dan 5, atau teteskan alkohol ke tabung 3 dan 6. Urutannya bebas.')}
function finish(key){st.done[key]=true;st.busy=null;sfx.win();$('say').textContent=INFO[key].msg;L.speak(INFO[key].msg);table();stp();lock();
 if(st.done.heat&&st.done.cuka&&st.done.alk){st.phase='zoomready';stp();setTimeout(function(){L.say('Ketiga perlakuan sudah dicoba. Semuanya merusak struktur protein. Tekan <b>Perbesar ke molekul</b> untuk melihat mengapa minyak keluar dari santan.')},3500)}}
function doHeat(){L.ac();st.busy='heat';stp();lock();$('timerBox').hidden=false;$('tml').textContent='Waktu pemanasan';$('tm').value=0;$('tmo').textContent='0:00';
 L.say('Tabung 1 dan 4 dimasukkan ke penangas air mendidih. Geser waktu pemanasan sampai 5 menit, atau tekan putar otomatis.','<div class="opts"><button class="main" id="auto">Putar otomatis</button></div>');
 $('auto').onclick=function(){$('auto').disabled=true;var iv=setInterval(function(){var v=Math.min(300,+$('tm').value+5);$('tm').value=v;heat(v);if(v>=300)clearInterval(iv)},80)}}
function heat(v){if(st.busy!='heat')return;st.heatT=v;$('tmo').textContent=(v/60|0)+':'+L.pad(v%60);st.k.heat=ease(v/300);if(v>=300){$('timerBox').hidden=true;finish('heat')}}
function doDrop(key){L.ac();st.busy=key;stp();lock();var ids=INFO[key].ids,col=key=='cuka'?[235,235,215]:[225,235,240];
 L.say(key=='cuka'?'Teteskan 10 tetes cuka dapur ke tabung 2 dan tabung 5, lalu kocok perlahan.':'Teteskan 10 tetes alkohol 70% ke tabung 3 dan tabung 6, lalu kocok perlahan. Ingat, jauhkan alkohol dari api.');
 var n=0;function one(){st.drop={i:ids[n],t:0,col:col,done:function(){sfx.drop();n++;if(n<2)one();else{st.shake=1.5;sfx.shake();var k=0,iv=setInterval(function(){k+=.04;st.k[key]=ease(k);if(k>=1){clearInterval(iv);finish(key)}},60)}}}}
 setTimeout(one,1200)}
function afterZoom(){st.phase='done';stp();L.say('Panas, asam, dan alkohol sama-sama merusak struktur protein. Pada santan, protein yang rusak tidak lagi membungkus butiran minyak, sehingga minyak keluar. Inilah prinsip Njeleng. Lanjutkan ke pertanyaan diskusi.');table()}
function table(){var rows=['heat','cuka','alk'];$('tablewrap').innerHTML='<table><thead><tr><th>Perlakuan</th><th>Santan encer</th><th>Putih telur</th></tr></thead><tbody>'+rows.map(function(k){var d=st.done[k];return '<tr><td>'+INFO[k].n+'</td><td>'+(d?INFO[k].san:'<small>belum diuji</small>')+'</td><td>'+(d?INFO[k].tel:'<small>belum diuji</small>')+'</td></tr>'}).join('')+'</tbody></table>';
 var all=st.done.heat&&st.done.cuka&&st.done.alk;$('concl').classList.toggle('show',!!all);if(all)$('concl').innerHTML='<b>Kesimpulan:</b> pemanasan, asam (cuka), dan alkohol menyebabkan denaturasi protein. Pada santan, denaturasi protein memecah emulsi sehingga minyak terpisah, prinsip yang dipakai dalam <i>Njeleng</i>.';L.postH()}
$('tm').oninput=function(e){heat(+e.target.value)};
$('zoom').onclick=function(){L.ac();if(st.phase!='zoomready'&&st.phase!='done'){$('say').textContent='Coba ketiga perlakuan dulu, lalu perbesar ke molekul.';L.speak($('say').textContent);return}sfx.zoom();st.zoom=true;st.zt=0;var m='Kita perbesar sejuta kali. Perhatikan protein yang awalnya terlipat rapi lalu terbuka dan menggumpal.';$('say').textContent=m;L.speak(m)};
$('reset').onclick=function(){init();$('timerBox').hidden=true;tabs();predict();table()};
L.toggles();init();tabs();predict();table();requestAnimationFrame(loop);
})();
