// Efek suara, combo, dan confetti
let streak = 0, audio;
let muted = localStorage.getItem('muted') === '1';
function beep(freq, delay = 0){
  if(muted) return;
  audio ||= new AudioContext();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + delay;
  o.type = 'triangle'; o.frequency.value = freq;
  g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .2);
}
function confetti(n = 40){
  for(let i = 0; i < n; i++){
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.cssText = `left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()*.4}s`;
    document.body.append(c); setTimeout(() => c.remove(), 2200);
  }
}
function fx(ok){
  document.getElementById('combo')?.remove();
  if(!ok){ streak = 0; beep(160); return; }
  streak++; beep(660); beep(880, .09);
  if(streak < 2) return;
  const d = document.createElement('div');
  d.id = 'combo'; d.textContent = `Combo x${streak}!`;
  document.body.append(d); setTimeout(() => d.remove(), 800);
  if(streak % 5 === 0) confetti();
}
const mute = document.createElement('button');
mute.id = 'mute'; mute.textContent = muted ? '🔇' : '🔊';
mute.setAttribute('aria-label', 'Suara');
mute.onclick = () => { muted = !muted; localStorage.setItem('muted', muted ? '1' : '0'); mute.textContent = muted ? '🔇' : '🔊'; };
document.body.append(mute);
