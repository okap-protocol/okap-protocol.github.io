(() => {
  const book = document.querySelector('.book')
  const map = book.querySelector('.map')
  const svg = map.querySelector('svg')
  const nodes = new Map([...map.querySelectorAll('[data-node]')].map(a => [a.dataset.node,a]))
  const edges = [...book.querySelectorAll('.relations > div')].filter(d => d.closest('.entry').id === d.dataset.from)
  const toggle = book.querySelector('.toggle')
  const allLabel = toggle.textContent
  let active
  function draw(){
    const bounds = map.getBoundingClientRect()
    const paths = []
    const neighbors = new Set()
    const point = id => nodes.get(id).getBoundingClientRect()
    for(const {dataset:{from,to}} of edges){
      const lit = active === from || active === to || active === 'all'
      if(lit){neighbors.add(from);neighbors.add(to)}
      const s = point(from), t = point(to)
      const vertical = Math.abs(s.left-t.left)<1
      const x = s.left-bounds.left, y = s.top-bounds.top+s.height/2
      const u = t.right-bounds.left, v = t.top-bounds.top+t.height/2
      const d = vertical ? 'M'+(x+s.width/2)+' '+(s.top-bounds.top)+' V'+(t.bottom-bounds.top+3)
        : 'M'+x+' '+y+' C'+(x+(u-x)*.48)+' '+y+' '+(u+(x-u)*.48)+' '+v+' '+(u+3)+' '+v
      const color = lit?'#087864':'#9bb7b2'
      const out = '<path d="'+d+'" stroke="'+color+'" stroke-width="'+(lit?2.4:1.5)+'" fill="none" marker-end="url(#'+(lit?'on':'off')+')"/>'
      if(lit) paths.push(out); else paths.unshift(out)
    }
    const tip = (id,color) => '<marker id="'+id+'" refX="8" refY="4" markerWidth="9" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="'+color+'"/></marker>'
    svg.innerHTML = '<defs>'+tip('on','#087864')+tip('off','#9bb7b2')+'</defs>'+paths.join('')
    for(const [key,node] of nodes) node.classList.toggle('related',neighbors.has(key))
  }
  function show(scroll){
    const key = location.hash.slice(1)
    active = nodes.has(key)||key==='all'?key:book.dataset.active
    for(const [id,a] of nodes) {
      a.setAttribute('aria-current',active===id?'true':'false')
      document.getElementById(id).hidden = active!=='all' && active!==id
    }
    toggle.href = active==='all'?'#'+book.dataset.active:'#all'
    toggle.textContent = active==='all'?toggle.dataset.single:allLabel
    draw()
    if(scroll && key!=='top') {
      const target = matchMedia('(max-width: 820px)').matches?book.querySelector('.entries'):book.querySelector('.explorer')
      target.scrollIntoView({block:'start'})
    }
  }
  window.addEventListener('hashchange',()=>show(true))
  book.addEventListener('click',e=>{
    const link = e.target.closest('a[href^="#"]')
    if(link && link.hash===location.hash){e.preventDefault();show(true)}
  })
  new ResizeObserver(draw).observe(map)
  show(false)
  window.addEventListener('load',()=>{if(nodes.has(location.hash.slice(1))) show(true)})
})()
