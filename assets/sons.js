/* Sons do site: clique em todo botão/link, digitação do diálogo e comemoração. */
(()=>{let AC=null,liberado=false;
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const ctx=()=>{try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}};
const destrava=()=>{const a=ctx();if(!a||liberado)return;try{const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0);liberado=true}catch(e){}};
['touchstart','touchend','pointerdown','mousedown','click','keydown'].forEach(ev=>document.addEventListener(ev,destrava,{capture:true,passive:true}));
const ruido=(t,d,vol,freq,q)=>{const a=ctx();if(!a)return;const n=Math.max(1,Math.floor(a.sampleRate*d)),buf=a.createBuffer(1,n,a.sampleRate),c=buf.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(a.currentTime+t)};
const tom=(t,f1,f2,d,vol,tipo)=>{const a=ctx();if(!a)return;const t0=a.currentTime+t,o=a.createOscillator(),g=a.createGain();o.type=tipo||'sine';o.frequency.setValueAtTime(f1,t0);o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.02)};
/* clique de botão: toque leve e sutil */
const clique=()=>{ruido(0,.012,.32,2400,1.1);tom(0,900,520,.018,.05)};
/* tecla de celular (estilo teclado do iPhone): "tique" curto, seco e brilhante, com corpo leve */
const tecla=t=>{const v=.85+Math.random()*.3;ruido(t,.006,.75*v,3600+Math.random()*700,1.6);ruido(t+.001,.014,.32*v,1500,3.5);tom(t,2300+Math.random()*200,1700,.012,.045*v)};
const digita=ms=>{let t=.05;const fim=ms/1000-.06;while(t<fim){tecla(t);t+=.085+Math.random()*.07;if(Math.random()<.1)t+=.15+Math.random()*.12}};
/* comemoração: moeda + acorde + brilhos */
const festa=()=>{const a=ctx();if(!a)return;const n=(f,t,d,tp,v)=>{const t0=a.currentTime+t,o=a.createOscillator(),e=a.createGain();o.type=tp||'triangle';o.frequency.value=f;e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(v||.22,t0+.01);e.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(e);e.connect(a.destination);o.start(t0);o.stop(t0+d+.05)};
n(1975,0,.12,'square',.12);n(2637,.07,.5,'square',.12);[[1046,.28],[1318,.36],[1568,.44],[2093,.52]].forEach(([f,t])=>n(f,t,.9));for(let i=0;i<6;i++)n(3000+Math.random()*1500,.6+i*.09,.18,'sine',.15)};
window.AFsom={clique,digita,festa};
const SEL='a,button,label,summary,select,input[type=checkbox],input[type=radio],input[type=submit],[role=button],.op,.opcao,.tese,.area';
document.addEventListener('click',e=>{if(e.target.closest(SEL))clique()},true);
/* links que trocam de página esperam o clique soar */
document.addEventListener('click',e=>{const l=e.target.closest('a[href]');if(!l||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;if(l.target&&l.target!=='_self')return;if(l.hasAttribute('download')||l.origin!==location.origin)return;if(l.pathname===location.pathname&&l.search===location.search&&l.hash)return;e.preventDefault();setTimeout(()=>{location.href=l.href},120)});
})();
