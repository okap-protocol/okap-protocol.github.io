// pdfjs-dist 5.4.624 and fflate 0.8.2. Parse only document text, never HTML.
export async function readArticle(file) {
  if(file.size>25*1024*1024)throw Error('size')
  const ext=file.name.split('.').pop().toLowerCase()
  if(['md','txt','markdown'].includes(ext))return [{text:await file.text()}]
  const data=new Uint8Array(await file.arrayBuffer())
  if(ext==='docx'){
    const {unzipSync,strFromU8}=await import('./fflate.mjs')
    const path='word/document.xml'
    const xml=unzipSync(data,{filter:f=>f.name===path&&f.originalSize<20000000})[path]
    if(!xml)throw Error('docx')
    const doc=new DOMParser().parseFromString(strFromU8(xml),'application/xml')
    const elements=(e,k)=>Array.from(e.getElementsByTagNameNS('*',k))
    return [{text:elements(doc,'p').map(p=>elements(p,'t').map(t=>t.textContent).join('')).join('\n')}]
  }
  if(ext!=='pdf')throw Error('format')
  const pdf=await import('./pdf.min.mjs')
  pdf.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',import.meta.url).href
  const task=pdf.getDocument({data,isEvalSupported:false,disableFontFace:true,useSystemFonts:true})
  try{
    const doc=await task.promise
    const result=[]
    for(let page=1;page<=doc.numPages;page++){
      const p=await doc.getPage(page)
      const {items}=await p.getTextContent()
      result.push({page,text:items.map(x=>(x.str||'')+(x.hasEOL?'\n':'')).join('')})
      p.cleanup()
    }
    return result
  }finally{await task.destroy()}
}
