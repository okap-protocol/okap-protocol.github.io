'use strict'
const byId=id=>document.getElementById(id)
const net=byId('network'),focusPanel=byId('focus'),selector=byId('choose')
const small=matchMedia('(max-width: 960px)')
let data,selected,routeIndex=-1
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const label=n=>n.granularity==='overview'?"Overview · partial":(n.year||"Hardware example")
function source(id,short=false){
  const s=data.sources[id]
  const warning=id==='gage'?" · Archive may be unavailable. See the ACL paper below." : ''
  return `<a href="${safe(s.url)}" target="_blank" rel="noopener">${short?"Evidence ↗":safe(s.title)+'<small>'+safe(s.locator)+warning+'</small>'}</a>`
}
function item(id){
  const n=data.nodes[id],broad=n.granularity==='overview'
  return `<a href="#${id}" data-key="${id}" class="vertex ${broad?'coarse':''} ${id===selected?'selected':''} ${['firefox','transformer','training'].includes(id)?'hub':''}" ${id===selected?'aria-current="true"':''}
  style="--x:${n.column};--y:${n.row}"><b>${safe(n.title)}</b><span>${label(n)}</span></a>`
}
const workbench=byId('workbench')
const roleTitle={Refutes:"Refutation",Proposes:"Proposal",Measures:"Measurement",Uses:"Application",Implements:"Implementation",Extends:"Adaptation"}
const relationTitle={Refutes:"Refutes",Combines:"Combines with",Replaces:"Replaces",'Applied To':"Applied to",Uses:"Uses",Extends:"Extends",Implements:"Implements",Tests:"Tests",Supports:"Supports",Contradicts:"Contradicts",Reproduces:"Reproduces",Refines:"Refines",'Overlaps With':"Overlaps with",'Derived From':"Derived from"}
const latest=k=>data.claims[k].versions.at(-1)
const entries=key=>Object.values(data.contributions).filter(c=>c.object===key)
const roots=()=>Object.keys(data.views).filter(k=>!data.views[k].parent)
const rootOf=id=>data.views[id]?.parent||id
function pathFor(id,root){
  if(Object.hasOwn(data.nodes,id))return '#'+id
  const obj=data.contributions[id]?.object||id
  const page=[root,...roots()].find(k=>data.views[k].objects.includes(obj))
  return '#'+page+'/'+(data.contributions[id]?id:entries(obj)[0].id)
}
function resultNode(key){
  const b=data.resultBranches[key],root=rootOf(b.anchor)
  return `<a class="result-node" data-result="${key}" href="${pathFor(key,root)}" style="--x:${b.column};--y:${b.row}">
    <b>${safe(b.title)}</b><span>${safe(b.metric)}</span></a>`
}
function testLinks(key,root){
  const result=data.resultBranches[key]
  const links=data.relationships.filter(r=>r.type==='Tests'&&data.resultBranches[r.source]&&
    (result?r.source===key:r.target===key))
  if(!links.length)return ''
  const targets=links.map(r=>{
    const id=result?r.target:r.source
    return `<a href="${pathFor(id,root)}">${safe(data.contributions[id].title)} ↗</a>`
  })
  const topic=result?.topic
  return `<div class="test-links">${result?"Methods tested":"Experiment"} · ${targets.join(' · ')}
    ${topic?` · <a href="demo/#graph/${topic}">${"Topic graph"} ↗</a>`:''}</div>`
}
function tree(root,active,version){
  const groups=data.views[root].objects
  return groups.map(key=>`<section class="branch"><h3>${safe(data.objects[key].title)}</h3>${entries(key).map(c=>{
    const who=(c.id===active?version:latest(c.id)).contributor||"Individual unspecified"
    const outcome=c.experiment?.outcome
    const finding=outcome==='no-gain'?"No BLEU gain":"Trade-off"
    return `<a href="#${root}/${c.id}" data-work="${c.id}" ${outcome?'data-outcome="'+outcome+'"':''} ${active===c.id?'aria-current="true"':''}>
      <span class="role ${c.role}">${roleTitle[c.role]}</span>
      <span><b>${safe(c.title)}</b><small>${safe(who)}${outcome?' · '+finding:''}</small></span><i>›</i></a>`
  }).join('')}</section>`).join('')
}
function neighbors(root,key){
  const connections=data.relationships.filter(r=>r.target===key||r.source===key)
  const node=id=>{
    const title=(data.contributions[id]||data.nodes[id]||data.objects[id]).title
    return id===key?`<b>${safe(title)}</b>`:`<a href="${pathFor(id,root)}">${safe(title)} ↗</a>`
  }
  return connections.map(r=>`<div class="triplet ${r.status}">
    ${node(r.source)}<span>${relationTitle[r.type]}<i></i>${r.status==='unresolved'?"Unresolved":''}</span>${node(r.target)}
    </div>`).join('')
}
function cite(id){
  const s=data.sources[id]
  return `<a class="citation" href="${safe(s.url)}" target="_blank" rel="noopener"><b>${safe(s.locator)} ↗</b><small>${safe(s.title)}</small></a>`
}
function experiment(e){
  const row=(xs,tag)=>'<tr>'+xs.map(x=>'<'+tag+'>'+safe(x)+'</'+tag+'>').join('')+'</tr>'
  return `<div class="experiment"><small>${safe(e.conditions)}</small>
    <table><thead>${row(e.columns,'th')}</thead><tbody>${e.rows.map(xs=>row(xs,'td')).join('')}</tbody></table>
    <b>${safe(e.result)}</b></div>`
}
function resultIndex(){
  const cards=Object.entries(data.resultBranches).map(([key,b])=>{
    const c=data.contributions[key],root=rootOf(b.anchor)
    return `<article><a class="outcome" href="${pathFor(key,root)}"><small>${safe(latest(key).contributor)} · ${safe(c.experiment.conditions)}</small>
      <h3>${safe(c.title)} ↗</h3>${safe(c.experiment.result)}</a>${testLinks(key,root)}</article>`
  }).join('')
  return `<h2>${"Negative results and trade-offs"}</h2>
    <p>${"Tests links an experiment to the method examined. The results apply to the conditions shown. No statistical significance is inferred."}</p>
    <div class="resultset">${cards}</div>`
}
function bar(root){
  return `<div class="switcher"><a href="#map">← ${"Overview"}</a>
    ${[...roots(),'results'].map(k=>{
      const title=k==='results'?"Negative results":safe((data.nodes[k]||data.objects[k]).title)
      return `<a href="#${k}" ${k===root?'aria-current="true"':''}>${title}</a>`
    }).join('')}<a href="#register" ${root==='register'?'aria-current="true"':''}>+ ${"Registration demo"}</a></div>`
}
const readerURL=new URL(document.documentElement.lang==='en'?'../reader/':'./reader/',location.href)
const demoEntries=new Map()
async function localPanel(key,v){
  const el=byId('local'),standalone=key==='register'
  const linked=standalone?null:{object:data.contributions[key].object,contribution:key,claim:data.claims[key].id,revision:v.version}
  const slot=key+':'+v.version
  let local=demoEntries.get(slot)||[]
  const {mount,kinds}=await import(new URL('intake.mjs',readerURL))
  const {verify,removeContact,contactFor}=await import(new URL('identity.mjs',readerURL))
  if(!el.isConnected)return
  el.innerHTML=`<details ${standalone?'open':''}><summary>${standalone?"Registration demo":"Add a contribution or source (demo)"}</summary>
    <div class="context"></div><div class="workspace"></div></details><div class="history"></div>`
  const history=el.querySelector('.history'),space=el.querySelector('.workspace')
  function write(next){
    demoEntries.set(slot,next)
    local=next
    renderLocal()
    return true
  }
  const lookup=text=>[...Object.values(data.nodes),...Object.values(data.objects)]
    .filter(n=>text.toLowerCase().includes(n.title.toLowerCase())).map(n=>({...n,url:pathFor(n.id,'token')}))
  function compose(parent){
    const target=parent?{object:parent.object,contribution:parent.id,claim:parent.claim?.id,revision:parent.version}:linked
    const context=el.querySelector('.context')
    context.innerHTML=parent?`<p>↳ ${safe(parent.title||parent.body)} <button>${"Unlink"}</button></p>`:''
    if(parent)context.querySelector('button').onclick=()=>compose()
    mount(space,{target,lookup,author:local[0]?.author||'',commit:rows=>{
      if(!write([...rows,...local]))return false
      if(parent)queueMicrotask(()=>compose())
      return true
    }})
  }
  function renderLocal(){
    history.innerHTML=local.map((x,i)=>`<section class="saved-entry"><strong>${safe(kinds[x.kind]||x.kind)} · ${safe(x.author)}</strong><small> · ${"Demo"}</small>
    ${standalone&&x.target?`<div><small>↳ ${safe(local.find(r=>r.id===x.target.contribution)?.body||x.target.contribution)}</small></div>`:''}
    ${x.contributor?`<div>${"Contributor"} · ${safe(x.contributor)}</div>`:''}
    <h4>${safe(x.title||'')}</h4><p>${safe(x.body)}</p><small>${safe(x.source)}</small>
    ${x.attestation?`<details class="seal"><summary>${"Demo signature"} · <span data-verify="${i}">${"Checking"}</span></summary>
    <small>${"Registrant key fingerprint"}</small><code>${safe(x.attestation.fingerprint)}</code>
    <small>${"Record digest"}</small><code>${safe(x.attestation.digest)}</code>
    <small>${"Signature checks do not certify a name or contribution."}</small></details>`:''}
    ${contactFor(x.id)?`<details><summary>${"Contact · This page only"}</summary>${safe(contactFor(x.id))} <button data-forget="${i}">${"Clear contact"}</button></details>`:''}
    ${x.quote?`<details><summary>${"Source text"}</summary>${safe(x.quote)}</details>`:''}
    <div>${standalone&&x.claim?`<button data-reply="${i}">${"Add follow-up"}</button>`:''}
    <button data-json="${i}">JSON ↓</button><button data-delete="${i}">${"Remove example"}</button></div></section>`).join('')
    history.querySelectorAll('[data-json]').forEach(b=>b.onclick=()=>save(local[b.dataset.json],local[b.dataset.json].id))
    history.querySelectorAll('[data-verify]').forEach(async b=>{
      b.textContent=await verify(local[b.dataset.verify])?"Valid signature":"Invalid signature"
    })
    history.querySelectorAll('[data-forget]').forEach(b=>b.onclick=()=>{removeContact(local[b.dataset.forget].id);renderLocal()})
    history.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{
      const id=local[b.dataset.delete].id
      if(write(local.filter(x=>x.id!==id)))removeContact(id)
    })
    history.querySelectorAll('[data-reply]').forEach(b=>b.onclick=()=>{
      compose(local[b.dataset.reply]);el.querySelector('details').open=true;space.querySelector('textarea').focus()
    })
  }
  renderLocal()
  compose()
}
function ledger(root,key,version){
  const c=data.contributions[key],claim=data.claims[key],v=claim.versions[version-1]||latest(key)
  const author=v.basis==='authorStatement'
  const previous=v.version===1&&claim.versions.length>1
  const rows=claim.versions.map(entry=>{
    return `<a class="revision" href="#${root}/${key}/${entry.version}" ${v===entry?'aria-current="true"':''}>
    <small>${entry.sourceVersion} · ${entry.sourceDate}</small>
    <strong>${safe(entry.contributor||"Individual unspecified")}</strong></a>`
  }).join('')
  const work=previous&&!['shared','sinusoid'].includes(key)?'':c.work
  return `<div class="entry" tabindex="-1">
    <div class="meta"><span>${"Attribution claim"}</span><code>${claim.id} · r${v.version}</code></div>
    <h3>${safe(c.title)}</h3>
    ${claim.versions.length>1?`<div class="versions">${rows}</div>`:`<strong class="person">${safe(v.contributor)}</strong>`}
    ${work?`<p class="work">${safe(work)}</p>`:''}
    ${v===latest(key)?testLinks(key,root):''}
    ${c.experiment?experiment(c.experiment):''}
    ${c.statementStatus==='refuted'?`<div class="statusline">${"No proof supplied · Refuted"} <a href="#fermat/refutation">${"Euler’s entry"} →</a></div>`:''}
    <div class="finding"><b>${author?"Authors’ statement":v.basis==='unresolved'?"Attribution unresolved":"Scope"}</b>　${safe(v.scope)}</div>
    <div class="meta"><span>${"Evidence and sources"}</span><span>${"Historical entry"}</span></div>
    ${v.evidence.map(cite).join('')}
    <div class="recordfooter"><small>${"Filed by"} · ${claim.claimant} (AI)</small>
    <a href="#${root}/${key}/${v.version}" class="permalink">${"Permalink"} ↗</a>
    <button type="button" id="exportRecord">JSON ↓</button></div>
    </div>`
}
function inspect(id,work,version){
  if(id==='register'){
    workbench.innerHTML=bar(id)+`<div class="register"><h2>${"Registration demo"}</h2><div id="local"></div></div>`
    localPanel(id,{version:1})
    return
  }
  if(id==='results'){workbench.innerHTML=bar(id)+resultIndex();return}
  const view=Object.hasOwn(data.views,id)&&data.views[id]
  if(!view){workbench.innerHTML='';return}
  const root=rootOf(id),n=data.nodes[root]||data.objects[root],objects=data.views[root].objects
  const c=Object.hasOwn(data.contributions,work)&&objects.includes(data.contributions[work].object)?work:view.active
  const claim=data.claims[c],v=claim.versions[Number(version)-1]||latest(c)
  const related=v===latest(c)?neighbors(root,c):''
  workbench.innerHTML=bar(root)+`
    <div class="worktitle"><h2>${safe(n.title)}</h2>
    <span>${"Knowledge object"} · ${root}</span></div>
    <div class="desk"><div class="lineage">
    <div class="trunk">${"Contribution records"}<small>${"Attribution is specific to each record"}</small></div>
    ${tree(root,c,v)}
    ${related?`<div class="tracehead">${"Relationships"}</div>${related}`:''}</div>
    <div class="evidencePanel">${ledger(root,c,v.version)}<div id="local"></div></div></div>
    <div class="tools"><a href="#map/${data.resultBranches[c]?.anchor||selected}">← ${"Computer science map"}</a>
    <a href="./foundations.json" download>${"Download graph"} ↓</a></div>`
  localPanel(c,v)
  workbench.querySelectorAll('[data-work]').forEach(a=>a.onclick=()=>{
    if(a.hash===location.hash)document.querySelector('.entry').scrollIntoView({block:'start'})
  })
  byId('exportRecord').onclick=()=>{
    const rec={...data.contributions[c]}
    if(v!==latest(c)&&!['shared','sinusoid'].includes(c))delete rec.work
    const relations=v===latest(c)?data.relationships.filter(r=>r.source===c||r.target===c):[]
    const snapshot={namespace:data.namespace,curation:data.curation,object:data.objects[rec.object],contribution:rec,relationships:relations,
      claim:{...claim,versions:claim.versions.slice(0,v.version)},
      sources:Object.fromEntries([...claim.versions.slice(0,v.version),...relations].flatMap(r=>r.evidence).map(id=>[id,data.sources[id]]))}
    save(snapshot,claim.id+'-r'+v.version)
  }
}
function save(data,name){
  const a=document.createElement('a')
  a.download=name+'.json'
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

function details(){
  const n=data.nodes[selected]
  const outgoing=data.edges.filter(e=>e.source===selected)
  const incoming=data.edges.filter(e=>e.target===selected)
  const oneEdge=e=>{
    const next=e.target===selected?e.source:e.target
    return `<li><a href="#${next}">${e.target===selected?'← ':''}${safe(data.nodes[next].title)}${e.source===selected?' →':''}</a><div>${safe(e.label)} · ${e.reference?source(e.reference,true):"Context"}</div></li>`
  }
  const more=n.topic?`<a class="topic" href="demo/#graph/${n.topic}">${n.id==='token'?"Explore position encoding":"Open Transformer graph"} →</a>`:''
  focusPanel.innerHTML=`<section class="info">
  <div class="feature"><div class="kicker">${safe(n.attribution)}${n.year?' · '+n.year:''}</div>
  <h2>${safe(n.title)}</h2><p>${safe(n.description)}</p>
  <div class="limit"><b>${n.granularity==='overview'?"Still to be traced within this broad topic":"Scope of this record"}</b><p>${safe(n.scope)}</p></div>
  ${more}</div>
  <div class="connections">${incoming.length?'<h3>'+"Upstream"+'</h3><ul>'+incoming.map(oneEdge).join('')+'</ul>':''}
  ${outgoing.length?'<h3>'+"Downstream"+'</h3><ul>'+outgoing.map(oneEdge).join('')+'</ul>':''}</div>
  <div class="sources"><h3>${"Check the sources"}</h3>${n.references.map(id=>source(id)).join('')}</div>
  </section><div class="below"><a href="#map">↑ ${"Back to the map"}</a><a href="demo/#graph/transformer">${"Transformer graph · 61 objects"} →</a></div>`
}
function paint(){
  if(small.matches||!net.querySelector('svg'))return
  const rect=net.getBoundingClientRect()
  const box=id=>net.querySelector('[data-key="'+id+'"]').getBoundingClientRect()
  const styles=['normal','context','near']
  let svg='<defs>'+styles.map(k=>`<marker id="arrow-${k}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path class="${k}" d="M0 0L6 3L0 6Z"/></marker>`).join('')+'</defs>'
  for(const e of data.edges){
    const a=box(e.source),b=box(e.target),v=a.left===b.left
    const x1=(v?a.left+a.width/2:a.right)-rect.left,y1=(v?a.bottom:a.top+a.height/2)-rect.top
    const x2=(v?b.left+b.width/2:b.left-3)-rect.left,y2=(v?b.top-3:b.top+b.height/2)-rect.top
    const c=(x1+x2)/2
    const dash=e.basis==='context',near=e.source===selected||e.target===selected
    const color=near?'near':dash?'context':'normal'
    svg+=`<path class="wire ${color}" ${dash?'stroke-dasharray="4 4"':''} d="M${x1} ${y1} C${c} ${y1} ${c} ${y2} ${x2} ${y2}" marker-end="url(#arrow-${color})"><title>${safe(e.label)}</title></path>`
  }
  for(const [key,branch] of Object.entries(data.resultBranches)){
    const a=box(branch.anchor),b=net.querySelector('[data-result="'+key+'"]').getBoundingClientRect()
    const above=b.top<a.top
    const x=a.left+a.width/2-rect.left,y=(above?a.top:a.bottom)-rect.top
    const tx=b.left+b.width/2-rect.left,ty=(above?b.bottom:b.top)-rect.top
    const mid=(y+ty)/2
    svg+=`<path class="result-wire" data-test="${key}" d="M${x} ${y} V${mid} H${tx} V${ty}"/><circle cx="${tx}" cy="${ty}" r="3" fill="#81519c"/>`
  }
  net.querySelector('svg').innerHTML=svg
}
function render(scroll=false,resize=false){
  const [id,work,version]=location.hash.slice(1).split('/')
  selected=id==='map'&&Object.hasOwn(data.nodes,work)?work:Object.hasOwn(data.nodes,id)?id:'firefox'
  if(!resize)inspect(id,work,version)
  document.querySelector('.atlastail').hidden=id==='register'
  const separate=['fermat','results','register'].includes(id)
  byId('overview').hidden=focusPanel.hidden=separate
  if(separate){
    if(scroll){
      if(id==='fermat'&&work&&small.matches)document.querySelector('.entry').scrollIntoView({block:'start'})
      else window.scrollTo(0,0)
    }
    return
  }
  if(small.matches){
    if(!data.routes[routeIndex]?.ids.includes(selected))routeIndex=data.routes.findIndex(r=>r.ids.includes(selected))
    selector.value=String(routeIndex)
    const ids=data.routes[routeIndex].ids
    net.innerHTML=ids.map((id,i)=>{
      const results=Object.keys(data.resultBranches).filter(k=>data.resultBranches[k].anchor===id)
      const group=item(id)+results.map(resultNode).join('')
      if(!i)return group
      const edge=data.edges.find(e=>e.source===ids[i-1]&&e.target===id)
      return `<div class="via">↓ ${edge.basis==='context'?"Context · ":''}${safe(edge.label)}</div>`+group
    }).join('')
  }else{
    net.innerHTML='<svg aria-hidden="true"></svg>'+Object.keys(data.nodes).map(item).join('')+Object.keys(data.resultBranches).map(resultNode).join('')
    paint()
  }
  details()
  if(scroll){
    if(Object.hasOwn(data.views,id)){
      if(work&&small.matches)document.querySelector('.entry').scrollIntoView({block:'start'})
      else window.scrollTo(0,0)
    }else if(id==='map'||!id)window.scrollTo(0,0)
    else {
      const bounds=focusPanel.getBoundingClientRect()
      if(bounds.top<0||bounds.bottom>innerHeight)focusPanel.scrollIntoView({block:small.matches?'start':'nearest'})
    }
  }
}
fetch('./foundations.json').then(r=>r.json()).then(graph=>{
  data=graph
  selector.innerHTML=data.routes.map((route,i)=>`<option value="${i}">${safe(route.name)}</option>`).join('')
  selector.onchange=()=>{
    routeIndex=Number(selector.value)
    const id='map/'+data.routes[routeIndex].ids[0]
    history.replaceState(null,'','#'+id)
    document.querySelector('.language').hash=location.hash
    render()
    byId('choose').scrollIntoView({block:'nearest'})
  }
  net.onclick=e=>{
    if(e.target.closest('[data-key],[data-result]')?.getAttribute('href')===location.hash){
      (workbench.childElementCount?workbench:focusPanel).scrollIntoView({block:'start'})
    }
  }
  window.addEventListener('hashchange',()=>render(true))
  small.addEventListener('change',()=>render(false,true))
  new ResizeObserver(paint).observe(net)
  render(!!location.hash)
}).catch(e=>{net.textContent="Unable to load the graph. Please refresh.";console.error(e)})
