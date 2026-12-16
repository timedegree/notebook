(() => {
'use strict'
const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>Array.from(r.querySelectorAll(s))
const article=$('article')
function el(tag,cls,text) {
  const n=document.createElement(tag)
  n.className=cls
  if(text!=null)n.textContent=text
  return n
}
function label(n,s){n.title=s;n.setAttribute('aria-label',s)}
function button(name,cls,action) {
  const b=el('button',cls)
  b.type='button';label(b,name);b.addEventListener('click',action)
  return b
}
const resource=fetch(new URL('../reading.json',document.currentScript.src)).then(r=>r.json())
function formatExcerpt(item){
  for(const table of all('table',item)){
    const rows=all('tbody tr',table)
    const hits=rows.filter(row=>$('mark',row))
    const visible=new Set((hits.length?hits:rows).slice(0,3))
    for(const row of rows)if(!visible.has(row))row.remove()
    const scroll=el('div','td-search-table')
    table.replaceWith(scroll)
    scroll.append(table)
  }
  if(!window.katex)return
  // Material inserts <mark> inside matching TeX. Read the whole expression
  // before rendering and preserve the match on the resulting formula.
  for(const node of all('span,div',item)){
    if(node.closest('code,pre')||node.className)continue
    const tex=node.textContent.replaceAll('\u200b','').trim()
    const display=tex.startsWith('\\[')&&tex.endsWith('\\]')
    if(!display&&!(tex.startsWith('\\(')&&tex.endsWith('\\)')))continue
    const output=el($('mark',node)?'mark':'span','td-search-math')
    katex.render(tex.slice(2,-2),output,{displayMode:display,throwOnError:false})
    node.replaceChildren(output)
  }
}
async function init(){
  const {icons,paths}=await resource
  const icon=(n,key)=>{n.innerHTML=icons[key];$('svg',n).setAttribute('aria-hidden','true')}
  const search=$('.md-search__input'),result=$('.md-search-result__list')
  if(search) {
    search.placeholder='搜索笔记…'
    const hint=el('kbd','td-key','/')
    search.parentNode.append(hint)
  }
  if(result){
    function formatResults(){
      for(const item of all('.md-search-result__article:not([data-formatted])',result)){
        item.dataset.formatted='true'
        const h=$('h1',item),a=item.closest('a')
        if(h&&a){
          const trail=paths[decodeURI(a.pathname.slice(1))]
          if(trail)h.dataset.trail=trail
        }
        formatExcerpt(item)
      }
    }
    new MutationObserver(formatResults).observe(result,{subtree:true,childList:true})
    formatResults()
  }
  if(!$('[data-reading]'))return
  document.body.classList.add('reading')
  article.classList.add('td')
  const inlineFits=[]
  const sidebar=$('.md-sidebar--primary .md-sidebar__scrollwrap')
  if(sidebar){
    const wide=button('宽屏阅读','td-wide md-icon',()=>setWide(!document.body.classList.contains('wide'),true))
    let frame
    const stopMotion=()=>{
      cancelAnimationFrame(frame)
      if(document.body.classList.contains('td-moving')){
        document.body.classList.remove('td-moving')
        inlineFits.forEach(fit=>fit())
      }
    }
    function setWide(on,interactive){
      cancelAnimationFrame(frame)
      const animate=interactive && matchMedia('(min-width:76.25em) and (prefers-reduced-motion:no-preference)').matches
      const anchor=interactive && scrollY>80 && all(':scope > *',article).find(n=>n.getBoundingClientRect().bottom>innerHeight*.32)
      const before=anchor && anchor.getBoundingClientRect().top
      document.body.classList.toggle('td-moving',animate)
      document.body.classList.toggle('wide',on)
      const start=performance.now(),startY=scrollY
      let previous=startY
      function follow(){
        if(anchor && Math.abs(scrollY-previous)<3){
          const delta=anchor.getBoundingClientRect().top-before
          if(Math.abs(delta)>.5)window.scrollBy({top:delta,behavior:'instant'})
          previous=scrollY
        }
        if(animate && performance.now()-start<360)frame=requestAnimationFrame(follow)
        else stopMotion()
      }
      follow()
      wide.setAttribute('aria-pressed',on)
      label(wide,on?'恢复标准宽度':'宽屏阅读')
      icon(wide,on?'arrow-collapse-horizontal':'arrow-expand-horizontal')
      if(interactive)try{localStorage.setItem('td-wide',String(on))}catch{}
    }
    sidebar.append(wide)
    let initial=false
    try{initial=localStorage.getItem('td-wide')==='true'}catch{}
    setWide(initial,false)
  }
  const progress=el('div','td-progress')
  document.body.append(progress)
  let pending=0
  function update(){
    if(document.body.classList.contains('td-moving')){
      if(!pending)pending=requestAnimationFrame(()=>{
        pending=0
        if(!document.body.classList.contains('td-moving')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          progress.style.transition='transform 240ms ease-out'
          setTimeout(()=>progress.style.transition='',260)
        }
        update()
      })
      return
    }
    const r=article.getBoundingClientRect()
    progress.hidden=r.height<=innerHeight
    progress.style.transform='scaleX('+Math.min(1,Math.max(0,(scrollY)/(r.bottom+scrollY-innerHeight||1)))+')'
  }
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update)
  new ResizeObserver(update).observe(article)
  function math(){
    for(const inline of all('span.arithmatex:not([data-measured])',article)){
      inline.dataset.measured='1'
      const parent=inline.parentElement
      let width=-1
      function fit(force){
        if(document.body.classList.contains('td-moving'))return
        if(parent.clientWidth===width && force!==true)return
        width=parent.clientWidth
        inline.classList.remove('td-long')
        if(inline.getBoundingClientRect().width>width-2)inline.classList.add('td-long')
      }
      inlineFits.push(fit)
      new ResizeObserver(fit).observe(parent)
      document.fonts.ready.then(()=>fit(true))
    }
    for(const f of all('.katex-display:not([data-td])',article)){
      f.dataset.td='1'
      const adjust=()=>f.parentElement.classList.toggle('td-more',f.scrollLeft+f.clientWidth<f.scrollWidth-2)
      f.addEventListener('scroll',adjust,{passive:true});new ResizeObserver(adjust).observe(f)
      document.fonts.ready.then(adjust)
    }
  }
  math();addEventListener('load',math)
  codes(icon)
  gallery(icon)
}
function codes(icon){
  const prefs={numbered:false,wrapped:false}
  const blocks=[]
  const motions=new Set()
  for(const key of Object.keys(prefs)){
    try{prefs[key]=localStorage.getItem('td-code-'+key)==='true'}catch{}
  }
  function updateBlocks(anchor,key){
    // Earlier blocks may grow or shrink. Keep the clicked toolbar in place.
    const top=anchor?.getBoundingClientRect().top
    const animate=anchor && !matchMedia('(prefers-reduced-motion:reduce)').matches
    const visible=animate?all('pre.toolbar',article).filter(pre=>{
      const r=pre.getBoundingClientRect()
      return r.bottom>top && r.top<innerHeight
    }).map(pre=>[pre,pre.getBoundingClientRect().height]):[]
    for(const motion of motions)motion.cancel()
    motions.clear()
    for(const apply of blocks)apply()
    if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})
    for(const [pre,height] of visible){
      const code=$(':scope > code',pre)
      const end=pre.getBoundingClientRect().height
      const slide=key==='numbered'?(prefs.numbered?-12:12):0
      const timing={duration:240,easing:'cubic-bezier(.22,.75,.26,1)'}
      function play(target,frames){
        const motion=target.animate(frames,timing)
        motions.add(motion)
        motion.onfinish=motion.oncancel=()=>motions.delete(motion)
      }
      if(Math.abs(end-height)>1){
        play(pre,[{height:height+'px',overflow:'clip'},{height:end+'px',overflow:'clip'}])
      }
      play(code,[{opacity:.5,transform:'translateX('+slide+'px)'},{opacity:1,transform:'none'}])
    }
  }
  function toggle(key,anchor){
    prefs[key]=!prefs[key]
    try{localStorage.setItem('td-code-'+key,String(prefs[key]))}catch{}
    updateBlocks(anchor,key)
  }
  addEventListener('storage',event=>{
    if(event.key===null){
      prefs.numbered=prefs.wrapped=false
    }else{
      const key=Object.keys(prefs).find(name=>'td-code-'+name===event.key)
      if(!key)return
      prefs[key]=event.newValue==='true'
    }
    updateBlocks()
  })
  const draw=(btn,closed)=>{
    const svg=el('span','td-chevron')
    icon(svg,closed?'chevron-double-down':'chevron-double-up')
    btn.replaceChildren(svg,document.createTextNode(btn.getAttribute('aria-label')))
  }
  const labels={cpp:'C++',python:'Python',py:'Python',rs:'Rust',rust:'Rust',bash:'Bash',sh:'Shell',shell:'Shell',javascript:'JavaScript',js:'JavaScript',c:'C',asm:'Assembly',json:'JSON',html:'HTML',css:'CSS',java:'Java',sql:'SQL',yaml:'YAML'}
  for(const code of all('pre > code',article)){
    const pre=code.parentNode,box=pre.parentNode
    const lang=(box.className+' '+code.className).match(/language-([\w+-]+)/)?.[1]
    const lines=all(':scope > span[id^="__span-"]',code)
    const total=lines.length||code.textContent.trimEnd().split('\n').length
    // Unlabelled fences are emitted as language-text by the highlighter.
    if(total===1&&(!lang||lang==='text')){
      pre.classList.add('td-copy-only')
      continue
    }
    const title=box.matches('.highlight')?$('.filename',box):null
    let nav=$('.md-code__nav',pre)
    const tools=el('div','td-tools')
    if(!nav){nav=el('nav','md-code__nav');pre.prepend(nav)}
    if(title)tools.append(el('strong','',title.textContent))
    tools.append(el('span','',labels[lang]||lang||''))
    const wrap=button('开启自动换行','td-wrap',()=>toggle('wrapped',pre))
    nav.prepend(wrap);pre.prepend(tools)
    let numbers
    if(lines.length){
      numbers=button('显示行号','td-numbers',()=>toggle('numbered',pre))
      icon(numbers,'format-list-numbered')
      code.style.setProperty('--digits',String(total).length+'ch')
      nav.prepend(numbers)
    }
    let fold,collapsed=total>30&&lines.length>30
    function refresh(){
      const toolbar=!!(title||lang&&total>5||total>30||pre.matches('.wrapped,.numbered')||code.scrollWidth>code.clientWidth+1)
      pre.classList.toggle('toolbar',toolbar)
      if(title)title.hidden=toolbar
      if(!fold)return
      if(collapsed&&code.clientWidth){
        const y=lines[18].getBoundingClientRect().top-code.getBoundingClientRect().top+code.scrollTop
        const cs=getComputedStyle(code)
        const lead=(parseFloat(cs.lineHeight)-lines[18].getClientRects()[0].height)/2
        const bar=code.offsetHeight-code.clientHeight-2
        code.style.maxHeight=Math.ceil(y-Math.max(0,lead)+bar)+'px'
      }else code.style.removeProperty('max-height')
    }
    if(collapsed){
      fold=button('展开代码','td-fold',()=>{
        change(!collapsed)
        if(collapsed&&pre.getBoundingClientRect().top<0)pre.scrollIntoView({block:'start'})
      })
      pre.append(fold)
      function change(state){
        collapsed=state;pre.classList.toggle('folded',state)
        const msg=state?'展开剩余 '+(total-18)+' 行':'收起代码'
        label(fold,msg);draw(fold,state);fold.setAttribute('aria-expanded',!state)
        refresh()
      }
      function reveal(){
        const target=document.getElementById(location.hash.slice(1).split(':')[0])
        if(target&&code.contains(target)){
          change(false);requestAnimationFrame(()=>target.scrollIntoView({block:'center'}))
        }
      }
      change(true)
      addEventListener('hashchange',reveal);reveal()
      nav.addEventListener('click',e=>{if(e.target.closest('[data-md-type=select]'))change(false)},true)
    }
    function apply(){
      const {wrapped,numbered}=prefs
      pre.classList.toggle('wrapped',wrapped)
      wrap.setAttribute('aria-pressed',wrapped)
      label(wrap,wrapped?'关闭全站自动换行':'开启全站自动换行')
      icon(wrap,wrapped?'wrap-disabled':'wrap')
      if(wrapped)code.scrollLeft=0
      if(numbers){
        pre.classList.toggle('numbered',numbered)
        numbers.setAttribute('aria-pressed',numbered)
        label(numbers,numbered?'隐藏全站行号':'显示全站行号')
      }
      refresh()
    }
    blocks.push(apply)
    apply()
    new ResizeObserver(refresh).observe(box)
    document.fonts.ready.then(refresh)
  }
}

function gallery(icon){
  const imgs=all('img',article).filter(i=>!i.closest('a,button,.twemoji,.emoji,pre,.md-icon')&&!i.classList.contains('emoji')&&(!i.width||i.width>=80))
  if(!imgs.length)return
  const badge=el('span','td-lens')
  icon(badge,'magnify-plus-outline')
  badge.hidden=true
  document.body.append(badge)
  const dlg=el('dialog','td-gallery')
  dlg.setAttribute('aria-label','图片查看器')
  const caption=el('div','td-caption')
  const view=el('img',''),bar=el('div','td-controls'),counter=el('span','')
  view.draggable=false
  let i=0,scale=1,x=0,y=0,swipe=0,distance=0,drag=false
  const pointers=new Map()
  function draw(){
    const limitX=Math.max(0,(view.offsetWidth*scale-innerWidth)/2)
    const limitY=Math.max(0,(view.offsetHeight*scale-innerHeight*.76)/2)
    x=Math.min(limitX,Math.max(-limitX,x));y=Math.min(limitY,Math.max(-limitY,y))
    view.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
    counter.textContent=Math.round(scale*100)+'%　  '+(i+1)+' / '+imgs.length
  }
  function zoom(z){scale=Math.min(8,Math.max(1,z));draw()}
  function show(n){
    i=(n+imgs.length)%imgs.length
    const source=imgs[i].closest('figure')?.querySelector('figcaption') || imgs[i].parentElement.querySelector(':scope > .caption')
    caption.replaceChildren()
    if(source)caption.append(source.cloneNode(true))
    const src=imgs[i].currentSrc||imgs[i].src
    view.onerror=()=>{view.onerror=null;view.src=src}
    view.src=src.startsWith(location.origin+'/')?src.replace(/(\.(?:jpg|png|jpeg))\.webp$/i,'$1'):src
    view.alt=imgs[i].alt;view.onload=draw;x=y=0;zoom(1)
  }
  function control(name,symbol,fn,cls=''){
    const b=button(name,cls,fn);b.textContent=symbol;return b
  }
  bar.append(control('缩小','−',()=>zoom(scale/1.3)),counter,control('放大','+',()=>zoom(scale*1.3)))
  dlg.append(view,caption,bar,control('关闭','×',()=>dlg.close(),'close'))
  if(imgs.length>1)dlg.append(control('上一张','‹',()=>show(i-1),'prev'),control('下一张','›',()=>show(i+1),'next'))
  document.body.append(dlg)
  imgs.forEach((img,n)=>{
    img.classList.add('td-zoom');img.tabIndex=0;img.setAttribute('role','button');label(img,'放大图片 '+(img.alt||n+1))
    function hint(){
      const r=img.getBoundingClientRect()
      badge.style.top=(r.top+scrollY+8)+'px'
      badge.style.left=(r.right+scrollX-42)+'px'
      badge.hidden=false
    }
    img.addEventListener('mouseenter',hint)
    img.addEventListener('focus',hint)
    for(const type of ['mouseleave','blur'])img.addEventListener(type,()=>badge.hidden=true)
    img.onclick=()=>{badge.hidden=true;dlg.showModal();show(n)}
    img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
  })
  dlg.onclick=e=>{if(e.target===dlg&&!drag)dlg.close()}
  dlg.onkeydown=e=>{
    if(e.key==='ArrowLeft')show(i-1)
    if(e.key==='ArrowRight')show(i+1)
    if(e.key==='+')zoom(scale*1.3)
    if(e.key==='-')zoom(scale/1.3)
  }
  dlg.addEventListener('wheel',e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.002))},{passive:false})
  const dist=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
  dlg.onpointerdown=e=>{
    if(e.target.closest('button,.td-controls'))return
    drag=false;swipe=0;pointers.set(e.pointerId,e);e.target.setPointerCapture(e.pointerId)
    if(pointers.size===2)distance=dist()
  }
  dlg.onpointermove=e=>{
    const last=pointers.get(e.pointerId)
    if(!last)return
    const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
    pointers.set(e.pointerId,e)
    if(pointers.size===2){
      const d=dist();drag=true;zoom(scale*d/(distance||d||1));distance=d
    }else{
      swipe+=dx
      if(Math.abs(swipe)>6||Math.abs(dy)>3)drag=true
      if(scale>1){x+=dx;y+=dy;draw()}
    }
  }
  dlg.onpointerup=e=>{
    if(pointers.delete(e.pointerId)&&scale===1&&Math.abs(swipe)>55&&!pointers.size)show(i+(swipe<0?1:-1))
    swipe=0
  }
  dlg.onpointercancel=()=>pointers.clear()
  dlg.onclose=()=>pointers.clear()
  addEventListener('resize',()=>{if(dlg.open)draw()})
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init)
else init()
})()
