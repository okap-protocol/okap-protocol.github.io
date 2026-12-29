const mappedExperiments=[{"topic": "sin", "title": "Learned positions", "metric": "BLEU 25.8 \u2192 25.7", "href": "../foundations.html#token/compare"}, {"topic": "mha", "title": "8 vs. 32 heads", "metric": "BLEU 25.8 \u2192 25.4", "href": "../foundations.html#transformer/headcount"}]
'use strict'
const $=id=>document.getElementById(id)
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const methods={bm25:'BM25 keyword search',hybrid:'Hybrid search',registry:'Graph index + hybrid search'}
let g,r,docs,nodes,entries=[]
let search='',draft='',analysis=null,custom=false
const keyOf=pid=>pid.split(':')[0],num=pid=>pid.split(':')[1]
const obj=id=>g.nodes[id],rec=id=>g.records[id],work=id=>docs[keyOf(rec(id).page)]
const related=id=>g.edges.filter(e=>e.source===id||e.target===id)
const link=(id,label)=>`<a class="nodeLink" href="#graph/${id}">${esc(label||obj(id).title)} ↗</a>`
const pdf=(pid,label)=>`<a class="pdf" href="${docs[keyOf(pid)].url}#page=${num(pid)}" target="_blank" rel="noopener">${esc(label||'PDF p. '+num(pid)+'')} ↗</a>`
const intro=(tag,title,sub,action='')=>`<div class="intro"><div><div class="eyebrow">${tag}</div><h1>${title}</h1><div class="muted">${sub}</div></div>${action}</div>`
const btn=(text,href)=>`<a class="btn" href="${href}">${text}</a>`
function hints(id){
  const n=obj(id)
  return n.aliases.find(s=>s===s.toUpperCase()&&s.length<8)||n.aliases[0]
}
function catalog(id){
  const found=nodes.filter(n=>[n.id,n.group,n.title,...n.aliases,work(n.id).title,work(n.id).author].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  $('catalog').innerHTML=Array.from(new Set(found.map(n=>n.group))).map(group=>{
    const list=found.filter(n=>n.group===group)
    return `<h4>${group} <span>${list.length}</span></h4>`+list.map(n=>`<a class="${id===n.id?'selected':''}" href="#graph/${n.id}">${n.title}<small>${work(n.id).date.slice(0,4)}</small></a>`).join('')
  }).join('')||'<p>No match. Try the paper title.</p>'
  if(!search){
    const a=document.querySelector('#catalog .selected')
    if(a){
      let heading=a.previousElementSibling
      while(heading && heading.tagName!=='H4')heading=heading.previousElementSibling
      const start=innerWidth<781?a.offsetTop-39:(heading?.offsetTop||0)-10
      $('catalog').scrollTop=Math.max(start,a.offsetTop+a.offsetHeight-$('catalog').clientHeight)
    }
  }
}
function diagram(id){
  const edges=related(id),left=edges.filter(e=>e.source===id),right=edges.filter(e=>e.target===id)
  const trials=experimentEdges(id)
  right.push(...trials)
  const h=Math.max(242,Math.max(left.length,right.length)*86+20)
  function box(uid,x,y,focus){
    let title=obj(uid).title
    let caption=work(uid).author+' · '+work(uid).date.slice(0,4)
    return `<a href="#graph/${uid}" class="box ${focus?'focus':''}" transform="translate(${x} ${y})"><title>${title} · ${hints(uid)}</title><rect x="-95" y="-32" width="190" height="64" rx="9"/><text font-size="${title.length>20?12:title.length>13?13:15}" font-weight="650" y="-3">${title}</text><text class="author" y="18">${esc(caption)}</text></a>`
  }
  function side(edges,l){
    return edges.map((e,i)=>{
      const y=h/2+(i-(edges.length-1)/2)*86, cy=h/2
      const x=l?375:739, t=l?208:572, y1=l?cy:y, y2=l?y:cy
      const color=['removes','compares with'].includes(e.kind)?'warn':''
      return `<g class="arc ${color}"><path d="M${x} ${y1} C${x-58} ${y1} ${t+58} ${y2} ${t} ${y2}" marker-end="url(#arrow)"/><rect x="${x-132.5}" y="${(y1+y2)/2-11}" width="98" height="22" rx="6"/><text x="${x-83.5}" y="${(y1+y2)/2+4}">${e.kind}</text></g>${e.trial?experimentBox(e.trial,y):box(l?e.target:e.source,l?106:834,y)}`
    }).join('')
  }
  const list=edges.map(e=>`<div>${link(e.source)} <span class="tag">${e.kind} →</span> ${link(e.target)} ${pdf(e.evidence,'Source p.'+num(e.evidence))}</div>`).join('')
  return `${experimentLegend(trials)}<div class="map"><svg viewBox="0 0 940 ${h}" aria-label="Read from right to left. Select any node to follow a link."><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#579787"/></marker></defs>${side(left,true)}${side(right,false)}${box(id,470,h/2,true)}</svg>${edges.length?'':'<p>No recorded relationships yet</p>'}</div><details class="relations"><summary>Relationships and evidence (${edges.length})</summary>${list}</details>`
}
function graphPage(id){
  if(!Object.hasOwn(g.nodes,id))id='gqa'
  if(search&&!document.querySelector('#catalog a[href="#graph/'+id+'"]'))search=''
  const node=obj(id),record=rec(id),w=work(id),claim=g.claims[id]
  const uses=r.cases.filter(x=>x.targets.includes(id))
  const local=active().filter(x=>x.links.some(l=>l.target===id))
  $('main').innerHTML=intro('TRANSFORMER / 2014 — 2023','Knowledge genealogy',`Through ${g.cutoff} · ${Object.keys(g.works).length} papers · ${nodes.length} objects · ${g.edges.length} relationships`,btn('Trace a paper →','#review/paired'))+
    `<div class="layout"><aside class="panel side"><input type="search" id="find" placeholder="Name, acronym, or author" aria-label="Search the graph" value="${esc(search)}"><div id="catalog"></div></aside>
    <section class="panel detail"><div class="pad"><div class="split"><span class="tag">${node.group} / ${record.role}</span><span class="muted">${w.date}</span></div>
    <h2>${node.title} <small>${hints(id).toLowerCase()===node.title.toLowerCase()?"":hints(id)}</small></h2><p>${record.description}</p></div>
    <div class="legend">← Read in the direction of the arrows. Select a node to explore its sources.</div>${diagram(id)}
    <div class="pad evidence"><div class="split"><div><div class="eyebrow">SOURCE PAPER / ${w.version}</div><h3>${esc(w.title)}</h3>${esc(claim.contributor)} · ${record.role} · ${pdf(record.page)} <a class="muted" href="${w.url.replace("/pdf/","/abs/")}" target="_blank" rel="noopener">arXiv ↗</a></div>
    <div class="anchor">Find on page <code>${esc(record.anchor)}</code></div></div>
    <div class="sub">${claim.claimant} supplied this claim. The links reflect a curatorial interpretation. Check the papers at both ends of each link.</div>
    ${uses.length?'<h4>Passages from later papers</h4>'+uses.map(x=>`<a class="pill" href="#review/${x.id}">${docs[keyOf(x.page)].title} · ${x.title} →</a>`).join(''):''}
    ${local.length?'<h4>Demo additions</h4>'+local.map(x=>`<a class="pill" href="#local">${esc(x.title)} · ${esc(x.links.find(l=>l.target===id).kind)}</a>`).join(''):''}
    <div class="sub"><a href="#local/${id}">+ Record a contribution or add a relationship</a></div></div></section></div>`
  catalog(id)
  $('find').oninput=e=>{search=e.target.value;catalog(id)}
  if(innerWidth<781){
    document.querySelector('.relations').open=true
    const map=document.querySelector('.map')
    map.scrollLeft=(map.scrollWidth-map.clientWidth)/2
  }
}
function ranking(item){
 return `<div class="ranks">${Object.entries(methods).map(([method,name])=>`<div><b>${name}</b>${item.top[method].slice(0,3).map((p,i)=>`<div class="rank ${item.evidence?.includes(p)?'hit':''}">${i+1} ${pdf(p,docs[keyOf(p)].author+' '+docs[keyOf(p)].date.slice(0,4)+' · '+p.split(':')[0]+' p.'+num(p))} ${item.evidence?.includes(p)?'✓':''}</div>`).join('')||'<p>No candidates</p>'}</div>`).join('')}</div>`
}
function upstream(id){
 const edges=g.edges.filter(e=>e.source===id)
 if(!edges.length)return ''
 const branch=e=>`<div class="branch"><span class="tag">${e.kind} →</span> ${link(e.target)} <small>${esc(work(e.target).author)} · ${work(e.target).date.slice(0,4)}</small> ${pdf(e.evidence,'Source page')} ${pdf(rec(e.target).page,'Target page')}</div>`
 const history=edges.map(e=>{
    const next=g.edges.filter(n=>n.source===e.target&&n.target!==id)
    return branch(e)+(next.length?`<details class="next"><summary>Explore ${obj(e.target).title} (${next.length})</summary>${next.map(branch).join('')}</details>`:'')
 }).join('')
 return `<details class="trace"><summary>Show recorded relationships (${edges.length})</summary><div class="sub">These links start at ${obj(id).title}. Check separately whether the new work relies on any of these objects.</div>${history}</details>`
}
function cards(x){
 const hits=Object.entries(x.hits)
 const local=active().filter(e=>e.mode==='Contribution declaration'&&x.query.toLowerCase().includes(e.title.toLowerCase()))
 return `<h3>Matching objects <small>${hits.length}</small></h3>
 ${hits.map(([id,word])=>`<div class="candidate"><div class="split"><div>${link(id)} <code>${esc(word)}</code></div><span>${esc(work(id).author)} ${pdf(rec(id).page)}</span></div><p>${rec(id).description}</p>${upstream(id)}</div>`).join('')||'<div class="note">No registered name matched. You can leave the source unresolved and add details later.</div>'}
 ${local.length?'<h4>Demo entries with matching names · Unverified</h4>'+local.map(e=>`<a class="pill" href="#local">${esc(e.title)} ↗</a>`).join(''):''}
 <div class="sub">Matches use names and aliases. Check the paper to see what was used, compared, or replaced, and under which conditions.</div>
 ${x.note?`<div class="note"><b>Curatorial note</b><p>${x.note}</p>Reference objects · ${x.targets.map(id=>link(id)).join(' ')||'None'}</div>`:''}
 ${x.top ? "<h3>Top three candidate pages</h3>"+ranking(x) : ""}
 ${x.evidence?.length?'<div class="sub">✓ marks a match. Reference pages · '+x.evidence.map(p=>pdf(p,p)).join(' ')+'</div>':''}
 <div class="actions">${btn('Add a record','#local/'+(Object.keys(x.hits)[0]||'new')+'/'+(x.id||'paste'))}<a href="#bench">Compare all cases →</a></div>`
}
function matchNames(text){
  const names = new Map()
  for(const node of nodes){
    for(const name of [node.title,...node.aliases])names.set(name.toLowerCase(),node.id)
  }
  const patterns = Array.from(names.keys()).sort((a,b)=>b.length-a.length).map(name=>{
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
    return (/^[a-z0-9]/.test(name)?'(?<![a-z0-9])':'') + escaped + (/[a-z0-9]$/.test(name)?'(?![a-z0-9])':'')
  })
  const hits = {}
  for(const [word] of text.matchAll(new RegExp(patterns.join('|'),'ig'))){
    const key=names.get(word.toLowerCase())
    if(key && !hits[key])hits[key]=word
  }
  return {hits}
}

function review(id){
 let x=r.cases.find(t=>t.id===id)||r.cases[0]
 custom=id==='paste'
 const w=docs[keyOf(x.page)]
 $('main').innerHTML=intro('SOURCE TRACING / 2023 — 2024','Trace a new work','These six later papers are outside the search index. Select a passage or paste your own text.',btn('+ Paste text','#review/paste'))+
 `<div class="layout"><aside class="panel side cases">${Object.values(r.incoming).map(d=>`<h4>${d.title}</h4>${r.cases.filter(t=>keyOf(t.page)===d.id).map(t=>`<a class="${!custom&&x.id===t.id?'selected':''}" href="#review/${t.id}">${t.title}<small>p.${num(t.page)}</small></a>`).join('')}`).join('')}</aside><section class="panel pad review">
 ${custom?`<h2>Describe a contribution</h2><p>The browser checks names and aliases locally. Your text stays on this device. Full-text search results are available only for the precomputed examples.</p>
 <textarea id="paste" rows="5" maxlength="3000" placeholder="We combined GQA and sliding window attention for long sequences.">${esc(draft)}</textarea>
 <button id="run" class="btn">Find sources</button><div id="answer">${analysis?cards(analysis):''}</div>`:
 `<div class="eyebrow">${w.title} / ${w.date}</div><h2>${x.title}</h2><blockquote lang="en">${esc(x.query)}</blockquote>${pdf(x.page,'Open '+w.title+', p. '+num(x.page)+'')}${cards(x)}`}
 </section></div>`
 if(custom){
   $('paste').oninput=e=>{draft=e.target.value;analysis=null;$('answer').innerHTML=''}
   $('run').onclick=async()=>{
     const text=$('paste').value.trim(),out=$('answer'),button=$('run')
     if(!text){out.textContent='Enter a passage first.';return}
     button.disabled=true;out.textContent='Searching…'
     try{
       const answer=matchNames(text)
       if(text===draft.trim()){
         analysis={...answer,query:text};out.innerHTML=cards(analysis)
       }
     }catch{out.textContent='Matching failed. Refresh the page and try again.'}finally{button.disabled=false}
   }
 }else{
   const a=document.querySelector('.cases .selected')
   if(a)a.parentElement.scrollTop=a.previousElementSibling?.tagName==='H4'?a.previousElementSibling.offsetTop-10:a.offsetTop-78
 }
}
function bench(){
 $('main').innerHTML=intro('RETRIEVAL / TOP 3','Retrieval comparison',`${r.pages} pages in the index · ${r.scored} scored cases · 1 case outside the graph`,'<a href="./results.json" download="results.json">Download results ↓</a>')+
 `<div class="scores">${Object.entries(methods).map(([k,label])=>{
   const m=r.metrics[k]
   return `<section class="panel pad"><b>${label}</b><h1>${m.found} <small>/ ${r.total} page matches</small></h1><progress max="${r.total}" value="${m.found}"></progress><p>All pages found in ${m.complete} / ${r.scored} cases</p></section>`
 }).join('')}</div><div class="panel pad">
 <h3>Precomputed results for the first three pages</h3>
 <p>All three methods use the same passages and papers. Hybrid search combines BM25 and MiniLM rankings. The graph index retrieves registered pages in the order names and aliases appear, then fills the remaining slots with hybrid results. Relationships play no part in ranking.</p>
 <p>The curator selected the reference pages. A page counts separately in each case. Most passages name a method explicitly. These development examples have had no independent blind evaluation. The scores measure retrieval of specified pages and cannot establish attribution accuracy or time saved.</p>
 <div class="table"><table><thead><tr><th>Paper / passage</th><th>Keyword</th><th>Hybrid</th><th>Index</th></tr></thead><tbody>${r.cases.map(x=>`<tr><td><a href="#review/${x.id}">${docs[keyOf(x.page)].title} ${x.title} ↗</a></td>${Object.keys(methods).map(k=>{
 const n=x.evidence.length,got=x.top[k].slice(0,3).filter(p=>x.evidence.includes(p)).length
 return `<td class="${n&&got===n?'hit':''}">${n?got+' / '+n:'—'}</td>`
 }).join('')}</tr>`).join('')}</tbody></table></div><div class="sub">Demo entries are excluded. Graph and retrieval code fingerprint · ${r.snapshot.slice(0,16)}…</div></div>`
}
function active(){
 const old=new Set(entries.map(e=>e.replaces))
 return entries.filter(e=>!old.has(e.id)&&!e.withdrawn)
}
function save(e){
 entries.push({id:crypto.randomUUID(),time:new Date().toISOString(),demo:true,...e})
 if(location.hash==='#local')route()
 else location.hash='local'
}
function localPage(target,source){
 const x=r.cases.find(t=>t.id===source)
 const edit=active().find(e=>e.id===source)
 const matched=x?.hits||(source==='paste'?analysis?.hits:null)
 const defaults=matched?Object.keys(matched):(Object.hasOwn(g.nodes,target)?[target]:[])
 const values=edit||{claimant:'',contributor:'',title:x?docs[keyOf(x.page)].title+' · '+x.title:'',description:'',evidence:x?docs[keyOf(x.page)].url+'#page='+num(x.page):'',links:defaults.map(target=>({target,kind:'To check'}))}
 const opts=(all,val)=>all.map(s=>`<option ${s===val?'selected':''}>${s}</option>`).join('')
 const relation=(l={})=>`<div class="pair"><select aria-label="Relationship">${opts(['To check','uses','combines','improves','generalizes','implements','tests','compares with','removes','related to'],l.kind)}</select><select aria-label="Target object"><option value="">No link yet</option>${nodes.map(n=>`<option value="${n.id}" ${n.id===l.target?'selected':''}>${n.title} / ${n.id}</option>`).join('')}</select><button type="button" class="del" aria-label="Remove link">×</button></div>`
 $('main').innerHTML=intro('OKAP / DEMO','Registration demo','Demo only. Entries are not saved or published. Refreshing the page clears them.','<button class="secondary" id="export">Export demo ↓</button>')+
 `<div class="cols"><form novalidate autocomplete="off" id="form" class="panel pad"><h3>${edit?'Revise record':'New record'}</h3>
 ${x?`<blockquote>${esc(x.query)}</blockquote>`:source==='paste'&&draft?`<blockquote>${esc(draft)}</blockquote>`:''}
 <label>Record type<select name="mode">${opts(['Contribution declaration','Relationship entry'],values.mode)}</select></label>
 <label>Registrant<input name="claimant" required maxlength="120" value="${esc(values.claimant)}"></label>
 <label>Contributor (leave blank if unknown)<input name="contributor" maxlength="120" value="${esc(values.contributor)}"></label>
 <label>Work or object name<input name="title" required maxlength="160" value="${esc(values.title)}"></label>
 <label>Contribution or relationship<textarea rows="3" name="description" maxlength="2500" required>${esc(values.description)}</textarea></label>
 <label>Source and location (optional)<input name="evidence" maxlength="600" value="${esc(values.evidence)}"></label>
 <h4>Links to existing objects</h4><div class="sub">Check each link and remove irrelevant matches. A name match alone cannot establish use.</div><div id="pairs">${values.links.map(relation).join('')}</div>
 <button type="button" class="secondary" id="add">+ Add link</button> <button class="btn">Preview record</button> ${edit?'<a href="#local">Cancel</a>':''}
 </form><section class="panel pad"><h3>Demo records · ${active().length}</h3>
 ${active().slice().reverse().map(e=>`<div class="candidate"><span class="tag">${e.mode}${e.status==='Unresolved'?' · '+e.status:''}</span><h3>${esc(e.title)}</h3><div>Registrant ${esc(e.claimant)} / Contributor ${esc(e.contributor||'Unknown')}</div><p>${esc(e.description)}</p>
 <div class="sub">${esc(e.evidence||'Source pending')}</div>
 ${e.links.map(l=>`<div>${l.kind} → ${link(l.target)}</div>`).join('')}
 <div class="actions"><a href="#local/new/${e.id}">Revise</a><button class="secondary" data-remove="${e.id}">Withdraw</button></div></div>`).join('')||'<p>No records yet.</p>'}
 <p class="sub">A manual download includes all demo revisions on this page.</p></section></div>`
 attachIntake({edit,excerpt:x?.query||(source==='paste'?draft:''),evidence:values.evidence,defaults})
 $('add').onclick=()=>$('pairs').insertAdjacentHTML('beforeend',relation())
 $('pairs').onclick=e=>{if(e.target.matches('.del'))e.target.parentNode.remove()}
 $('form').onsubmit=e=>{
   e.preventDefault()
   const fields=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
   const links=[...document.querySelectorAll('.pair')].map(p=>({kind:p.children[0].value,target:p.children[1].value})).filter(l=>l.target)
   if(!fields.title||!fields.description||!fields.claimant)return alert('Enter the registrant, object, and description.')
   if(fields.mode==='Relationship entry'&&!links.length)return alert('Link at least one existing object.')
   save({...fields,links,status:links.length?'Pending review':'Unresolved',replaces:edit?.id})
 }
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>save({withdrawn:true,replaces:b.dataset.remove}))
 $('export').onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify({demo:true,snapshot:g.snapshot,entries},null,2)],{type:'application/json'}))
   a.download='okap-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
}
function route(){
 const [view='graph',id,sub]=(location.hash.slice(1)||'graph').split('/')
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash.slice(1).split('/')[0]===view))
 if(view==='bench')bench()
 else if(view==='review')review(id)
 else if(view==='local')localPage(id,sub)
 else graphPage(id)
 scrollTo(0,0)
}
Promise.all(['./graph.json','./results.json'].map(url=>fetch(url).then(res=>res.json()))).then(([graph,report])=>{
 g=graph;r=report;docs={...g.works,...r.incoming};nodes=Object.values(g.nodes)
 if(g.snapshot!==r.snapshot)throw new Error('snapshot mismatch')
 window.addEventListener('hashchange',route);route()
}).catch(e=>{$('main').textContent='Could not load the data. Refresh to try again.';console.error(e)})

// Keep the earlier editor for revisions and optional manual corrections.
function attachIntake({edit,excerpt,evidence,defaults}){
  const en=/^en(?:-|$)/i.test(document.documentElement.lang)
  const reader=en?'../../reader/':'../reader/'
  document.querySelectorAll('[data-remove]').forEach(b=>{
    const x=entries.find(r=>r.id===b.dataset.remove)?.signedRecord
    if(!x)return
    const btn=document.createElement('button')
    btn.className='secondary'
    btn.textContent=en?'Signed JSON ↓':'\u7b7e\u540d\u8bb0\u5f55 ↓'
    btn.onclick=()=>{
      const a=document.createElement('a')
      a.download=x.id+'.json'
      a.href=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}))
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
    b.before(btn)
    import(reader+'identity.mjs').then(async({verify,contactFor,removeContact})=>{
      const status=document.createElement('details'),title=document.createElement('summary')
      title.textContent=await verify(x)?(en?'Valid signature':'\u7b7e\u540d\u6709\u6548'):(en?'Invalid signature':'\u672a\u901a\u8fc7\u6838\u9a8c')
      status.className='seal'
      const fingerprint=document.createElement('code')
      fingerprint.textContent=x.attestation.fingerprint
      status.append(title,fingerprint)
      if(contactFor(x.id)){
        const forget=document.createElement('button')
        forget.textContent=en?'Clear contact':'\u6e05\u9664\u8054\u7cfb\u65b9\u5f0f'
        forget.onclick=()=>{removeContact(x.id);route()}
        status.append(document.createTextNode(contactFor(x.id)),forget)
      }
      b.closest('.candidate').append(status)
      b.addEventListener('click',()=>removeContact(x.id))
    })
  })
  if(edit)return
  const form=$('form'),box=document.createElement('div'),manual=document.createElement('details')
  manual.className='manual-record'
  const title=document.createElement('summary')
  title.textContent=/^en(?:-|$)/i.test(document.documentElement.lang)?'Enter manually':'\u624b\u52a8\u586b\u5199'
  manual.append(title)
  const column=document.createElement('div')
  column.className='panel pad'
  form.before(column)
  column.append(box,manual)
  manual.append(form)
  import(reader+'intake.mjs').then(({mount})=>{
    if(!box.isConnected)return
    mount(box,{showNotice:false,initial:excerpt,source:evidence,author:entries.filter(x=>x.claimant).at(-1)?.claimant||'',
      lookup:text=>Object.keys(matchNames(text).hits).map(id=>({id,title:g.nodes[id].title,url:'#graph/'+id})),
      commit:rows=>{
        const added=rows.map(x=>{
          const links=[...new Set([...defaults,...x.related])].map(target=>({target,kind:en?'To check':'\u5f85\u6838\u67e5'}))
          // Localized display fields and editable links are outside the signed snapshot.
          const {attestation,...fields}=x
          return {...fields,signedRecord:x,links,mode:x.type==='curation'?(en?'Relationship entry':'\u5173\u7cfb\u8865\u5145'):(en?'Contribution declaration':'\u8d21\u732e\u58f0\u660e'),
            claimant:x.author,description:x.body,evidence:x.source,status:en?'Pending review':'\u5f85\u590d\u6838'}
        })
        entries=entries.concat(added)
        if(location.hash==='#local')route()
        else location.hash='local'
        return true
      }
    })
  })
}

// Additional measurements from the teaching graph stay outside the retrieval snapshot.
function experimentEdges(id){
  return mappedExperiments.filter(b=>b.topic===id||id==='transformer').map(b=>({
    kind:document.documentElement.lang==='en'?'Tests':'\u68c0\u9a8c', trial:b
  }))
}
function experimentBox(b,y){
  return `<a href="${b.href}" class="box experiment-box" transform="translate(834 ${y})">
    <title>${esc(b.title)} · ${esc(b.metric)}</title>
    <rect x="-95" y="-32" width="190" height="64" rx="9" style="fill:#f7f2fc;stroke:#81519c"/>
    <text y="-3" font-size="14" font-weight="650">${esc(b.title)}</text>
    <text class="author" y="18">${esc(b.metric)}</text></a>`
}
function experimentLegend(trials){
  const en=document.documentElement.lang==='en'
  const index=`<a href="../foundations.html#results">${en?'Negative results and trade-offs':'\u8d1f\u7ed3\u679c\u4e0e\u6307\u6807\u6743\u8861'} ↗</a>`
  const links=trials.map(({trial:b})=>`<a href="${b.href}">${esc(b.title)} · ${esc(b.metric)} ↗</a>`)
  return `<div class="legend">${[index,...links].join('　')}</div>`
}
