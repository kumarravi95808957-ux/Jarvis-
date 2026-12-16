import { Capacitor } from '@capacitor/core';
const $ = id => document.getElementById(id);
const answer = (text, voice=true) => {
  $('answer').textContent = text;
  if (voice && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'hi-IN'; speechSynthesis.speak(u);
  }
};
const apps = {
  youtube:'https://www.youtube.com/',
  whatsapp:'https://wa.me/',
  gmail:'https://mail.google.com/',
  instagram:'https://www.instagram.com/',
  chrome:'https://www.google.com/'
};
const permissionFeatures = [
  {id:'microphone', title:'Microphone', detail:'Voice commands', run:async()=>{const s=await navigator.mediaDevices?.getUserMedia({audio:true});s?.getTracks().forEach(t=>t.stop());return 'Microphone permission is available.';}},
  {id:'camera', title:'Camera', detail:'Camera-based features', run:async()=>{const s=await navigator.mediaDevices?.getUserMedia({video:true});s?.getTracks().forEach(t=>t.stop());return 'Camera permission is available.';}},
  {id:'location', title:'Location', detail:'Location-based commands', run:async()=>new Promise((resolve,reject)=>navigator.geolocation ? navigator.geolocation.getCurrentPosition(p=>resolve(`Location permission granted. Accuracy: about ${Math.round(p.coords.accuracy)} metres.`),e=>reject(new Error(e.message)),{enableHighAccuracy:false,timeout:10000}) : reject(new Error('Location API unavailable')))}
];
function renderPermissions(){
  $('permissionList').innerHTML='';
  for(const p of permissionFeatures){
    const div=document.createElement('div');div.className='perm';
    const info=document.createElement('span');info.textContent=`${p.title} — ${p.detail}`;
    const btn=document.createElement('button');btn.textContent='Request';
    btn.addEventListener('click',async()=>{try{answer(await p.run(),false)}catch(e){answer(`${p.title}: ${e.message}`,false)}});
    div.append(info,btn);$('permissionList').append(div);
  }
}
async function askAI(prompt){
  const key=localStorage.getItem('jarvis_key'); const model=localStorage.getItem('jarvis_model')||'gemini-2.5-flash';
  if(!key){answer('Gemini API key add karo AI Settings mein. Built-in commands abhi bhi kaam karte hain.',false);return}
  answer('Soch raha hoon…',false);
  try{
    const url=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
    const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:`You are JARVIS, a helpful Hindi/Hinglish phone assistant. Never claim an action was completed unless it really was. Do not ask for passwords or OTPs. User: ${prompt}`}]}]})});
    if(!r.ok)throw new Error(`API error ${r.status}`);
    const d=await r.json();answer(d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'No response');
  }catch(e){answer(`AI connection error: ${e.message}`,false)}
}
async function command(raw){
  const c=raw.trim();if(!c)return;$('heard').textContent=`You said: ${c}`;
  const low=c.toLowerCase();
  if(/time|samay|kitne baje/.test(low)){answer(`Abhi ${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})} baj rahe hain.`);return}
  const match=low.match(/(youtube|whatsapp|gmail|instagram|chrome)/);
  if(match && /(open|kholo|launch|start)/.test(low)){answer(`${match[1]} open kar raha hoon.`,false);location.href=apps[match[1]];return}
  if(/call|phone karo|dial/.test(low)){answer('Call feature ke liye next native module mein contact picker aur Android dialer intent add hoga. Call se pehle number confirm karna hoga.',false);return}
  if(/sms|message|bhej/.test(low)){answer('SMS/WhatsApp send abhi active nahi hai. Agle module mein message preview aur explicit confirmation hoga.',false);return}
  await askAI(c);
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
if(SR){rec=new SR();rec.lang='hi-IN';rec.interimResults=false;rec.onstart=()=>{$('listen').classList.add('active');$('listenHint').textContent='Listening…'};rec.onend=()=>{$('listen').classList.remove('active');$('listenHint').textContent='Tap to speak'};rec.onerror=e=>answer(`Voice error: ${e.error}. Text command try karo.`,false);rec.onresult=e=>command(e.results[0][0].transcript)}
else $('listenHint').textContent='Voice recognition unsupported here — type a command.';
$('listen').addEventListener('click',()=>{if(rec){try{rec.start()}catch{answer('Voice already active.',false)}}});
$('run').addEventListener('click',()=>command($('command').value));
$('command').addEventListener('keydown',e=>{if(e.key==='Enter')command($('command').value)});
document.querySelectorAll('[data-cmd]').forEach(b=>b.addEventListener('click',()=>command(b.dataset.cmd)));
$('save').addEventListener('click',()=>{localStorage.setItem('jarvis_key',$('apiKey').value.trim());localStorage.setItem('jarvis_model',$('model').value.trim()||'gemini-2.5-flash');answer('Settings saved on this device. API key ko GitHub par upload mat karna.',false)});
$('apiKey').value=localStorage.getItem('jarvis_key')||'';$('model').value=localStorage.getItem('jarvis_model')||'gemini-2.5-flash';
$('status').textContent=Capacitor.isNativePlatform()?'Android app ready':'Web preview ready';
renderPermissions();
