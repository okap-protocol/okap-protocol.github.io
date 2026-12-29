const mappedExperiments=[{"topic": "sin", "title": "\u53ef\u5b66\u4e60\u4f4d\u7f6e\u5d4c\u5165", "metric": "BLEU 25.8 \u2192 25.7", "href": "../foundations.html#token/compare"}, {"topic": "mha", "title": "8 \u5934\u4e0e 32 \u5934", "metric": "BLEU 25.8 \u2192 25.4", "href": "../foundations.html#transformer/headcount"}]
'use strict'
const $=id=>document.getElementById(id)
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const methods={bm25:'关键词 · BM25',hybrid:'全文混合检索',registry:'复用谱系索引'}
let g,r,docs,nodes,entries=[]
let search='',draft='',analysis=null,custom=false
const keyOf=pid=>pid.split(':')[0],num=pid=>pid.split(':')[1]
const obj=id=>g.nodes[id],rec=id=>g.records[id],work=id=>docs[keyOf(rec(id).page)]
const related=id=>g.edges.filter(e=>e.source===id||e.target===id)
const link=(id,label)=>`<a class="nodeLink" href="#graph/${id}">${esc(label||obj(id).title)} ↗</a>`
const pdf=(pid,label)=>`<a class="pdf" href="${docs[keyOf(pid)].url}#page=${num(pid)}" target="_blank" rel="noopener">${esc(label||'PDF 第 '+num(pid)+' 页')} ↗</a>`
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
  }).join('')||'<p>未找到匹配记录。</p>'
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
    return `<a href="#graph/${uid}" class="box ${focus?'focus':''}" transform="translate(${x} ${y})"><title>${title} · ${hints(uid)}</title><rect x="-95" y="-32" width="190" height="64" rx="9"/><text font-size="${title.length>13?13:15}" font-weight="650" y="-3">${title}</text><text class="author" y="18">${esc(caption)}</text></a>`
  }
  function side(edges,l){
    return edges.map((e,i)=>{
      const y=h/2+(i-(edges.length-1)/2)*86, cy=h/2
      const x=l?375:739, t=l?208:572, y1=l?cy:y, y2=l?y:cy
      const color=['移除','比较'].includes(e.kind)?'warn':''
      return `<g class="arc ${color}"><path d="M${x} ${y1} C${x-58} ${y1} ${t+58} ${y2} ${t} ${y2}" marker-end="url(#arrow)"/><rect x="${x-107.5}" y="${(y1+y2)/2-11}" width="48" height="22" rx="6"/><text x="${x-83.5}" y="${(y1+y2)/2+4}">${e.kind}</text></g>${e.trial?experimentBox(e.trial,y):box(l?e.target:e.source,l?106:834,y)}`
    }).join('')
  }
  const list=edges.map(e=>`<div>${link(e.source)} <span class="tag">${e.kind} →</span> ${link(e.target)} ${pdf(e.evidence,'起点页 p.'+num(e.evidence))}</div>`).join('')
  return `${experimentLegend(trials)}<div class="map"><svg viewBox="0 0 940 ${h}" aria-label="关系从右向左，选择节点继续追溯"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#579787"/></marker></defs>${side(left,true)}${side(right,false)}${box(id,470,h/2,true)}</svg>${edges.length?'':'<p>暂无已编录关系</p>'}</div><details class="relations"><summary>关系及依据（${edges.length}）</summary>${list}</details>`
}
function graphPage(id){
  if(!Object.hasOwn(g.nodes,id))id='gqa'
  if(search&&!document.querySelector('#catalog a[href="#graph/'+id+'"]'))search=''
  const node=obj(id),record=rec(id),w=work(id),claim=g.claims[id]
  const uses=r.cases.filter(x=>x.targets.includes(id))
  const local=active().filter(x=>x.links.some(l=>l.target===id))
  $('main').innerHTML=intro('TRANSFORMER　/　2014 — 2023','知识谱系',`截至 ${g.cutoff}　·　${Object.keys(g.works).length} 篇论文　·　${nodes.length} 个知识对象　·　${g.edges.length} 条关系`,btn('论文溯源示例　→','#review/paired'))+
    `<div class="layout"><aside class="panel side"><input type="search" id="find" placeholder="查名称、缩写或作者" aria-label="检索谱系" value="${esc(search)}"><div id="catalog"></div></aside>
    <section class="panel detail"><div class="pad"><div class="split"><span class="tag">${node.group}　/　${record.role}</span><span class="muted">${w.date}</span></div>
    <h2>${node.title} <small>${hints(id)}</small></h2><p>${record.description}</p></div>
    <div class="legend">←　箭头由关系起点指向目标对象</div>${diagram(id)}
    <div class="pad evidence"><div class="split"><div><div class="eyebrow">论文依据　/　${w.version}</div><h3>${esc(w.title)}</h3>${esc(claim.contributor)}　·　${record.role}　·　${pdf(record.page)}　<a class="muted" href="${w.url.replace("/pdf/","/abs/")}" target="_blank" rel="noopener">arXiv ↗</a></div>
    <div class="anchor">页内查找 <code>${esc(record.anchor)}</code></div></div>
    <div class="sub">${claim.claimant}提出此项归属主张。所列关系为编录者的判断，核查时应对照两端所引的原文。</div>
    ${uses.length?'<h4>后续论文中的相关片段</h4>'+uses.map(x=>`<a class="pill" href="#review/${x.id}">${docs[keyOf(x.page)].title} · ${x.title} →</a>`).join(''):''}
    ${local.length?'<h4>示例补充</h4>'+local.map(x=>`<a class="pill" href="#local">${esc(x.title)} · ${esc(x.links.find(l=>l.target===id).kind)}</a>`).join(''):''}
    <div class="sub"><a href="#local/${id}">＋ 登记贡献或补充关系</a></div></div></section></div>`
  catalog(id)
  $('find').oninput=e=>{search=e.target.value;catalog(id)}
  if(innerWidth<781){
    document.querySelector('.relations').open=true
    const map=document.querySelector('.map')
    map.scrollLeft=(map.scrollWidth-map.clientWidth)/2
  }
}
function ranking(item){
 return `<div class="ranks">${Object.entries(methods).map(([method,name])=>`<div><b>${name}</b>${item.top[method].slice(0,3).map((p,i)=>`<div class="rank ${item.evidence?.includes(p)?'hit':''}">${i+1}　${pdf(p,docs[keyOf(p)].author+' '+docs[keyOf(p)].date.slice(0,4)+' · '+p.split(':')[0]+' p.'+num(p))} ${item.evidence?.includes(p)?'✓':''}</div>`).join('')||'<p>无候选</p>'}</div>`).join('')}</div>`
}
function upstream(id){
 const edges=g.edges.filter(e=>e.source===id)
 if(!edges.length)return ''
 const branch=e=>`<div class="branch"><span class="tag">${e.kind} →</span> ${link(e.target)} <small>${esc(work(e.target).author)} · ${work(e.target).date.slice(0,4)}</small> ${pdf(e.evidence,'起点页')}　${pdf(rec(e.target).page,'对象出处')}</div>`
 const history=edges.map(e=>{
    const next=g.edges.filter(n=>n.source===e.target&&n.target!==id)
    return branch(e)+(next.length?`<details class="next"><summary>继续查 ${obj(e.target).title} 的关系（${next.length}）</summary>${next.map(branch).join('')}</details>`:'')
 }).join('')
 return `<details class="trace"><summary>已记录的关系（${edges.length}）</summary><div class="sub">以下关系从${obj(id).title}出发。当前成果与各对象的关系需另行核实。</div>${history}</details>`
}
function cards(x){
 const hits=Object.entries(x.hits)
 const local=active().filter(e=>e.mode==='贡献声明'&&x.query.toLowerCase().includes(e.title.toLowerCase()))
 return `<h3>匹配到的知识对象 <small>${hits.length} 项</small></h3>
 ${hits.map(([id,word])=>`<div class="candidate"><div class="split"><div>${link(id)}　<code>${esc(word)}</code></div><span>${esc(work(id).author)}　${pdf(rec(id).page)}</span></div><p>${rec(id).description}</p>${upstream(id)}</div>`).join('')||'<div class="note">未匹配到已编录名称。可登记为未解析，待后续补充。</div>'}
 ${local.length?'<h4>同名示例 · 未核查</h4>'+local.map(e=>`<a class="pill" href="#local">${esc(e.title)} ↗</a>`).join(''):''}
 <div class="sub">名称匹配仅用于检索。实际采用、比较或替换的范围以原文为据。</div>
 ${x.note?`<div class="note"><b>核查说明</b><p>${x.note}</p>指定对照对象　${x.targets.map(id=>link(id)).join('　')||'暂无'}</div>`:''}
 ${x.top ? "<h3>前三个候选页</h3>"+ranking(x) : ""}
 ${x.evidence?.length?'<div class="sub">✓ 表示命中指定页。指定页为 '+x.evidence.map(p=>pdf(p,p)).join('　')+'</div>':''}
 <div class="actions">${btn('补充登记','#local/'+(Object.keys(x.hits)[0]||'new')+'/'+(x.id||'paste'))}<a href="#bench">查看全部对照 →</a></div>`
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
 $('main').innerHTML=intro('SOURCE TRACING　/　2023 — 2024','新成果溯源','示例选自 6 篇未纳入检索库的后续论文。各片段附有候选来源和核查说明。',btn('＋ 粘贴文本','#review/paste'))+
 `<div class="layout"><aside class="panel side cases">${Object.values(r.incoming).map(d=>`<h4>${d.title}</h4>${r.cases.filter(t=>keyOf(t.page)===d.id).map(t=>`<a class="${!custom&&x.id===t.id?'selected':''}" href="#review/${t.id}">${t.title}<small>p.${num(t.page)}</small></a>`).join('')}`).join('')}</aside><section class="panel pad review">
 ${custom?`<h2>待核查文本</h2><p>浏览器仅在本地匹配中英文名称和别名，输入内容不会上传。论文示例中的全文检索结果已预先计算。</p>
 <textarea id="paste" rows="5" maxlength="3000" placeholder="示例文本　该模型采用 GQA 和滑动窗口注意力。">${esc(draft)}</textarea>
 <button id="run" class="btn">检索历史来源</button><div id="answer">${analysis?cards(analysis):''}</div>`:
 `<div class="eyebrow">${w.title}　/　${w.date}</div><h2>${x.title}</h2><blockquote lang="en">${esc(x.query)}</blockquote>${pdf(x.page,'查看 '+w.title+' 第 '+num(x.page)+' 页')}${cards(x)}`}
 </section></div>`
 if(custom){
   $('paste').oninput=e=>{draft=e.target.value;analysis=null;$('answer').innerHTML=''}
   $('run').onclick=async()=>{
     const text=$('paste').value.trim(),out=$('answer'),button=$('run')
     if(!text){out.textContent='请先输入文字。';return}
     button.disabled=true;out.textContent='检索中…'
     try{
       const answer=matchNames(text)
       if(text===draft.trim()){
         analysis={...answer,query:text};out.innerHTML=cards(analysis)
       }
     }catch{out.textContent='匹配失败，请刷新页面后重试。'}finally{button.disabled=false}
   }
 }else{
   const a=document.querySelector('.cases .selected')
   if(a)a.parentElement.scrollTop=a.previousElementSibling?.tagName==='H4'?a.previousElementSibling.offsetTop-10:a.offsetTop-78
 }
}
function bench(){
 $('main').innerHTML=intro('RETRIEVAL　/　TOP 3','检索对照',`${r.pages} 页历史材料　·　${r.scored} 道有指定页的问题　·　1 道未收录示例`,'<a href="./results.json" download="results.json">下载逐项结果 ↓</a>')+
 `<div class="scores">${Object.entries(methods).map(([k,label])=>{
   const m=r.metrics[k]
   return `<section class="panel pad"><b>${label}</b><h1>${m.found} <small>/ ${r.total} 页次</small></h1><progress max="${r.total}" value="${m.found}"></progress><p>检出全部指定页　${m.complete} / ${r.scored} 题</p></section>`
 }).join('')}</div><div class="panel pad">
 <h3>评价范围 · 各方法排名前三的候选页</h3>
 <p>三种方法使用相同的原文片段和文献库。混合检索合并 BM25 与 MiniLM 的排名。谱系索引按名称及别名在原文中首次出现的顺序返回登记页，不足三页时以混合检索结果补足。谱系中的关系不参与排序。</p>
 <p>编录者为 16 个片段指定了 24 个证据页次。同一页出现在不同片段中时分别计数。多数片段含有明确的方法名，样例未经独立盲测。结果仅反映指定页的检出情况，不能据此估算归属准确率或节省的工时。</p>
 <div class="table"><table><thead><tr><th>后续论文 / 片段</th><th>关键词</th><th>混合</th><th>复用索引</th></tr></thead><tbody>${r.cases.map(x=>`<tr><td><a href="#review/${x.id}">${docs[keyOf(x.page)].title}　${x.title} ↗</a></td>${Object.keys(methods).map(k=>{
 const n=x.evidence.length,got=x.top[k].slice(0,3).filter(p=>x.evidence.includes(p)).length
 return `<td class="${n&&got===n?'hit':''}">${n?got+' / '+n:'—'}</td>`
 }).join('')}</tr>`).join('')}</tbody></table></div><div class="sub">示例登记不计入对照。谱系与检索程序校验值　${r.snapshot.slice(0,16)}…</div></div>`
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
 const values=edit||{claimant:'',contributor:'',title:x?docs[keyOf(x.page)].title+' · '+x.title:'',description:'',evidence:x?docs[keyOf(x.page)].url+'#page='+num(x.page):'',links:defaults.map(target=>({target,kind:'待核查'}))}
 const opts=(all,val)=>all.map(s=>`<option ${s===val?'selected':''}>${s}</option>`).join('')
 const relation=(l={})=>`<div class="pair"><select aria-label="关系类型">${opts(['待核查','采用','组合','改进','推广','实现','检验','比较','移除','相关'],l.kind)}</select><select aria-label="目标对象"><option value="">暂不关联</option>${nodes.map(n=>`<option value="${n.id}" ${n.id===l.target?'selected':''}>${n.title} / ${n.id}</option>`).join('')}</select><button type="button" class="del" aria-label="移除此关系">×</button></div>`
 $('main').innerHTML=intro('OKAP　/　登记演示','登记示例','本页仅供演示。登记内容不会保存或公开提交，刷新页面后清除。','<button class="secondary" id="export">导出示例 ↓</button>')+
 `<div class="cols"><form novalidate autocomplete="off" id="form" class="panel pad"><h3>${edit?'修订登记':'新增登记'}</h3>
 ${x?`<blockquote>${esc(x.query)}</blockquote>`:source==='paste'&&draft?`<blockquote>${esc(draft)}</blockquote>`:''}
 <label>登记类型<select name="mode">${opts(['贡献声明','关系补充'],values.mode)}</select></label>
 <label>登记人<input name="claimant" required maxlength="120" value="${esc(values.claimant)}"></label>
 <label>贡献者（未知可留空）<input name="contributor" maxlength="120" value="${esc(values.contributor)}"></label>
 <label>成果或对象名称<input name="title" required maxlength="160" value="${esc(values.title)}"></label>
 <label>贡献内容或关系说明<textarea rows="3" name="description" maxlength="2500" required>${esc(values.description)}</textarea></label>
 <label>出处与位置（可后补）<input name="evidence" maxlength="600" value="${esc(values.evidence)}"></label>
 <h4>关联历史对象</h4><div class="sub">请核对各项关系并删除无关候选。名称相同不足以认定采用关系。</div><div id="pairs">${values.links.map(relation).join('')}</div>
 <button type="button" class="secondary" id="add">＋ 关联对象</button> <button class="btn">预览记录</button> ${edit?'<a href="#local">取消</a>':''}
 </form><section class="panel pad"><h3>示例记录　${active().length}</h3>
 ${active().slice().reverse().map(e=>`<div class="candidate"><span class="tag">${e.mode}${e.status==='未解析'?' · '+e.status:''}</span><h3>${esc(e.title)}</h3><div>登记人　${esc(e.claimant)}　/　贡献者　${esc(e.contributor||'未知')}</div><p>${esc(e.description)}</p>
 <div class="sub">${esc(e.evidence||'出处待补')}</div>
 ${e.links.map(l=>`<div>${l.kind} → ${link(l.target)}</div>`).join('')}
 <div class="actions"><a href="#local/new/${e.id}">修订</a><button class="secondary" data-remove="${e.id}">撤回</button></div></div>`).join('')||'<p>暂无示例记录。</p>'}
 <p class="sub">手动导出的文件包含本页各版示例。</p></section></div>`
 attachIntake({edit,excerpt:x?.query||(source==='paste'?draft:''),evidence:values.evidence,defaults})
 $('add').onclick=()=>$('pairs').insertAdjacentHTML('beforeend',relation())
 $('pairs').onclick=e=>{if(e.target.matches('.del'))e.target.parentNode.remove()}
 $('form').onsubmit=e=>{
   e.preventDefault()
   const fields=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
   const links=[...document.querySelectorAll('.pair')].map(p=>({kind:p.children[0].value,target:p.children[1].value})).filter(l=>l.target)
   if(!fields.title||!fields.description||!fields.claimant)return alert('请补齐登记人、对象与说明。')
   if(fields.mode==='关系补充'&&!links.length)return alert('请至少关联一个历史对象。')
   save({...fields,links,status:links.length?'待复核':'未解析',replaces:edit?.id})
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
}).catch(e=>{$('main').textContent='读取失败，请刷新重试。';console.error(e)})

// Keep the earlier editor for revisions and optional manual corrections.
function attachIntake({edit,excerpt,evidence,defaults}){
  const en=/^en(?:-|$)/i.test(document.documentElement.lang)
  const reader=en?'../../reader/':'../reader/'
  document.querySelectorAll('[data-remove]').forEach(b=>{
    const x=entries.find(r=>r.id===b.dataset.remove)?.signedRecord
    if(!x)return
    const btn=document.createElement('button')
    btn.className='secondary'
    btn.textContent=en?'Signed JSON ↓':'签名记录 ↓'
    btn.onclick=()=>{
      const a=document.createElement('a')
      a.download=x.id+'.json'
      a.href=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}))
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    }
    b.before(btn)
    import(reader+'identity.mjs').then(async({verify,contactFor,removeContact})=>{
      const status=document.createElement('details'),title=document.createElement('summary')
      title.textContent=await verify(x)?(en?'Valid signature':'签名有效'):(en?'Invalid signature':'未通过核验')
      status.className='seal'
      const fingerprint=document.createElement('code')
      fingerprint.textContent=x.attestation.fingerprint
      status.append(title,fingerprint)
      if(contactFor(x.id)){
        const forget=document.createElement('button')
        forget.textContent=en?'Clear contact':'清除联系方式'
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
    kind:document.documentElement.lang==='en'?'Tests':'检验', trial:b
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
  const index=`<a href="../foundations.html#results">${en?'Negative results and trade-offs':'负结果与指标权衡'} ↗</a>`
  const links=trials.map(({trial:b})=>`<a href="${b.href}">${esc(b.title)} · ${esc(b.metric)} ↗</a>`)
  return `<div class="legend">${[index,...links].join('　')}</div>`
}
