const $=id=>document.getElementById(id)
const atlas=$('atlas')
const svg=(tag,attrs,body='')=>'<'+tag+' '+attrs+'>'+body+'</'+tag+'>'
// Lambert conformal conic, using the same projection for polygons and schools.
function project(lon,lat){
  const angle=(lon+94.8)*.91*Math.PI/180
  const radius=1188*(Math.tan((90-lat)*Math.PI/360)/Math.tan(Math.PI/9))**.91
  return [689+radius*Math.sin(angle),-518+radius*Math.cos(angle)]
}
for(const [code,[name,rings]] of Object.entries(boundaries)){
  const d=rings.map(ring=>'M'+ring.map(p=>project(...p).map(v=>v.toFixed(2)).join(',')).join('L')+'Z').join('')
  $('regions').insertAdjacentHTML('beforeend',svg('path',`id="${code}" fill-rule="evenodd" d="${d}"`,svg('title','',name)))
  $('province').add(new Option(name,code))
}
const codes={YT:[194,110],NT:[410,199],NU:[705,96],BC:[208,350],AB:[386,420],SK:[505,482],MB:[644,528],ON:[830,596],QC:[1082,495],NL:[1244,413],NB:project(-66.5,46.85),NS:project(-62.7,45.25),PE:project(-63.45,46.36)}
const offsets={
  Yukon:[21,0],UBC:[-12,-31],'U of Alberta':[40,0],'U of Calgary':[-14,34],
  'U of Saskatchewan':[21,0],Brandon:[-22,0],'U of Manitoba':[22,0],
  Lakehead:[-22,0],'U of Toronto':[44,0],McGill:[18,34],UNB:[0,-98],
  Dalhousie:[0,44],Memorial:[-28,-46],'Algoma University':[-16,54]
}

const narrow=matchMedia('(max-width:720px),(max-height:500px)')
let items=schools,selected=schools.find(s=>s.short==='Algoma University')
let zoom=1,dx=0,dy=0,unit=1,width,height,frame
const measure=document.createElement('canvas').getContext('2d')
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
function draw(){
  width=atlas.clientWidth
  height=atlas.clientHeight
  unit=Math.min(width/1728,Math.max(100,height-106)/944)
  const k=unit*zoom, x0=width/2-864*k+dx,y0=height/2-472*k+dy+21
  const phone=narrow.matches
  $('regions').setAttribute('transform',`translate(${x0} ${y0}) scale(${k})`)
  document.querySelectorAll('#regions path').forEach(p=>p.classList.toggle('active',p.id===selected?.province))
  $('level').value=+zoom.toFixed(1)+'×'
  $('minus').disabled=zoom<=.5
  $('plus').disabled=zoom>=256
  const size=clamp(unit,.69,1.2),font=clamp(24*unit,12,24)
  let labels='',dots='',lines='',names=''
  function label(x,y,str,anchor='middle',fs=font,attr=''){
    return svg('text',`x="${x}" y="${y}" font-size="${fs}" text-anchor="${anchor}" dominant-baseline="central" ${attr}`,str)
  }
  const occupied=[]
  const right=$('panel').hidden||phone?width:width-$('panel').offsetWidth-22
  const bottom=$('panel').hidden?height-(phone?80:42):phone?height-$('panel').offsetHeight-6:height-40
  function clear([x,y,r,b]){
    return x>=4&&r<=right-4&&y>=64&&b<=bottom&&!occupied.some(([l,t,h,v])=>l<r&&h>x&&t<b&&v>y)
  }
  const controls=document.querySelector('.camera').getBoundingClientRect()
  occupied.push([controls.left,controls.top,controls.right,controls.bottom])
  const count=$('count').getBoundingClientRect()
  occupied.push([count.left,count.top,count.right,count.bottom])
  const order=items.slice().sort((a,b)=>Number(b===selected)-Number(a===selected)||Number(!!b.short)-Number(!!a.short))
  const places=order.map(s=>{
    const [px,py]=project(s.lon,s.lat)
    return [s,px*k+x0,py*k+y0]
  }).filter(([,x,y])=>x>=0&&x<=width&&y>=0&&y<=height)
  for(const [s,x,y] of places){
    const active=s===selected,r=(active?10:s.area==='other'?5:s.area==='metro'?5.6:9)*size
    const tip=svg('title','',s.name+' · '+s.city)
    const dot=s.area==='atlantic'?svg('rect',`class="pin atlantic" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}"`):
      svg('circle',`class="pin ${s.area}" cx="${x}" cy="${y}" r="${r}"`)
    const ring=active?svg('circle',`class="ring" cx="${x}" cy="${y}" r="${18*size}"`):''
    dots=svg('g',`data-id="${s.id}"`,tip+dot+ring)+dots
    occupied.push([x-r-2,y-r-2,x+r+2,y+r+2])
  }
  function provinceLabels(){
    for(const [code,[px,py]] of Object.entries(codes)){
      if(['NB','NS','PE'].includes(code)&&zoom<2)continue
      const x=px*k+x0,y=py*k+y0,str=zoom>2.45?boundaries[code][0]:code
      const half=str.length*font*.34,rect=[x-half,y-font*.55,x+half,y+font*.55]
      if(!clear(rect))continue
      labels+=label(x,y,str,'middle',font,'class="code"')
      occupied.push(rect)
    }
  }
  for(const [s,x,y] of places){
    const active=s===selected
    if(x>right||y>bottom||y<0)continue
    if(!active&&items.length>12&&(!s.short&&zoom<1.45||phone&&zoom<1.4&&!['UBC','Memorial','U of Alberta','McGill','U of Toronto'].includes(s.short)))continue
    const detailed=active||zoom>=2.4||items.length===1
    const fs=active?font*1.14:font,sub=font*.92,lh=font*1.26
    const rows=detailed?[s.name,...(s.rank?['World #'+s.rank]:[]),s.city+', '+s.province]:
      [(s.short||s.name)+(s.rank?' #'+s.rank:'')]
    measure.font=fs+'px Inter, sans-serif'
    if(measure.measureText(rows[0]).width>right-18){
      let words=rows.shift().split(' '),mid=Math.ceil(words.length/2)
      rows.unshift(words.slice(0,mid).join(' '),words.slice(mid).join(' '))
    }
    const len=Math.max(...rows.map(t=>measure.measureText(t).width))+5
    const [a,b]=active?[-16,50]:offsets[s.short]||[20,0]
    const anchor= (Math.abs(a)<10||s.short==='Memorial'&&!active) ? .5:a<0?1:0
    const high=fs+(rows.length-1)*lh
    const candidates=[[a*size-len*anchor,b*size-fs/2],
      [21,-high/2],[-21-len,-high/2],[-len/2,23],[-len/2,-high-23],
      [21,19],[-len-21,19],[21,-high-19],[-len-21,-high-19]]
    if(active&&phone)candidates.unshift([-len/2,24])
    if(active){
      for(const gap of [56,90,130]){
        candidates.push([-len/2,-high-gap],[-len/2,gap],[-len-gap,-high/2],[gap,-high/2])
      }
    }
    for(let j=0;j<candidates.length;j++){
      const [u,v]=candidates[j],left=clamp(x+u,5,right-len-6),top=y+v
      const box=[left,top-2,left+len,top+high+2]
      if(!clear(box))continue
      occupied.push(box)
      const ex=clamp(x,left,left+len),ey=clamp(y,top,top+high)
      if(Math.hypot(ex-x,ey-y)>18)lines+=svg('line',`x1="${x}" y1="${y}" x2="${ex}" y2="${ey}"`)
      rows.forEach((str,i)=>names+=label(left+len/2,top+fs/2+lh*i,str,'middle',i?sub:fs,`data-id="${s.id}" class="${i?'sub':''}"`))
      break
    }
  }
  provinceLabels()
  $('points').innerHTML=labels+lines+dots+names
}
function animate(z,x,y){
  cancelAnimationFrame(frame)
  const a=zoom,b=dx,c=dy,t=performance.now()
  function tick(now){
    const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-(1-clamp((now-t)/380,0,1))**3
    zoom=a+(z-a)*f;dx=b+(x-b)*f;dy=c+(y-c)*f
    draw()
    if(f<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
}
function focusCampus(s){
  const [x,y]=project(s.lon,s.lat)
  const z=Math.max(zoom,narrow.matches?4:3)
  const side=narrow.matches?0:($('panel').offsetWidth+16)/2
  const lift=narrow.matches?$('panel').offsetHeight/2:0
  animate(z,(864-x)*unit*z-side,(472-y)*unit*z-lift)
}
function scaleTo(value,x=width/2,y=height/2,smooth=false){
  cancelAnimationFrame(frame)
  const next=clamp(value,.5,256),ratio=next/zoom
  const left=dx*ratio+(x-width/2)*(1-ratio),top=dy*ratio+(y-height/2-21)*(1-ratio)
  if(smooth)return animate(next,left,top)
  dx=left;dy=top;zoom=next;draw()
}
function reset(){animate(1,0,0)}
$('fit').onclick=reset
$('plus').onclick=()=>scaleTo(zoom*1.5,undefined,undefined,true)
$('minus').onclick=()=>scaleTo(zoom/1.5,undefined,undefined,true)
atlas.onwheel=e=>{
  e.preventDefault()
  const rect=atlas.getBoundingClientRect()
  scaleTo(zoom*Math.exp(-Math.sign(e.deltaY)*.15),e.clientX-rect.left,e.clientY-rect.top)
}
const fingers=new Map()
let start,hit
function gesture(){
  const [[x,y],[u,v]=[x,y]]=[...fingers.values()]
  const rect=atlas.getBoundingClientRect()
  return [(x+u)/2-rect.left,(y+v)/2-rect.top,Math.hypot(x-u,y-v)]
}
atlas.onpointerdown=e=>{
  atlas.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,[e.clientX,e.clientY])
  start=[e.clientX,e.clientY]
  dismissMenus()
  cancelAnimationFrame(frame)
  hit=fingers.size===1?schools[e.target.closest('[data-id]')?.dataset.id]:null
  if(!hit&&fingers.size===1){
    let nearest=e.pointerType==='touch'?20:8
    for(const s of items){
      const [x,y]=project(s.lon,s.lat)
      const distance=Math.hypot(width/2+dx+(x-864)*zoom*unit-e.clientX,height/2+21+dy+(y-472)*zoom*unit-e.clientY)
      if(distance<nearest){nearest=distance;hit=s}
    }
  }
}
atlas.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return
  const [x,y,d]=gesture()
  fingers.set(e.pointerId,[e.clientX,e.clientY])
  const [u,v,h]=gesture()
  if(Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)hit=null
  dx+=u-x;dy+=v-y
  scaleTo(d?zoom*h/d:zoom,u,v)
}
atlas.onpointerup=atlas.onpointercancel=e=>{
  fingers.delete(e.pointerId)
  if(hit&&e.type==='pointerup'){
    choose(hit)
  }
  hit=null
}
atlas.onkeydown=e=>{
  if(e.key==='+')$('plus').click()
  if(e.key==='-')$('minus').click()
  if(e.key==='Home')reset()
  if(e.key==='Enter'&&selected)choose(selected)
}

$('expand').onclick=async()=>{
  if(document.fullscreenElement)await document.exitFullscreen()
  else if($('explore').requestFullscreen)await $('explore').requestFullscreen()
}
if(!document.fullscreenEnabled)$('expand').hidden=true
new ResizeObserver(()=>{
  draw()
  if(!$('panel').hidden)focusCampus(selected)
}).observe(atlas)
document.fonts.ready.then(draw)
