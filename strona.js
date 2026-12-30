import{zrobScene}from'./scena.js?v=3';
// Tu zmienia się przycisk: dziś zapisy do testów, później link do Google Play.
const CTA={tekst:'Dołącz do testów',adres:'https://docs.google.com/forms/d/e/1FAIpQLScW7yVe90NOPcEbNRKbeGc1a7KiQBlpETl7cpp9iKb1pnZUFg/viewform'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('.cta').forEach(a=>{a.textContent=CTA.tekst;a.href=CTA.adres});
const spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=innerWidth<760,kl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),gl=(a,b,v)=>{v=kl((v-a)/(b-a));return v*v*(3-2*v)},po=(a,b,m)=>a+(b-a)*m;

// Dane sylwetek: [id, nazwa, nadwozie, wersja, skaner w kadrze źródłowym]
const w='W aplikacji',n='W następnej wersji';
const AUTA={Audi:[
['a4-b9-allroad-przed','A4 allroad B9','2016–2019',w,[[208,616],[524,611]]],['a4-b9-allroad-po','A4 allroad B9','od 2019',w,[[208,617],[545,613]]],['a4-b9-avant-przed','A4 Avant B9','2015–2019',w,[[198,626],[524,621]]],['a4-b9-avant-po','A4 Avant B9','od 2019',w,[[206,627],[550,623]]],['a4-b9-sedan-przed','A4 B9','2015–2019',w,[[198,626],[524,621]]],['a4-b9-sedan-po','A4 B9','od 2019',w,[[206,627],[550,623]]],
['a5-f5-sportback-przed','A5 Sportback F5','do 2019',w,[[210,637],[568,637]]],['a5-f5-sportback-po','A5 Sportback F5','od 2019',w,[[205,630],[554,626]]],['a5-f5-coupe-przed','A5 Coupé F5','do 2019',w,[[210,637],[568,637]]],['a5-f5-coupe-po','A5 Coupé F5','od 2019',w,[[207,632],[565,628]]],['a5-f5-cabriolet-przed','A5 Cabriolet F5','do 2019',w,[[210,637],[568,637]]],['a5-f5-cabriolet-po','A5 Cabriolet F5','od 2019',w,[[205,630],[552,626]]],['q5-fy-przed','Q5 FY','2017–2020',w,[[205,565],[560,565]]],['audi-q5-fy-po','Q5 FY','od jesieni 2020',n,[[205,552],[606,551]]],
['a4-b8-avant-po','A4 Avant B8','2012–2015',w,[[258,626],[526,621]]],['a4-b8-sedan-po','A4 B8','2012–2015',w,[[258,626],[526,621]]],['a4-b8-allroad-po','A4 allroad B8','2012–2015',w,[[258,600],[526,595]]],['a6-c8-avant-przed','A6 Avant C8','2018–2023',w,[[196,644],[548,638]]],['a6-c8-sedan-przed','A6 C8','2018–2023',w,[[196,644],[548,638]]],['a6-c8-allroad-przed','A6 allroad C8','2018–2023',w,[[196,618],[548,612]]],['audi-q3-f3','Q3 F3','2018–2024',w,[[202,562],[588,562]]],['audi-s6-c8-avant-po','S6 Avant C8','2023–2025',w,[[196,644],[572,638]]],['audi-rs3-8v-sportback-po','RS3 Sportback 8V','2017–2020',w,[[238,644],[556,638]]],['audi-rs3-8v-sedan-po','RS3 8V','2017–2020',w,[[238,644],[556,638]]],
['audi-a3-8v-sportback-po','A3 Sportback 8V','2016–2020',n,[[246,644],[540,638]]],['audi-a3-8v-sedan-po','A3 8V','2016–2020',n,[[246,644],[540,638]]],['audi-a6-c7-avant-po','A6 Avant C7','2014–2018',n,[[240,628],[505,628]]],['audi-a7-c8-sportback-przed','A7 Sportback C8','2018–2023',n,[[196,644],[548,638]]]],
Volkswagen:[['vw-golf-vii-hatchback-przed','Golf VII','przed liftingiem',w,[[265,537],[530,535]]],['vw-passat-b8-variant-przed','Passat Variant B8','przed liftingiem',w,[[265,556],[575,554]]],['vw-passat-b8-sedan-przed','Passat B8','przed liftingiem',w,[[265,556],[575,554]]],['vw-tiguan-allspace-przed','Tiguan Allspace','2017–2021',w,[[228,488],[558,488]]]],
'Škoda':[['skoda-octavia-iii-combi-przed','Octavia III Combi','przed liftingiem',w,[[290,556],[545,550]]],['skoda-octavia-iii-liftback-przed','Octavia III','przed liftingiem',w,[[290,556],[545,550]]],['skoda-superb-iii-combi-przed','Superb III Combi','przed liftingiem',w,[[312,568],[552,566]]],['skoda-superb-iii-liftback-przed','Superb III','przed liftingiem',w,[[312,568],[552,566]]]],
SEAT:[['seat-leon-iii-hatchback-przed','Leon III','przed liftingiem',w,[[345,567],[530,565]]]],
CUPRA:[['cupra-ateca-po','Ateca','od 2020',n,[[235,494],[560,494]]]]};
const MOJE=AUTA.Audi[0];

// Dźwięk: oryginalne nagrania, skaner reaguje na ich głośność
let ac,an,bufor={},gra=null,wl=false,probki;
const zaladuj=async k=>bufor[k]??=fetch(`glos/${k}.mp3`).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b));
const ustawDzwiek=v=>{wl=v;if(v&&!ac){ac=new(window.AudioContext||webkitAudioContext);an=ac.createAnalyser();an.fftSize=512;probki=new Uint8Array(512);an.connect(ac.destination)}ac?.resume();if(!v)stop();$$('.dzwiek').forEach(b=>{b.setAttribute('aria-pressed',v);b.title=v?'Wyłącz dźwięk':'Włącz dźwięk';b.setAttribute('aria-label',b.title)})};
const stop=()=>{try{gra?.stop()}catch{}gra=null};
const mow=async k=>{if(!wl)return;stop();const zn=gra={stop(){}};try{const b=await zaladuj(k);if(gra!==zn)return;const s=ac.createBufferSource();s.buffer=b;s.connect(an);s.onended=()=>{if(gra===s)gra=null};s.start();gra=s}catch(e){gra=null;console.warn('Nagranie',e)}};
$$('.dzwiek').forEach(b=>b.onclick=()=>{ustawDzwiek(!wl);if(wl)mow(widok=='holo'?STANY[stan].glos:$('#start').classList.contains('film')?'rozgrzewam':'rozgrzany')});

// Cztery stany z aplikacji. Liczby są symulacją.
const STANY=[{glos:'rozgrzewam',cz:[1,0,0],plyn:[46,71],olej:[32,58],sadza:[22,22],k:'#46beff'},{glos:'rozgrzany',cz:[0,0,0],plyn:[82,88],olej:[78,90],sadza:[22,22],k:'#f2f6fb'},{glos:'dpf-start',cz:[0,1,0],plyn:[88,89],olej:[92,97],sadza:[22,7],k:'#ff9a1f'},{glos:'dpf-koniec',cz:[0,0,0],plyn:[89,88],olej:[97,92],sadza:[6,6],k:'#f2f6fb'}];
let czeka=0,stan=0,odStanu=0,widok='start';
const kroki=$$('.krok'),holo=$('#hologram'),lik={plyn:$('#plyn'),olej:$('#olej'),sadza:$('#sadza')},luki={plyn:$('#l-plyn'),olej:$('#l-olej')},slup=$('#slup');
slup.innerHTML='<i></i>'.repeat(10);
const wejdz=i=>{stan=i;odStanu=performance.now();kroki.forEach((k,j)=>{k.classList.toggle('on',i==j)});holo.style.setProperty('--k',STANY[i].k);stop();clearTimeout(czeka);czeka=setTimeout(()=>{if(widok=='holo'&&stan==i)mow(STANY[i].glos)},450)};
kroki.forEach((k,i)=>k.querySelector('button').onclick=()=>{if(!wl)ustawDzwiek(true);odStanu=performance.now();mow(STANY[i].glos)});

// Wybór auta
let marka='Audi',wybrane=MOJE,sc=null,naScenie=null,zajete=false,zapas={};
const lista=$('#modele'),marki=$('#marki');
const opis=a=>{$('#nazwa').textContent=marka+' '+a[1];$('#lata').textContent=a[2];$('#st-rys').textContent=a[3]==w?'Gotowa, jest w aplikacji':'Gotowa, wejdzie w następnej wersji';$('#st-diag').textContent=/^a4-b9/.test(a[0])?'Potwierdzona dla 2.0 TDI z kodem DETA. Inne silniki: na razie podstawowe odczyty, oceny i porady wkrótce':a[3]==w?'Podstawowe odczyty, bez pełnych ocen. Sprawdzamy z testerami':'Jeszcze niepotwierdzona. Zaczniemy od podstawowych odczytów'};
const pokaz=async a=>{wybrane=a;opis(a);$$('#modele button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==a[0]));$('#zapas').src=`auta/${a[0]}.webp`;if(sc)await naScene(a)};
// Nieudane wczytanie nie zostaje w pamięci: próbujemy od nowa po 0,6 s, 1,5 s, 3 s i dalej co 5 s, dopóki auto jest wybrane.
const wezAuto=cel=>zapas[cel]??=(async()=>{for(let i=0;;i++){try{return await sc.obraz(`auta/${cel}.webp`+(i?'?p='+i:''))}catch(e){await new Promise(r=>setTimeout(r,[600,1500,3000][i]||5000));if(cel!=wybrane[0]&&cel!=MOJE[0]){delete zapas[cel];throw e}}}})();
const naScene=async a=>{if(naScenie==a[0])return;const cel=a[0];let img;try{img=await wezAuto(cel)}catch{return}if(zajete||cel==naScenie)return;const pierwszy=!naScenie;naScenie=cel;sc.auto(img,a[4],pierwszy||spokoj);if(!pierwszy&&!spokoj){zajete=true;morfOd=performance.now()}};
let morfOd=0;
const modele=()=>{lista.replaceChildren(...AUTA[marka].map(a=>{const b=document.createElement('button');b.type='button';b.dataset.id=a[0];b.append(a[1]);const s=document.createElement('small');s.textContent=a[2];b.append(s);b.onclick=()=>pokaz(a);return b}))};
Object.keys(AUTA).forEach(m=>{const b=document.createElement('button');b.type='button';b.textContent=m;b.onclick=()=>{marka=m;$$('#marki button').forEach(x=>x.setAttribute('aria-pressed',x==b));modele();pokaz(AUTA[m][0])};b.setAttribute('aria-pressed',m==marka);marki.append(b)});
modele();opis(MOJE);lista.firstChild.setAttribute('aria-pressed',true);

// Wykresy z przykładowego raportu (dane zmyślone)
{const K=[9.3,9.8,11,12,12.6,13.2,14,4,5,5.8,6.2,6.6,7,8];$('#dpf').innerHTML=K.map((v,i)=>`<div class="${i==7?'czysty':''}"><b style="height:${v/16*100}%;transition-delay:${i*45}ms"></b><span>${(i%3==0&&i!=6)||i==7?i+1:''}</span></div>`).join('');
const kr=(T,s,m)=>{let d='';for(let x=0;x<=m;x+=1){const t=s+(89-s)*(1-Math.exp(-x/T));d+=(x?'L':'M')+(40+x*13.2).toFixed(1)+' '+(210-t*2).toFixed(1)}return d};
$('#temp').innerHTML=[0,40,80].map(t=>`<line x1="40" x2="568" y1="${210-t*2}" y2="${210-t*2}" class="${t==80?'prog':''}"/><text x="32" y="${215-t*2}" text-anchor="end">${t}°</text>`).join('')+[0,10,20,30,40].map(x=>`<text x="${40+x*13.2}" y="234" text-anchor="middle">${x}${x==40?' min':''}</text>`).join('')+[kr(9,4,40),kr(8.2,9,31),kr(7.6,14,22)].map((d,i)=>`<path d="${d}" pathLength="1" style="transition-delay:${i*250}ms"/>`).join('');
const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('widac');o.unobserve(x.target)}}),{threshold:.35});$$('.wykres').forEach(x=>o.observe(x))}

// Scena
const plotno=$('#scena');try{sc=zrobScene(plotno,tel||(navigator.hardwareConcurrency||8)<=4)}catch(e){console.warn(e)}
const CZAS=10.8;let t0=null,koniec=true,cx=0,cy=0,cw=0,poziom=0;
const start=$('#start');const koniecWstepu=()=>{koniec=true;start.classList.add('gotowe');start.classList.remove('film');};
$('#pomin').onclick=koniecWstepu;
if(!sc){document.documentElement.classList.add('bez-sceny');koniecWstepu()}
else(async()=>{
 const S=sc.S;sc.rozmiar();addEventListener('resize',()=>sc.rozmiar());
 // Na telefonie auto mieści się zawsze w wolnym miejscu między napisami (paski przeglądarki zmieniają wysokość okna).
 const okno=$('.okno'),sekA=$('#auto'),nagA=$('#auto h2'),tresc=$('#start .tresc'),znika=[tresc,$('#pomin'),$('#powtorz'),$('#cicho'),$('#dalej')],symul=$('.symul');
 const poz=(e,k)=>{let y=0;while(e&&e!==k){y+=e.offsetTop;e=e.offsetParent}return y};let M=null;
 const wolne=(W,x,maxW,g,d)=>{const h=Math.min(maxW*.5424,Math.max(60,d-g)/(0.881-0.066)),c=g+(d-g)/2;return[x,c+h*(.5-(0.881+0.066)/2),h/.5424]};
 const mierz=()=>{const W=innerWidth,H=okno.offsetHeight,lez=W<860&&W>H*1.25;const kr=Math.min(...kroki.map(k=>poz(k,okno)));const l=$('#start .lead'),b=$('#start .marka .rzad'),ml=$('#marki');
  M={W,H,lez,start:lez?[W*.75,H*.5,Math.min(W*.48,H*1.3)]:wolne(W,W*.5,W*1.12,poz(l,start)+l.offsetHeight+6,poz(b,start)-10),holo:lez?wolne(W,W*.73,W*.56,14,H-112):wolne(W,W*.5,W*1.08,18,kr-14),auto:wolne(W,W*.5,W*1.06,poz(nagA,sekA)+nagA.offsetHeight+6,poz(ml,sekA)-14)}};
 addEventListener('resize',mierz);document.fonts?.ready.then(mierz);
 const cel=()=>{const W=innerWidth,H=innerHeight,waski=W<860;if(!M||M.W!=W)mierz();const r=holo.getBoundingClientRect(),a=sekA.getBoundingClientRect();
  const P=waski?M:{start:[W*.685,H*.50,Math.min(W*.68,H*1.3)],holo:[W*.69,H*.42,Math.min(W*.64,H*1.15)],auto:[W*.69,H*.42,Math.min(W*.64,H*1.15)]};
  const Hw=waski?M.H:H,h=waski?kl((start.offsetHeight-r.top)/start.offsetHeight):kl(1-r.top/H),u=kl(1-a.top/Hw);const m=(x,y,v)=>x.map((q,i)=>po(q,y[i],v*v*(3-2*v)));let p=m(P.start,P.holo,h);if(u>0)p=m(P.holo,P.auto,u);
  // napisy, które przy przewijaniu przejechałyby po aucie, gasną wcześniej
  const o1=1-gl(.03,.15,h),o2=1-gl(.01,.13,u),o3=waski?gl(.8,.97,u):1;for(const e of znika){if(e==tresc&&!waski){e.style.opacity=e.style.pointerEvents='';continue}e.style.opacity=o1<1?o1:'';e.style.pointerEvents=o1<.3?'none':''}const o4=gl(.8,.98,h);symul.style.opacity=o4<1?o4:'';okno.style.opacity=o2<1?o2:'';nagA.style.opacity=o3<1?o3:'';
  widok=u>.5?'auto':h>.5?'holo':'start';return[p,a,waski?Math.min(0,a.top):Math.min(0,a.bottom-innerHeight)]};
 // Wstęp gra przy każdym wejściu na górę strony i przy każdym odświeżeniu; nie gra po wejściu z odnośnika do sekcji ani po „wstecz”.
 const jak=performance.getEntriesByType('navigation')[0]?.type;
 if(jak=='reload'&&!spokoj){history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);const naGore=()=>scrollTo({top:0,behavior:'instant'});naGore();addEventListener('load',()=>{if(start.classList.contains('film'))naGore();setTimeout(()=>history.scrollRestoration='auto',300)},{once:true})}
 const film=!spokoj&&(jak=='reload'||jak!='back_forward'&&!location.hash&&scrollY<40);
 // Nagranie studyjne auta; gdy nie wczyta się w 3 s albo przeglądarka go nie puści, wstęp gra ze zdjęcia.
 let kino=null,ruszylo=false,odKina=0,pominiety=false;$('#pomin').addEventListener('click',()=>pominiety=true);if(film){start.classList.add('film');start.dataset.akt=0}const wezKino=()=>new Promise(ok=>{const v=kino||document.createElement('video');if(kino&&v.currentTime==0)return ok(v);v.muted=true;v.playsInline=true;v.preload='auto';v.src='film/hero.mp4';const t=setTimeout(()=>ok(null),3000);v.onloadeddata=()=>{clearTimeout(t);kino=v;ok(v)};v.onerror=()=>{clearTimeout(t);ok(null)};v.load()});
 const graj=async()=>{const[f,l,v]=await Promise.all([sc.obraz('img/foto.webp'),sc.obraz('img/swiatla.webp'),wezKino()]);if(pominiety){pominiety=false;return}sc.zdjecie(f,l);ruszylo=false;odKina=0;S.film=v?1:0;if(v){v.pause();sc.nagranie(v)}S.skan=0;S.lampy=0;t0=performance.now();koniec=false;start.classList.remove('gotowe');start.dataset.akt=0;start.classList.add('film')};
 $('#powtorz').onclick=()=>{pominiety=false;scrollTo({top:0,behavior:'instant'});graj()};
 const petla=ms=>{requestAnimationFrame(petla);const t=ms/1000;const[p,a,zj]=cel();const doly=a.bottom;plotno.style.visibility=doly<-20?'hidden':'visible';if(doly<-20||document.hidden)return;
  const plynnie=spokoj?1:.12;cx=cx?po(cx,p[0],plynnie):p[0];cy=cy?po(cy,p[1],plynnie):p[1];cw=cw?po(cw,p[2],plynnie):p[2];S.srodek=[cx,cy+zj];S.szer=cw;
  if(gra&&an){an.getByteTimeDomainData(probki);let s=0;for(const v of probki)s+=(v-128)**2;poziom=po(poziom,kl(Math.sqrt(s/512)/34),.35)}else poziom=po(poziom,0,.15);
  S.glos=poziom;S.mowi=po(S.mowi,gra?1:0,.15);
  let cz=[0,0,0];
  if(!koniec){const f=(ms-t0)/1000;S.wstep=1;if(S.film&&!ruszylo&&f>.9){ruszylo=true;kino.play().catch(()=>S.film=0)}if(S.film){if(ruszylo&&!odKina&&kino.currentTime>.03)odKina=ms;S.film=1+(odKina?gl(0,250,ms-odKina):0);if(ruszylo&&!odKina&&f>2.8)S.film=0}S.skan=gl(.2,1.2,f);const zap=gl(1.5,1.62,f)*(1-.8*gl(1.72,1.84,f)+.8*gl(1.95,2.15,f));S.led=zap;S.lampy=zap*.38*(1-gl(7.4,8.6,f)*.7);S.pas=po(-.5,1.75,gl(2.2,5.2,f));S.foto=gl(2.6,4.7,f)*.92;S.wiazka=po(-.25,1.3,kl((f-5)/3.4));S.moc=1;cz[0]=gl(8.1,8.8,f)*(1-gl(9.8,10.8,f));start.dataset.akt=f<4.5?1:f<5?0:f<7.7?2:3;const m=gl(5.3,5.6,f)*(1-gl(7.3,7.8,f));if(m>0){S.mowi=Math.max(S.mowi,m);S.glos=Math.max(S.glos,m*(.3+.45*Math.abs(Math.sin(f*9.1)*Math.sin(f*4.3+1))))}if(f>CZAS)koniecWstepu();if(scrollY>innerHeight*.6)koniecWstepu()}
  else{S.wstep=0;S.skan=po(S.skan,1,.1);S.lampy=po(S.lampy,.1,.05);
   if(widok=='holo'){const r=holo.getBoundingClientRect();const i=kl(Math.floor(-r.top/(r.height-innerHeight)*4),0,3);if(i!=stan||!holo.classList.contains('zyje')){holo.classList.add('zyje');wejdz(i)}
    const z=STANY[stan],e=1-Math.exp(-(ms-odStanu)/2600);cz=naScenie==MOJE[0]?z.cz:cz;for(const k in lik)lik[k].textContent=Math.round(po(z[k][0],z[k][1],e));for(const k in luki)luki[k].style.strokeDashoffset=1-kl(po(z[k][0],z[k][1],e)/120);const s=Math.round(po(z.sadza[0],z.sadza[1],e)/2.6);[...slup.children].forEach((x,j)=>x.className=j<s?'on':'')}
   else{if(holo.classList.contains('zyje')){holo.classList.remove('zyje');stop()}}
   if(widok!='auto')naScene(MOJE);else if(naScenie!=wybrane[0])naScene(wybrane)}
  S.czesci=S.czesci.map((v,i)=>po(v,cz[i],.06));
  if(zajete){S.morf=kl((ms-morfOd)/1700);if(S.morf>=1)zajete=false}
  sc.rysuj(spokoj?1.65:t)};
 const[img,cz]=await Promise.all([sc.obraz(`auta/${MOJE[0]}.webp`),sc.obraz('img/podzespoly.webp')]);zapas[MOJE[0]]=Promise.resolve(img);sc.czesci(cz);await naScene(MOJE);
 document.documentElement.classList.add('scena');
 if(film)await graj();else koniecWstepu();requestAnimationFrame(petla)
})().catch(e=>{console.warn(e);document.documentElement.classList.add('bez-sceny');koniecWstepu()});

// Finał: przód auta w ciemności, światło skanera odsłania karoserię
{const sek=$('#testy'),pl=$('#final'),x=pl.getContext('2d'),A=1224,B=900,SY=497,SX=[372,852];let w=[],od=0,chce=0,swieci=0,chodzi=false;
const obr=u=>new Promise((ok,z)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=z;i.src=u});
const plyta=()=>{const c=document.createElement('canvas');c.width=A*.66|0;c.height=B*.66|0;return c};
const promien=(k,sx,sy,r,a)=>{const g=k.createRadialGradient(0,0,0,0,0,1);for(const[p,v]of[[0,1],[.25,.72],[.5,.33],[.75,.09],[1,0]])g.addColorStop(p,`rgba(0,0,0,${v*a})`);k.save();k.translate(sx,sy);k.scale(r[0],r[1]);k.fillStyle=g;k.fillRect(-9,-9,18,18);k.restore()};
const krok=ms=>{if(!chodzi)return;const f=spokoj?9:(ms-od)/1000;const W=pl.clientWidth,H=pl.clientHeight,d=Math.min(devicePixelRatio||1,1.5);if(pl.width!=Math.round(W*d)||pl.height!=Math.round(H*d)){pl.width=Math.round(W*d);pl.height=Math.round(H*d)}
 const m=sek.querySelector('.garaz'),mh=m.offsetHeight,sz=Math.min(mh*1.22*A/B,W*(W<860?1.12:.74)),k=sz/A,ox=W/2-sz/2,oy=m.offsetTop+mh*.52-B*k*.46;
 swieci+=((chce?1:0)-swieci)*.07;const sk=gl(.3,1.3,f),faza=spokoj?.5:.5-.5*Math.cos((f-.3)*1.35),px=SX[0]+(SX[1]-SX[0])*faza,zap=gl(3,3.12,f)*(1-.75*gl(3.2,3.3,f)+.75*gl(3.42,3.6,f));
 x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,W,H);x.translate(ox,oy);x.scale(k,k);x.globalCompositeOperation='lighter';
 // odblask na podłodze
 const p=x.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,'rgba(190,14,10,.34)');p.addColorStop(.5,'rgba(120,6,5,.11)');p.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalAlpha=sk;x.translate(A/2+(px-A/2)*.5,842);x.scale(700,64);x.fillStyle=p;x.fillRect(-1,-1,2,2);x.restore();
 if(w.length){const[sw,ko,le,cz,rob]=w;x.globalAlpha=gl(.9,3,f)*.85;x.drawImage(ko,0,0,A,B);
  const q=rob.getContext('2d'),s=rob.width/A;for(const[co,r,a]of[[cz,[430,300],1],[sw,[620,430],.2+.55*swieci]]){q.globalCompositeOperation='copy';q.drawImage(co,0,0,rob.width,rob.height);q.globalCompositeOperation='destination-in';q.setTransform(s,0,0,s,0,0);promien(q,px,SY,co==sw&&swieci>.02?[r[0]*(1+swieci),r[1]*(1+swieci)]:r,1);q.setTransform(1,0,0,1,0,0);x.globalAlpha=sk*a;x.drawImage(rob,0,0,A,B)}
  x.globalAlpha=zap*(.42+.58*swieci);x.drawImage(le,0,0,A,B);
  for(const lx of[250,974]){const g=x.createRadialGradient(lx,408,0,lx,408,230);g.addColorStop(0,'rgba(150,185,235,.34)');g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=zap*(.3+.7*swieci);x.fillStyle=g;x.fillRect(lx-230,178,460,460)}}
 // skaner: ostry punkt, smuga i poświata
 const kier=Math.sign(Math.sin((f-.3)*1.35))||1;x.globalAlpha=sk;for(const[dx,rx,ry,c]of[[0,150,46,'255,26,18,.55'],[-kier*46,120,7,'255,40,30,.75'],[0,64,6,'255,120,105,1'],[0,34,3,'255,240,235,1']]){const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${c})`);g.addColorStop(1,'rgba(255,0,0,0)');x.save();x.translate(px+dx,SY);x.scale(rx,ry);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
 if(!spokoj)requestAnimationFrame(krok)};
if(!spokoj)sek.classList.add('czeka');
const cta=sek.querySelector('.cta');for(const[z,v]of[['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]])cta.addEventListener(z,()=>{chce=v});
let gotowe=null;const wczytaj=()=>gotowe??=Promise.all(['swiatlo','kontur','led'].map(n=>obr(`img/przod-${n}.webp`))).then(o=>{const c=plyta(),q=c.getContext('2d');q.drawImage(o[0],0,0,c.width,c.height);q.globalCompositeOperation='multiply';q.fillStyle='#ff2a20';q.fillRect(0,0,c.width,c.height);w=[...o,c,plyta()];if(spokoj&&chodzi)krok(0)}).catch(()=>{});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){wczytaj();o.disconnect()}},{rootMargin:'900px'}).observe(sek);
new IntersectionObserver(e=>{const v=e[0];if(v.intersectionRatio>.35&&sek.classList.contains('czeka')){sek.classList.remove('czeka');od=performance.now()}const byl=chodzi;chodzi=v.isIntersecting&&!sek.classList.contains('czeka');if(chodzi&&!byl){if(!od)od=performance.now();requestAnimationFrame(krok)}},{threshold:[0,.1,.36,.6]}).observe(sek);
if(spokoj)addEventListener('resize',()=>krok(0));}

// Lista modeli na telefonie: zanikający brzeg, podpowiedź i jedno lekkie przesunięcie na zachętę
{const pod=$('#podpowiedz');const spr=()=>{const reszta=lista.scrollWidth-lista.clientWidth,jest=innerWidth<860&&reszta>8;lista.classList.toggle('wiecej',jest&&lista.scrollLeft<reszta-8);pod.classList.toggle('jest',jest);if(jest)pod.firstChild.textContent=`Przesuń palcem, modeli: ${lista.children.length}`};
lista.addEventListener('scroll',spr,{passive:true});addEventListener('resize',spr);new MutationObserver(()=>{lista.scrollLeft=0;spr()}).observe(lista,{childList:true});spr();document.fonts?.ready.then(spr);
if(!spokoj)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(!lista.classList.contains('wiecej')||lista.scrollLeft)return;let ruszyl=false;lista.addEventListener('pointerdown',()=>ruszyl=true,{once:true});lista.style.scrollSnapType='none';setTimeout(()=>{if(!ruszyl)lista.scrollTo({left:72,behavior:'smooth'})},700);setTimeout(()=>{if(!ruszyl)lista.scrollTo({left:0,behavior:'smooth'});},1300);setTimeout(()=>lista.style.scrollSnapType='',1900)},{threshold:.9}).observe(lista)}

// nagranie z auta ma własny dźwięk, więc głos strony wtedy milknie
$('#nagranie').addEventListener('play',()=>{if(wl)ustawDzwiek(false)});
