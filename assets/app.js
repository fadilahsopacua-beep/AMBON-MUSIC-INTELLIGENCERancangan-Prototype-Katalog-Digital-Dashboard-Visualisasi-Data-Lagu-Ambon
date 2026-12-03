
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COL=['#0e7c86','#d9701a','#7b5ea7','#c0392b','#4a8f3f','#b8962e'];
function parseCSV(t){const d=t.split('\n')[0].includes('\t')?'\t':',',R=[];let r=[],f='',q=false;
for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
else if(c=='"')q=true;else if(c==d){r.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;r.push(f);R.push(r);r=[];f=''}else f+=c}
r.push(f);R.push(r);return R.filter(x=>x.some(v=>v.trim()))}
const AL={ts:['timestamp','waktu'],id:['id_lagu','id'],judul:['judul_lagu','judul'],pen:['pencipta','artis'],sum:['sumber_pengumpulan','sumber'],thn:['tahun_rilis','tahun'],link:['pengumpulan_data','link']};
const tc=s=>s.toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase());
function build(rows){const h=rows[0].map(x=>x.trim().toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')),ix={};
for(const k in AL)ix[k]=h.findIndex(x=>AL[k].includes(x));
const seen={},yr=new Date().getFullYear();
return rows.slice(1).map(r=>{const g=k=>ix[k]<0?'':(r[ix[k]]||'').trim().replace(/\s+/g,' ');
const m=g('id').match(/^amb[\s_-]*(\d+)$/i),pn=tc(g('pen')||'Tidak diketahui'),key=pn.toLowerCase().replace(/[^a-z0-9]/g,'');
seen[key]=seen[key]||pn;const s=g('sum'),t=parseInt(g('thn')),l=g('link'),lm=l.match(/(?:folders\/|\/d\/|[?&]id=)([\w-]+)/),d=g('ts').match(/(\d+)\/(\d+)\/(\d{4})/);
return{id:m?'AMB-'+m[1].padStart(4,'0'):g('id')||'?',ok:!!m,judul:g('judul')||'(tanpa judul)',pen:seen[key],
sum:!s?'Tidak diketahui':/^you\s?tube$/i.test(s)?'YouTube':tc(s),thn:t>=1900&&t<=yr+1?t:null,link:lm&&!l.includes('*')?l:'',
tgl:d?new Date(+d[3],+d[1]-1,+d[2]).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}):''}}).filter(x=>x.judul!=='(tanpa judul)'||x.id!=='?')}
let D=[];
const cnt=(a,k)=>{const o={};a.forEach(x=>{const v=x[k];if(v!=null)o[v]=(o[v]||0)+1});return Object.entries(o)};
function opts(el,all,a){el.innerHTML=`<option value="">${all}</option>`+[...new Set(a)].sort().map(v=>`<option>${esc(v)}</option>`).join('')}
function dash(){const ys=D.map(x=>x.thn).filter(Boolean),P=cnt(D,'pen'),S=cnt(D,'sum');
$('#kpi').innerHTML=[[D.length,'Lagu'],[P.length,'Pencipta'],[S.length,'Sumber'],[ys.length?Math.min(...ys)+'–'+Math.max(...ys):'-','Rentang tahun']].map(([a,b])=>`<div class="c"><b>${a}</b><span>${b}</span></div>`).join('');
const Y=cnt(D.filter(x=>x.thn),'thn').sort((a,b)=>a[0]-b[0]),mx=Math.max(1,...Y.map(y=>y[1]));
$('#yr').innerHTML=Y.map(([y,n])=>`<div><i style="height:${n/mx*90}px"></i>${n}<br>${y}</div>`).join('');
const top=P.sort((a,b)=>b[1]-a[1]).slice(0,8),m2=top.length?top[0][1]:1;
$('#pen').innerHTML=top.map(([n,v])=>`<div class="br"><span title="${esc(n)}">${esc(n)}</span><span><i style="width:${v/m2*100}%"></i></span><span>${v}</span></div>`).join('');
let a=0;const seg=S.map(([n,v],i)=>{const s=a;a+=v/D.length*100;return`${COL[i%6]} ${s}% ${a}%`});
$('#sum').innerHTML=`<s style="background:conic-gradient(${seg.join(',')||'#ccc 0 100%'})"></s><div class="lg">${S.map(([n,v],i)=>`<div><b style="background:${COL[i%6]}"></b>${esc(n)} (${v})</div>`).join('')}</div>`;
const dup=cnt(D,'id').filter(x=>x[1]>1).map(x=>x[0]),nl=D.filter(x=>!x.link).length,bi=D.filter(x=>!x.ok).length,w=[];
if(dup.length)w.push('ID ganda: '+dup.join(', '));if(nl)w.push(nl+' lagu belum punya link arsip valid');if(bi)w.push(bi+' ID tidak sesuai format AMB##');
$('#qa').textContent=w.length?'⚠️ Cek kualitas data: '+w.join(' · '):'';
const sel=[$('#fp').value,$('#fs').value];opts($('#fp'),'Semua pencipta',D.map(x=>x.pen));opts($('#fs'),'Semua sumber',D.map(x=>x.sum));
$('#fp').value=sel[0];$('#fs').value=sel[1];list()}
function list(){const q=$('#q').value.trim().toLowerCase(),p=$('#fp').value,s=$('#fs').value,o=$('#so').value;
let a=D.filter(x=>(!q||(x.judul+' '+x.pen).toLowerCase().includes(q))&&(!p||x.pen==p)&&(!s||x.sum==s));
a.sort((x,y)=>o=='thn'?(y.thn||0)-(x.thn||0):o=='judul'?x.judul.localeCompare(y.judul):x.id.localeCompare(y.id));
$('#cnt').textContent=a.length+' lagu ditampilkan';
$('#list').innerHTML=a.map(x=>`<div class="c"><small>${esc(x.id)}</small><b>${esc(x.judul)}</b><small>${esc(x.pen)}</small>
<span class="t">${esc(x.sum)}</span>${x.thn?`<span class="t">${x.thn}</span>`:''}${x.tgl?`<small>Dikumpulkan ${x.tgl}</small>`:''}
<div style="margin-top:8px">${x.link?`<a href="${esc(x.link)}" target="_blank" rel="noopener">📂 Buka arsip</a>`:'<span class="bad">Link arsip belum tersedia</span>'}</div></div>`).join('')||'<p class="m">Tidak ada lagu yang cocok.</p>'}
function load(t){try{const r=parseCSV(t);if(r.length<2)throw 0;D=build(r);if(!D.length)throw 0;dash();return true}catch(e){return false}}
function say(t){$('#msg').textContent=t}
function badge(t,ok){$('#src').textContent=t;$('#src').className='bd '+(ok?'ok':'wn')}
async function getText(url,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
try{const r=await fetch(url,{signal:c.signal,cache:'no-store'});if(!r.ok)throw 0;return await r.text()}finally{clearTimeout(t)}}
async function init(){
try{const t=await getText(CONFIG.liveUrl(),8000);if(load(t)){badge('Sumber data: Google Sheet (langsung)',true);return}}catch(e){}
try{const t=await getText(CONFIG.snapshot,8000);if(load(t)){badge('Sumber data: snapshot data/lagu.csv',false);return}}catch(e){}
badge('Data gagal dimuat. Gunakan panel Perbarui data.',false)}
['#q','#fp','#fs','#so'].forEach(s=>$(s).addEventListener('input',list));
$('#ap').onclick=()=>{if(load($('#ta').value)){badge('Sumber data: tempel manual (sesi ini)',false);say('✅ Data diperbarui ('+D.length+' lagu).')}else say('❌ Data tidak terbaca. Pastikan baris judul kolom ikut tersalin.')};
$('#fl').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{if(load(r.result)){badge('Sumber data: file unggahan (sesi ini)',false);say('✅ Data diperbarui ('+D.length+' lagu).')}else say('❌ File tidak terbaca.')};r.readAsText(f)};
$('#rs').onclick=()=>{say('Memuat ulang...');init().then(()=>say(''))};
init();
