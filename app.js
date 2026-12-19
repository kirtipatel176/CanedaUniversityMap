const missing='Not officially confirmed'
const areas={metro:'Metropolitan cities',rural:'Rural program cities',atlantic:'Atlantic provinces',other:'Other regional cities'}
const months=['January','February','May','September','Fall']
function money(cad){
  if(!cad)return null
  return 'CAD '+cad.toLocaleString('en-CA',{maximumFractionDigits:2})+' · ₹'+Math.round(cad/.01563).toLocaleString('en-IN')
}
function section(title,rows,note=''){
  const body=rows.map(([key,value])=>`<dt>${key}</dt><dd class="${value?'':'unknown'}">${value||missing}</dd>`).join('')
  return `<section><h2>${title}</h2><dl>${body}</dl>${note?'<p>'+note+'</p>':''}</section>`
}
function profile(s){
  const {id,province:p,city,name,domain}=s
  const province=boundaries[p][0]
  const [program,url,english]=records[id]
  const [duration,academic,format,coop]=admission[id]||[]
  const [ielts,band,pte,each,scope]=scores[id]||[]
  const terms=intakes[id]||{}
  const [annual,total,feeNote]=tuition[id]||[]
  const [low,high,budgetNote,budgetUrl]=livingCosts[city]||[]
  const localCost=high?money(low)+' to '+money(high):money(low)
  const [stream,job,experience,occupations,crs,selection]=pathways[p]
  const quebec=p==='QC'
  const atlantic=s.area==='atlantic'
  const list=months.filter(m=>m!=='Fall'||terms.Fall)
  const termRows=list.map(m=>{
    const [status,end]=terms[m]||[]
    const expired=end&&new Date().toISOString().slice(0,10)>end
    return [m+' 2027',expired?'Deadline passed':status]
  })
  const deadlines=Object.entries(terms).filter(([,v])=>v[1]).map(([month,[,date]])=>
    month+' · '+new Date(date+'T12:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',dateStyle:'medium'}))
  const sourceRows=[
    ['University website','https://'+domain+'/'],
    [program?'Master’s program':'University admissions and programs',url],
    ['English requirements',english],
    ['Application deadlines',deadlineSources[id]||((Object.keys(terms).length||intakeNotes[id])?url:null)],
    ['Additional program requirements',additionalSources[id]],
    ['Express Entry language tests','https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html'],
    ['Tuition and fees',feeSources[id]],
    ['Local living budget',budgetUrl],
    ['Campus location · approximate','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name+', '+city+', Canada')],
    ['World ranking · EduRank 2026',sources.rank],
    ['DLI directory · IRCC',sources.dli],['PGWP requirements · IRCC',sources.pgwp],
    ['Provincial immigration',provincialSites[p]],
    [quebec?'Quebec financial requirements':'Provincial requirements',streamSources[p]],
    ['Ontario stream closures',p==='ON'?sources.ontario:null],
    ['Provincial nomination · IRCC',sources.pnp],['Rural communities · IRCC',sources.rural],
    ['Atlantic Immigration Program · IRCC',atlantic?sources.atlantic:null],
    ['Living funds · IRCC',quebec?null:sources.living],['Exchange rate · Bank of Canada',sources.fx]
  ]
  $('name').textContent=name
  $('location').textContent=city+', '+province+', Canada'
  $('details').innerHTML=[
    section('University information',[
      ['World ranking',s.rank?'#'+s.rank:null],['Ranking provider',s.rank?'EduRank 2026':null],
      ['University type',s.type],['Province',province],['City',city],['DLI number',s.dli],
      ['PGWP eligibility','Program-specific · '+missing]
    ],'Campus pins are approximate. Master’s graduates have no PGWP field-of-study requirement. Other eligibility conditions still apply.'),
    section('Master’s admission',[
      ['Program',program],['Duration',duration],['Academic requirement',academic],['Course type',format],['Co-op',coop]
    ],program?'':'No master’s program verified for this campus. Check the university’s current offerings.'),
    section('English requirements',[
      ['PTE Academic',pte||each?'Accepted':null],['Overall score',pte],['Minimum each',each],
      ['IELTS Academic',ielts?'Accepted':null],['Overall band',ielts?.toFixed(1)],
      ['Minimum each',typeof band==='number'?band.toFixed(1):band]
    ],(scores[id]?(scope?scope+' requirements. ':'Graduate school minimums. Individual programs may require higher scores. '):'')+'For university admission only. Express Entry uses approved tests such as PTE Core or IELTS General Training.'),
    section('Available intakes',[...termRows,['Application deadline',deadlines.join('<br>')]],
      'International applicants · status checked 19 Dec 2026. '+(terms.Fall?'Fall is shown as published. The start month needs confirmation. ':'')+(intakeNotes[id]||'')),
    section('Tuition fees',[
      ['Annual fees',money(annual)],['Total program fees',money(total)],['Monthly living cost',localCost],
      ['Monthly funds benchmark',money(quebec?24617/12:1954)]
    ],(feeNote?feeNote+' ':'')+(budgetNote?'Living estimate from '+budgetNote+'. ':'')+'Ancillary fees are extra unless included above. The benchmark divides the 2026 single-student financial requirement by 12. Actual city costs vary. INR estimates use CAD 0.01563 per rupee on 18 Dec 2026.'),
    section('Regional and PR benefits',[
      ['Rural community',s.area==='rural'?'Yes · IRCC community':'Outside listed cities'],
      ['Atlantic program',atlantic?'Covered province':'Outside Atlantic Canada'],
      ['Regional study points',null],['Regional job points',null],
      ['Provincial nomination',quebec?'No PNP':'Conditional'],
      ['Express Entry +600',quebec?'Unavailable through Quebec':stream&&p!=='ON'?'Conditional':null]
    ],(atlantic?'A designated employer offer and provincial endorsement are required. ':s.area==='rural'?'A designated employer offer and community recommendation are required. ':'')+'Regional eligibility and provincial selection scores do not add to federal CRS. Check current community boundaries and intake.'),
    section('Why 600 points are possible',[
      ['Applicable stream',stream],['Required job offer',job],['Work experience',experience],
      ['Eligible IT occupations',occupations],['Minimum CRS',crs],['Selection requirements',selection]
    ],'Only an approved Express Entry-linked nomination accepted in your federal profile awards 600 additional CRS points. You must qualify for a federal Express Entry program and the provincial stream. Studying here alone earns no nomination.'),
    '<section><h2>Official sources</h2>'+sourceRows.filter(([,href])=>href).map(([title,href])=>
      `<a href="${href}" target="_blank" rel="noopener noreferrer">${title}</a>`).join('')+
      '<small>Last verified · 19 Dec 2026<br>Only published fields shown above were checked. Confirm live intake and eligibility with the source.</small></section>'
  ].join('')
  $('details').scrollTop=0
}

function dismissMenus(){
  $('matches').hidden=true
  $('filters').classList.remove('open')
  $('toggle').setAttribute('aria-expanded','false')
}
function closePanel(){
  $('panel').hidden=true
  $('explore').classList.remove('viewing')
  $('school').value=''
  $('school').classList.remove('chosen')
  draw()
}
function choose(s){
  if(!s)return
  dismissMenus()
  $('query').blur()
  $('query').value=''
  populate()
  selected=s
  $('school').value=String(s.id)
  $('school').classList.add('chosen')
  $('panel').hidden=false
  $('explore').classList.add('viewing')
  profile(s)
  focusCampus(s)
}
$('close').onclick=closePanel
$('toggle').onclick=()=>{
  $('matches').hidden=true
  $('toggle').setAttribute('aria-expanded',String($('filters').classList.toggle('open')))
}
for(const [id,title] of Object.entries(areas))$('area').add(new Option(title,id))
for(const m of months)$('intake').add(new Option(m+' 2027',m))
$('intake').title='Published international intakes without a passed deadline. Fall is listed separately when the start month is unconfirmed.'
for(const [id,label] of [['pte','PTE Academic'],['ielts','IELTS Academic'],['both','Both accepted']])$('test').add(new Option(label,id))
function normalize(s){return s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
function populate(){
  const q=normalize($('query').value)
  const test=$('test').value,term=$('intake').value
  const pool=schools.filter(s=>{
    const score=scores[s.id]||[]
    const pte=score[2]||score[3],ielts=score[0]
    const terms=intakes[s.id]
    return (!$('province').value||s.province===$('province').value)
      &&(!$('area').value||s.area===$('area').value)
      &&(!test||(test==='both'?pte&&ielts:test==='pte'?pte:ielts))
      &&(!term||['Open','Deadline published','Published'].includes(terms?.[term]?.[0])&&
        (!terms[term][1]||new Date().toISOString().slice(0,10)<=terms[term][1]))
  })
  items=pool.filter(s=>normalize([s.name,s.city,s.short,s.province,boundaries[s.province][0]].join(' ')).includes(q))
  $('school').length=1
  for(const s of items.slice().sort((a,b)=>a.name.localeCompare(b.name)))$('school').add(new Option(s.name,s.id))
  $('count').textContent=items.length+(items.length===1?' school':' schools')
  $('empty').hidden=items.length!==0
  $('empty').textContent=term?'No confirmed available intakes match. Some dates remain unverified.':'No matches. Try a broader filter.'
  $('toggle').classList.toggle('on',['province','test','area','intake'].some(id=>$(id).value))
  for(const id of ['province','test','area','intake'])$(id).classList.toggle('chosen',!!$(id).value)
}
function applyFilters(){
  closePanel()
  populate()
  if(!items.includes(selected))selected=null
  if(items.length===1)selected=items[0]
  reset()
}
$('school').onchange=e=>e.target.value?choose(schools[e.target.value]):closePanel()
for(const id of ['province','test','area','intake'])$(id).onchange=applyFilters
$('query').oninput=()=>{
  dismissMenus()
  applyFilters()
  $('matches').hidden=!$('query').value
  $('matches').innerHTML=items.map(s=>`<button data-key="${s.id}">${s.name}<small>${s.city}, ${s.province}</small></button>`).join('')||'<p>No schools match these filters.</p>'
}
$('query').onfocus=()=>{dismissMenus();$('matches').hidden=!$('query').value}
$('query').onkeydown=e=>{
  if(e.key==='Enter'&&items.length)choose(items[0])
  if(e.key==='ArrowDown')$('matches').querySelector('button')?.focus()
}
$('matches').onclick=e=>{
  const button=e.target.closest('button')
  if(button)choose(schools[button.dataset.key])
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!$('matches').hidden||$('filters').classList.contains('open'))dismissMenus()
    else closePanel()
  }
})
let drag
$('handle').onpointerdown=e=>{
  if(!narrow.matches||e.target.closest('button'))return
  drag={start:e.clientY,h:$('panel').offsetHeight}
  $('handle').setPointerCapture(e.pointerId)
}
$('handle').onpointermove=e=>{
  if(!drag)return
  const height=clamp(drag.h+drag.start-e.clientY,120,innerHeight*.82)
  $('panel').style.setProperty('--sheet',height+'px')
  draw()
}
$('handle').onpointerup=$('handle').onpointercancel=()=>{
  if(drag&&selected)focusCampus(selected)
  drag=null
}
populate()
draw()
