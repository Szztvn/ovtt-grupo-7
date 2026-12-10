'use strict';
const $=id=>document.getElementById(id);
const pdfUrl=path=>path+'?v=20261210-1';
const format=n=>new Intl.NumberFormat('es-PE',{maximumFractionDigits:2}).format(n);
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function renderDocs(){
 const cat=$('category').value, q=normalize($('search').value);
 const docs=entregables.filter(x=>(cat==='Todos'||x.category===cat)&&normalize(x.title+' '+x.description+' '+(x.contribution||'')+' semana '+x.week).includes(q));
 $('count').textContent=docs.length+' de '+entregables.length+' documentos';
 $('cards').innerHTML=docs.map(x=>`<article class="doc"><div class="doc-top"><span class="doc-tag">Semana ${String(x.week).padStart(2,'0')}</span><span class="muted">${x.category}</span></div><h3>${x.title}</h3><p>${x.description}</p>${x.contribution?`<div class="aporte"><span class="rel">${x.relation}</span><strong>Aporte a PIRA-CONECTA</strong><p>${x.contribution}</p></div>`:""}<div class="doc-footer"><span>PDF · ${x.pages} páginas</span><a href="${pdfUrl(x.url)}" target="_blank" rel="noopener">Ver documento ↗</a></div></article>`).join('')||'<p>No se encontraron documentos.</p>';
}
$('category').addEventListener('change',renderDocs);$('search').addEventListener('input',renderDocs);renderDocs();
const metrics={end:['Patentes 2026',12800,''],start:['Patentes 2021',850,''],trl:['TRL promedio 2026',9,' / 9'],gap:['Brecha hacia TRL 9',9,''],cagr:['CAGR 2021–2026 (%)',100,'%'],share:['Cuota 2026 (%)',100,'%']};
for(const x of tendencias){const option=document.createElement('option');option.value=x.name;option.textContent=x.name;$('technology').append(option);}
function renderDashboard(){
 const metric=$('metric').value, tech=$('technology').value, [label,max,suffix]=metrics[metric];
 const rows=tendencias.filter(x=>tech==='all'||x.name===tech);
 $('chart-title').textContent=label;
 $('bars').innerHTML=rows.slice().sort((a,b)=>b[metric]-a[metric]).map(x=>`<div class="bar-row"><span>${x.name}</span><div class="bar-track"><div class="bar" style="width:${x[metric]/max*100}%"></div></div><span class="bar-value">${format(x[metric])}${suffix}</span></div>`).join('');
 $('data-table').innerHTML=rows.map(x=>`<tr><td>${x.name}</td><td>${format(x.start)}</td><td>${format(x.end)}</td><td>${format(x.cagr)}%</td><td>${format(x.trl)}</td><td>${format(x.gap)}</td></tr>`).join('');
 const best=rows.reduce((a,b)=>b[metric]>a[metric]?b:a);
 $('insight').textContent=tech==='all'?best.name+' registra el mayor valor del indicador seleccionado: '+format(best[metric])+suffix+'.':best.name+' — Limitación reportada: '+best.limit;
}
$('metric').addEventListener('change',renderDashboard);$('technology').addEventListener('change',renderDashboard);renderDashboard();
const capstone=[
 {n:13,t:'Avance 1 · Problema y oportunidad',d:'Problema, objetivos, vigilancia tecnológica y oportunidad de innovación.',f:'documentos/semana-13.pdf',pages:5},
 {n:14,t:'Avance 2 · Solución y viabilidad',d:'Arquitectura, dimensionamiento, evaluación económica y sostenibilidad.',f:'documentos/semana-14.pdf',pages:21},
 {n:15,t:'Informe técnico final',d:'Integración del proyecto PIRA-CONECTA, escenarios al 2030, viabilidad y recomendaciones del piloto.',f:'documentos/informe-final.pdf',pages:24},
 {n:16,t:'Sustentación final',d:'Presentación de la propuesta, resultados de prefactibilidad y conclusiones.',f:'documentos/semana-16.pdf',pages:15}
];
$('capstone').innerHTML=capstone.map(x=>`<article class="doc"><div class="doc-top"><span class="doc-tag">Semana ${x.n}</span><span class="ok">Disponible</span></div><h3>${x.t}</h3><p>${x.d}</p><div class="doc-footer"><span>PDF · ${x.pages} páginas</span><a href="${pdfUrl(x.f)}" target="_blank" rel="noopener">Ver documento ↗</a></div></article>`).join('');
$('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));});$('nav').addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');});
