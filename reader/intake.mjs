import {seal,verify,signer,storeContact,removeContact} from './identity.mjs'
import {rank} from './classifier.mjs'
import {readArticle} from './article.mjs'
const en=/^en(?:-|$)/i.test(document.documentElement.lang)
const t=(cn,english)=>en?english:cn
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const kinds={
 Hypothesis:t('猜想','Conjecture'),Proposition:t('命题','Proposition'),Proof:t('证明','Proof'),
 Refutation:t('反例','Counterexample'),Measurement:t('实验与验证','Experiment or validation'),
 Application:t('实现与应用','Implementation'),Method:t('方法与设计','Method or design'),
 Curation:t('来源补录','Source note'),Unresolved:t('待辨识','Unresolved')
}
const local=location.origin==='http://127.0.0.1:8766'
function primary(text,kind,title,passage){
  const guess=rank([{text}])[0]?.kind
  const type=kind||guess
  // A missing proof cannot turn a conjecture or proposition into a proof.
  const noProof=/未(?:能|经|获|有|给出|得到)?证明|尚无证明|暂无证明|没有证明|without (?:a )?proof|unproved|unproven|no proof/i.test(text)
  const conjecture=/提出.{0,7}猜想|我(?:们)?猜想|\b(?:I|we) conjecture\b/i.test(text)
  const safeType=conjecture?'Hypothesis':noProof&&type==='Proof'?(/猜想|conjecture/i.test(text)?'Hypothesis':'Proposition'):type
  return {text,kind:Object.hasOwn(kinds,safeType)?safeType:'Unresolved',title:title||text.slice(0,70),
    index:passage?.index,page:passage?.page,quote:passage?.text||'',primaryClaim:text}
}
// Lexical overlap is a retrieval cue, never a verified source relationship.
const stop=new Set('we a an and or the in of on with from this that for to is are was were have had as 我们 本文 提出 一种 一个 方法 实现 结果'.split(' '))
function terms(text){
  const tokens=text.toLowerCase().match(/[a-z0-9]{2,}|[\u3400-\u9fff]+/gu)||[]
  const terms=new Set()
  for(const token of tokens){
    if(/^[a-z0-9]/.test(token))terms.add(token)
    else for(let i=1;i<token.length;i++)terms.add(token.slice(i-1,i+1))
  }
  return new Set([...terms].filter(w=>!stop.has(w)))
}
async function extract(sentences,claim){
  const words=terms(claim)
  const ordered=sentences.map(r=>{
    const overlap=words.size?[...terms(r.text)].filter(k=>words.has(k)).length:0
    return {...r,overlap,weight:r.score+overlap*2}
  }).sort((a,b)=>b.weight-a.weight)
  const relevant=r=>!r.page||(!/^(?:\[\d+\]|figure |table |references|we intend|we present these results)/i.test(r.text)
    &&!/(?:WMT |every )\d{1,2}$/i.test(r.text)&&r.text.length>=18)
  const candidates=ordered.filter(r=>relevant(r)&&r.kind!=='Context'&&r.kind!=='Unresolved')
  const priority=new Set(candidates.slice(0,16))
  const spans=claim?ordered.slice(0,16):sentences.length<=16?sentences:candidates.length?[...priority,...sentences.filter(r=>!priority.has(r))].slice(0,16):ordered.slice(0,16)
  const selected=claim?spans:spans.sort((a,b)=>a.index-b.index)
  const candidate=claim?spans.find(r=>r.text===claim||r.overlap>=3):null
  if(local){
    try{
      let remaining=4000
      const rows=[]
      for(const s of selected){
        if(s.text.length>remaining||s.text.length>900)continue
        rows.push({index:s.index,text:s.text})
        remaining-=s.text.length
      }
      if(rows.length||claim){
        const res=await fetch('http://127.0.0.1:8767/analyze',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({primaryClaim:claim,passages:rows}),signal:AbortSignal.timeout(80000)})
        if(!res.ok)throw Error('Unavailable')
        const seen=new Set(),items=[]
        const result=await res.json()
        if(!claim&&!result.length)return {items:[],engine:'Qwen3-1.7B',read:rows.length}
        for(const item of result){
          if(claim&&Object.hasOwn(kinds,item.kind)){
            const match=item.index&&rows.some(r=>r.index===item.index)?selected.find(s=>s.index===item.index):null
            // Unsupported matches stay unlinked. The user can remove a suggested passage.
            const proposed=match&&(match.overlap||match.text===claim)?match:candidate
            items.push(primary(claim,item.kind,null,proposed))
            break
          }
          const r=selected.find(s=>s.index===item.index)
          if(!r||!rows.some(row=>row.index===item.index)||!Object.hasOwn(kinds,item.kind)||typeof item.title!=='string'||seen.has(r.index+'-'+item.kind))continue
          seen.add(r.index+'-'+item.kind)
          items.push({...r,kind:item.kind,title:item.title.slice(0,160)})
        }
        if(items.length)return {items,engine:'Qwen3-1.7B',read:rows.length}
      }
    }catch{/* The static site works without a model server. */}
  }
  if(claim)return {items:[primary(claim,null,null,candidate)],engine:'k-NN',read:sentences.length}
  const best=(candidates.length?candidates.slice(0,10):sentences.slice(0,1)).sort((a,b)=>a.index-b.index)
  return {items:best.map(r=>({...r,kind:r.kind==='Context'?'Unresolved':r.kind})),engine:'k-NN',read:sentences.length}
}
const uid=()=>crypto.randomUUID()
function entry(item,author,engine,target){
  const id='local-'+uid(),curation=item.kind==='Curation'
  const roles={Hypothesis:'Proposes',Proposition:'Proposes',Measurement:'Measures',Proof:'Proves',Refutation:'Refutes',Application:'Applies',Method:'Designs',Unresolved:'Unresolved'}
  const x={...item,id,author,target,demo:true,version:1,time:new Date().toISOString(),status:'unreviewed',type:curation?'curation':'AI-assisted',engine}
  if(curation)x.contributor=''
  if(!curation){
    x.object='object-'+id
    x.claim={id:'claim-'+id,contribution:id,claimant:author,contributor:item.contributor||null,role:roles[item.kind]}
    if(['Hypothesis','Proposition'].includes(item.kind)){x.statementStatus='unverified';x.proof=null}
  }
  return x
}
export function mount(el,{showNotice=true,target=null,initial='',source='',commit,author='',lookup=()=>[]}){
  el.classList.add('intake')
  el.innerHTML=`<p class="demo-notice">${t('仅供演示。不会保存或公开提交登记信息，刷新页面后清除。','Demo only. Entries are not saved or published. Refreshing the page clears them.')}</p>
  <div class="declaration">
    <label>${t('主要贡献主张','Primary contribution')}
    <textarea class="primary-claim" maxlength="1200" rows="3" placeholder="${t('简述本人或团队完成的工作。也可留空，由 AI 从文章中提取。','Describe the work you or your team did, or leave blank to extract contributions from the article.')}"></textarea></label>
    <div class="person-fields">
      <label>${t('贡献人姓名或署名','Contributor name or alias')}<input name="contributor" autocomplete="off" maxlength="150" placeholder="${t('未知可留空','Leave blank if unknown')}"></label>
      <label>${t('联系方式','Contact')} <small>${t('仅本页','This page only')}</small><input name="contact" maxlength="240" autocomplete="off" placeholder="${t('邮箱或其他联系方式（选填）','Email or other contact (optional)')}"></label>
    </div>
  </div>
  <div class="materials">${t('支持材料（选填）','Supporting material (optional)')}</div>
  <div class="composer">
   <textarea aria-label="${t('原文','Source text')}" placeholder="${t('粘贴文字，或上传文章','Paste text or upload an article')}" rows="4"></textarea>
   <div class="intake-actions"><span class="upload"><button type="button" class="pick">＋ ${t('上传文章','Upload article')}</button><input hidden type="file" accept=".txt,.md,.markdown,.docx,.pdf"></span>
   <small>PDF · DOCX · TXT · MD</small><button class="analyze">${t('AI 分析','Analyze with AI')}</button></div>
   <div class="filename"></div></div>
   <small class="privacy">${local?t('文字在本机分析。请使用示例资料。','Analysis runs on this device. Use sample data.'):t('在浏览器内分析，文章不会上传。','Analyzed in this browser. No article is sent to a server.')}</small>
   <details class="key-info"><summary>${t('登记人签名与公钥指纹','Registrant signature and key fingerprint')}</summary>
    <small>${t('本页使用临时签名密钥，刷新后更换。指纹仅标识密钥，不能核实姓名。','This demo uses a temporary signing key that changes on reload. Its fingerprint identifies the key, not a verified person.')}</small>
    <code class="key-id"></code>
    <div class="verify-file"><button type="button" class="pick">${t('选择 JSON 文件验签','Verify a JSON file')}</button><input hidden type="file" accept=".json"></div>
    <output class="verification"></output></details>
   <div class="report" role="status"></div><div class="drafts"></div>`
  if(!showNotice)el.querySelector('.demo-notice').remove()
  const q=s=>el.querySelector(s),input=q('.composer textarea'),file=q('.upload input'),btn=q('.analyze'),msg=q('.report'),drafts=q('.drafts')
  el.querySelectorAll('.pick').forEach(b=>b.onclick=()=>b.nextElementSibling.click())
  const main=q('.primary-claim'),who=q('[name=contributor]'),contact=q('[name=contact]')
  const info=q('.key-info')
  info.ontoggle=async()=>{
    if(!info.open)return
    try{q('.key-id').textContent=(await signer()).fingerprint}
    catch{q('.key-id').textContent=t('签名不可用','Signing unavailable')}
  }
  q('.verify-file input').onchange=async e=>{
    const f=e.target.files[0],out=q('.verification')
    if(!f)return
    try{
      if(f.size>5000000)throw Error()
      const record=JSON.parse(await f.text())
      if(!await verify(record))throw Error()
      out.textContent=t('签名有效，姓名未经核实。','Valid signature. Name unverified. ')+record.attestation.fingerprint
    }catch{out.textContent=t('未通过核验。请使用单条已签名记录的 JSON。','Verification failed. Select a single signed record in JSON format.')}
  }
  input.value=initial
  let pages=null,filename=source,task=0
  function clear(){
    task++;pages=null;filename='';drafts.innerHTML='';msg.textContent='';q('.filename').textContent='';btn.disabled=false
  }
  main.oninput=()=>{task++;drafts.innerHTML='';msg.textContent='';btn.disabled=false}
  who.oninput=()=>drafts.querySelectorAll('.who').forEach(e=>{if(!e.dataset.edited)e.value=who.value})
  input.oninput=()=>{clear();file.value=''}
  file.onchange=async()=>{
    const f=file.files[0]
    if(!f)return
    clear()
    input.value=''
    const current=task
    msg.textContent=t('正在读取文章…','Reading article…')
    btn.disabled=true
    try{
      const parts=await readArticle(f)
      if(current!==task)return
      if(!parts.some(x=>x.text.trim()))throw Error('empty')
      pages=parts
      filename=f.name
      input.value=parts.map(x=>x.text).join('\n\n')
      q('.filename').textContent=f.name+' · '+input.value.length+t(' 字符',' characters')
      msg.textContent=parts.some(x=>!x.text.trim())?t('部分页面无可提取文字。','Some pages have no extractable text.'):''
    }catch(e){
      if(current!==task)return
      msg.textContent=e.message==='size'?t('文件超过 25 MB。','File exceeds 25 MB.'):t('无法提取文字。请粘贴原文或使用含文字层的文件。','No readable text. Paste the text or use a document with a text layer.')
    }finally{if(current===task)btn.disabled=false}
  }
  btn.onclick=async()=>{
    const claim=main.value.trim()
    if(!claim&&!input.value.trim()){msg.textContent=t('请填写主要贡献，或提供材料。','Enter a claim or provide an article.');return}
    const current=++task
    btn.disabled=true
    drafts.innerHTML=''
    msg.textContent=t('正在分析原文…','Analyzing the source…')
    try{
      const sentences=rank(pages||[{text:input.value}])
      const {items,engine,read}=await extract(sentences,claim)
      if(current!==task)return
      if(!items.length){
        msg.textContent=t('未找到明确的贡献陈述。可直接填写主要贡献。','No explicit contribution found. You can enter the claim directly.')
        return
      }
      const origin=filename||t('粘贴文本','Pasted text')
      const locate=r=>!r.index?t('登记声明 · 未关联材料','Declaration · No source linked'):origin+(r.page?' · p. '+r.page:'')+' · §'+r.index
      msg.textContent=(engine==='k-NN'?t('浏览器分类模型','Browser classifier'):engine)+' · '+t('分析片段 ','Segments analyzed ')+read+'/'+sentences.length+' · '+t('候选记录 ','Drafts ')+items.length
      if(!sentences.length)msg.textContent=engine+' · '+t('按声明登记，未提供材料','Declaration only, no supporting material')
      if(read<sentences.length)msg.textContent+=t('。长文已筛选片段，可能有遗漏。','. Selected passages only. Other contributions may be missing.')
      const render=(r,i)=>{
        const title=r.title||r.text.slice(0,70)
        const hits=lookup(r.text)
        const links=hits.map(h=>`<a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.title)} ↗</a>`).join(' · ')
        return `<section class="proposal" data-i="${i}">
        <div class="draft-head"><b>${kinds[r.kind]}</b><small>${esc(locate(r))}</small><button type="button" class="omit">${t('移除','Remove')}</button></div>
        <input class="draft-title" aria-label="${t('标题','Title')}" value="${esc(title)}" maxlength="160" required>
        <textarea class="draft-body" aria-label="${t('内容','Statement')}" rows="3" required>${esc(r.text)}</textarea>
        ${links?`<small>${t('相关条目，关系待查','Related topics, link unverified')} · ${links}</small>`:''}
        ${claim&&r.quote?`<blockquote>${t('候选依据，待核对','Suggested evidence, unverified')}<br>${esc(r.quote)} <button class="unlink" type="button">${t('移除依据','Unlink')}</button></blockquote>`:''}
        <details><summary>${t('原文与归属','Source and attribution')}</summary>
        <blockquote>${esc(r.text)}</blockquote>
        <label>${t('贡献者（未知可留空）','Contributor, if known')}<input class="who" value="${esc(who.value)}" maxlength="150"></label>
        <label>${t('类型','Type')}<select class="kind">${Object.entries(kinds).map(([k,name])=>`<option value="${k}" ${r.kind===k?'selected':''}>${name}</option>`).join('')}</select></label></details></section>`
      }
      drafts.innerHTML=`<form novalidate autocomplete="off"><small>${t('请核对各条记录。需要更正类型或注明贡献者时，展开“原文与归属”。','Check each draft. Expand “Source and attribution” to correct the type or name a contributor.')}</small>
       <div class="items">${items.map(render).join('')}</div>
       <div class="confirm"><input name="author" aria-label="${t('登记人','Filed by')}" placeholder="${t('登记人姓名或署名','Your name or alias')}" value="${esc(author)}" maxlength="120" required>
       <button>${t('预览签名记录','Preview signed record')}</button></div><output></output></form>`
      drafts.oninput=e=>{if(e.target.matches('.who'))e.target.dataset.edited='true'}
      drafts.onclick=e=>{
        if(e.target.matches('.omit'))e.target.closest('.proposal').remove()
        if(e.target.matches('.unlink')){
          const row=e.target.closest('.proposal'),r=items[row.dataset.i]
          r.index=r.page=undefined;r.quote=''
          row.querySelector('.draft-head small').textContent=locate(r)
          e.target.closest('blockquote').remove()
        }
      }
      q('form').onsubmit=async event=>{
        event.preventDefault()
        const name=event.target.elements.author.value.trim()
        const entries=[...drafts.querySelectorAll('.proposal')].map(p=>{
          const r=items[p.dataset.i],get=cls=>p.querySelector(cls).value.trim()
          return entry({title:get('.draft-title'),body:get('.draft-body'),kind:get('.kind'),contributor:get('.who'),
            primaryClaim:r.primaryClaim,source:locate(r),quote:r.quote??r.text,segment:r.index,page:r.page,
            evidenceStatus:r.index?'unreviewed':'missing',related:lookup(r.text).map(h=>h.id)},name,engine,target)
        })
        if(!entries.length||!name||entries.some(r=>!r.title||!r.body)){q('.drafts output').textContent=t('请保留至少一条记录并填写署名。','Keep at least one record and add your name.');return}
        const send=q('.confirm button'),out=q('.drafts output')
        if(send.disabled)return
        const address=contact.value.trim()
        send.disabled=true
        try{
          const signed=await Promise.all(entries.map(seal))
          if(current!==task||!el.isConnected)return
          for(const r of signed)if(r.type!=='curation'&&r.contributor===who.value.trim())storeContact(r.id,address)
          if(commit(signed)===false)throw Error()
        }catch{
          for(const r of entries)try{removeContact(r.id)}catch{}
          out.textContent=t('无法生成签名示例，请核对草稿后重试。','Could not generate the signed example. Check the draft and try again.')
          send.disabled=false
          return
        }
        main.value='';contact.value='';who.value=''
        input.value='';file.value='';clear();msg.textContent=t('已生成示例，未保存或提交。','Preview generated. Nothing was saved or submitted.')
      }
    }catch{msg.textContent=t('分析未完成，原文已保留。','Analysis failed. Your input is preserved.')}
    finally{if(current===task)btn.disabled=false}
  }
}
