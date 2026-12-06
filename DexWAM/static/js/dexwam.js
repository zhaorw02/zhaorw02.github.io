const results = [
 {name:'π0.5',sr:[10,10,5,20,0],psr:[.150,.250,.075,.467,.250]},
 {name:'OpenWAM-α',sr:[15,15,5,40,40],psr:[.200,.325,.100,.600,.600]},
 {name:'DexWAM (w/o human pretraining)',sr:[50,15,5,10,0],psr:[.675,.350,.075,.367,.200]},
 {name:'DexWAM (50% human data)',sr:[100,75,30,40,35],psr:[1,.825,.600,.617,.550]},
 {name:'DexWAM (full human data)',sr:[100,90,45,70,65],psr:[1,.925,.700,.850,.875]}
];
function render(metric){
 const tbody=document.querySelector('#results-table tbody');tbody.replaceChildren();
 results.forEach((row,i)=>{const tr=document.createElement('tr');if(i===4)tr.className='ours';const th=document.createElement('th');th.scope='row';if(i===0){const label=document.createElement('span');label.className='math-model';label.setAttribute('aria-label','pi 0.5');label.append('π');const sub=document.createElement('sub');sub.textContent='0.5';label.append(sub);th.append(label)}else{th.textContent=row.name}tr.append(th);row[metric].forEach(value=>{const td=document.createElement('td');td.textContent=metric==='sr'?value:value.toFixed(3);tr.append(td)});tbody.append(tr)});
 document.querySelectorAll('[data-metric]').forEach(b=>{const on=b.dataset.metric===metric;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});
}
document.querySelectorAll('[data-metric]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.metric)));render('sr');

const copyBibtex=document.getElementById('copy-bibtex');
copyBibtex.addEventListener('click',async()=>{
 const code=document.getElementById('bibtex-code');
 const status=document.getElementById('citation-status');
 try{
  if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(code.textContent)}
  else{const field=document.createElement('textarea');field.value=code.textContent;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();let copied;try{copied=document.execCommand('copy')}finally{field.remove();copyBibtex.focus()}if(!copied)throw new Error('Clipboard unavailable')}
  status.textContent='Citation copied.';
 }catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);status.textContent='Select and copy the citation with Ctrl+C or Command+C.'}
});
