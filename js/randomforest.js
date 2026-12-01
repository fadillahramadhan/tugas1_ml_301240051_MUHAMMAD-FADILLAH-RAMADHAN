// Algoritma Random Forest (C4.5) + antarmuka
const $=id=>document.getElementById(id),f5=x=>x.toFixed(5).replace('.',',');
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const H=(y,t)=>{const n=y+t;return[y,t].reduce((s,c)=>c?s-c/n*Math.log2(c/n):s,0)};
const cnt=r=>({y:r.filter(d=>d.y=='Ya').length,t:r.filter(d=>d.y=='Tidak').length});
function shuf(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function build(rows,feats,m,r,id){
 const c=cnt(rows),n={id,n:rows.length,y:c.y,t:c.t,ent:H(c.y,c.t)},maj=c.y>=c.t?'Ya':'Tidak';
 if(!c.y||!c.t){n.leaf=maj;return n}if(!feats.length){n.leaf=maj;n.note='fitur habis, ambil mayoritas';return n}
 n.pick=shuf(feats,r).slice(0,Math.min(m,feats.length));n.stats=[];
 for(const f of n.pick){let g=n.ent,si=0;const vals=[];
  for(const v of V[f]){const s=rows.filter(d=>d.x[f]==v);if(!s.length)continue;const k=cnt(s),p=s.length/rows.length,e=H(k.y,k.t);g-=p*e;si-=p*Math.log2(p);vals.push({v,n:s.length,y:k.y,t:k.t,e,si:-p*Math.log2(p)})}
  n.stats.push({f,g,si,gr:si?g/si:0,vals})}
 const b=n.stats.reduce((a,s)=>s.gr>a.gr?s:a);n.split=b.f;
 if(b.gr<=0){n.leaf=maj;n.note='gain ratio 0, ambil mayoritas';return n}
 n.kids=b.vals.map((v,i)=>({v:v.v,node:build(rows.filter(d=>d.x[b.f]==v.v),feats.filter(x=>x!=b.f),m,r,id+'.'+(i+1))}));n.maj=maj;return n}
function pred(n,x){const p=[];while(!n.leaf){const k=n.kids.find(k=>k.v==x[n.split]);p.push(n.split+'='+x[n.split]);if(!k)return{l:n.maj,p};n=k.node}return{l:n.leaf,p}}
function nodeHTML(n,edge){
 let h='<li>'+(edge?'<span class="edge">'+edge+'</span> ':'');
 if(n.leaf)return h+'<span class="leaf '+(n.leaf=='Ya'?'':'no')+'">Node '+n.id+': '+n.leaf+'</span>'+(n.note?' <small>('+n.note+')</small>':'')+'</li>';
 h+='<div class="card"><h3>Node '+n.id+' (n='+n.n+', Ya='+n.y+', Tidak='+n.t+', Entropy='+f5(n.ent)+')</h3><p class="s">Kolom acak terpilih: '+n.pick.join(', ')+' &rarr; split: <b>'+n.split+'</b></p><div class="ov"><table><tr><th>Atribut</th><th>Nilai</th><th class="n">Jumlah</th><th class="n">Ya</th><th class="n">Tidak</th><th class="n">Entropy</th><th class="n">Gain</th><th class="n">Split Info</th><th class="n">Gain Ratio</th></tr>';
 for(const s of n.stats){h+='<tr class="b"><td>'+s.f+'</td><td></td><td></td><td></td><td></td><td></td><td class="n">'+f5(s.g)+'</td><td class="n">'+f5(s.si)+'</td><td class="n">'+f5(s.gr)+'</td></tr>';
  for(const v of s.vals)h+='<tr><td></td><td>'+v.v+'</td><td class="n">'+v.n+'</td><td class="n">'+v.y+'</td><td class="n">'+v.t+'</td><td class="n">'+f5(v.e)+'</td><td></td><td class="n">'+f5(v.si)+'</td><td></td></tr>'}
 h+='</table></div></div><ul class="t">'+n.kids.map(k=>nodeHTML(k.node,k.v)).join('')+'</ul></li>';return h}
let forest=[];
function run(){
 const r=rng(+seed.value),nt=Math.max(1,Math.min(10,+$('nt').value)),m=Math.max(1,Math.min(4,+$('m').value));forest=[];let h='';
 for(let i=0;i<nt;i++){const idx=Array.from({length:D.length},()=>Math.floor(r()*D.length)),rows=idx.map(j=>D[j]);
  const root=build(rows,F,m,r,'1');forest.push(root);
  h+='<h2>Pohon '+(i+1)+'</h2><div class="card"><h3>Bootstrap sampling (n=14, dengan pengembalian)</h3>'+idx.map(j=>'<span class="chip">'+(j+1)+'</span>').join('')+'</div><ul class="t" style="margin-left:0">'+nodeHTML(root)+'</ul>'}
 $('out').innerHTML=h;predict()}
function predict(){
 if(!forest.length)return;const x={};F.forEach(f=>x[f]=$('s_'+f).value);
 const res=forest.map(t=>pred(t,x)),y=res.filter(a=>a.l=='Ya').length,tdk=res.length-y;
 $('pred').innerHTML='<div class="ov"><table><tr><th>Pohon</th><th>Jalur</th><th>Hasil</th></tr>'+res.map((a,i)=>'<tr><td>'+(i+1)+'</td><td>'+(a.p.join(' &rarr; ')||'-')+'</td><td>'+a.l+'</td></tr>').join('')+'</table></div><p>Vote: Ya = '+y+', Tidak = '+tdk+'</p><p class="vote">'+T+': '+(y>=tdk?'Ya':'Tidak')+(y==tdk?' (seri, dipilih Ya)':'')+'</p>'}
$('form').innerHTML=F.map(f=>'<label>'+f+'<select id="s_'+f+'" onchange="predict()">'+V[f].map(v=>'<option>'+v+'</option>').join('')+'</select></label>').join('');
$('data').innerHTML='<table><tr><th>No</th>'+F.map(f=>'<th>'+f+'</th>').join('')+'<th>'+T+'</th></tr>'+D.map(d=>'<tr><td>'+d.no+'</td>'+F.map(f=>'<td>'+d.x[f]+'</td>').join('')+'<td>'+d.y+'</td></tr>').join('')+'</table>';
run();
