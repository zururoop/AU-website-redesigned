const fields = ['All','Health Sciences','Business and Technology','Arts and Public Service']
const lines = text => text.split(/[\n\u2028]+/).map(x=>x.trim()).filter(Boolean)
const items = (rows,tag='ul')=>`<${tag}>${map(rows,t=>`<li>${t}</li>`)}</${tag}>`
const studyPhoto = (name, alt = "") => `<img src="assets/${name}.jpg" alt="${alt}">`
const inquiry = link('contact','Inquire Now','btn inquiry')
const contactLink = link('contact','Contact us at','arrow')
const schoolContact = `<div class="schoolContact">Questions about admission or program availability? ${contactLink}</div>`

function choices(labels,views,style='schoolTabs'){
 return `<div class="choiceGroup"><div class="${style}">${map(labels,(label,i)=>
  `<button aria-pressed="${i===0}">${label}</button>`)}</div>
  ${map(views,(html,i)=>`<div class="choiceView" ${i?'hidden':''}>${html}</div>`)}</div>`
}

function setupAcademics(){
 main.querySelectorAll('.choiceGroup').forEach(group=>{
  const buttons=[...group.firstElementChild.children]
  const views=[...group.children].slice(1)
  buttons.forEach((button,index)=>button.onclick=()=>{
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
   views.forEach((v,i)=>v.hidden=i!==index)
  })
 })
}

function degreeList(){
 const cards=degrees.map(({name,locations},i)=>{
  const prefix=name.match(/^Bachelor of(?: (?:Arts|Science) in)?/)[0]
  return link('47?program='+i,`<small>${prefix}</small><b>${name.slice(prefix.length)}</b>
   <em>Offered at</em><span class="campuses">${locations.join('<br>')}</span>`,'programCard')
 })
 return box(h(title(47))+p(school.intro))+choices(fields,
  [cards,cards.slice(0,6),cards.slice(6,14),cards.slice(14)].map(group=>`<div class="programGrid">${group.join('')}</div>`),'filters')
}

function offered(rows){
 const levels=rows.some(row=>row[1])
 return `<table class="offered"><thead><tr><th>Offered at</th>${levels?'<th>Accreditation Level</th>':''}</tr></thead>
 <tbody>${map(rows,([campus,level])=>`<tr><td>${campus}</td>${levels?`<td>${level}</td>`:''}</tr>`)}</tbody></table>`
}

function goalList(text,image){
 const rows=lines(text)
 if(rows.length===1)return p(text)
 if(image===8||image===11){
  const sub=rows.splice(1,image===8?4:10)
  rows[0]+=items(sub,'ol')
 }
 return items(rows,[8,11,17,24,25].includes(image)?'ol':'ul')
}

function degreePage(d){
 const intro=link(47,'←　Undergraduate Programs','backLink')+h(d.name)+studyPhoto('study'+d.image)
 const [lead,body]=d.goals.length===2?d.goals:['',d.goals[0]]
 const goals=body?box(rule(d.image===26?'Goal and Objectives':'Goals and objectives')+
  (lead?`<p class="lead">${lead}</p>`:'')+goalList(body,d.image)):''
 if(d.options){
  const majors=choices(d.options.map(o=>o.label),d.options.map(o=>rule(o.title)+p(o.text)+offered(o.camp)),'majorTabs')
  return box(intro)+`<section class="box majors"><b>${d.heading}</b>${majors}</section>`+goals+inquiry
 }
 return box(intro+rule('Program overview')+p(d.overview)+inquiry)+goals+box(offered(d.camp))
}

function basicEducation(senior){
 const {requirements:r,senior:s,tracks}=school
 const rows=senior?[[s[0],s.slice(1,-1).map(t=>t.replace(/^•\s*/,''))]]:
  [0,2,4].map(i=>[r[i],lines(r[i+1])])
 const requirements=`<table class="requirements"><thead><tr><th>LEVEL</th><th>REQUIREMENTS</th></tr></thead>
 <tbody>${map(rows,([level,req])=>`<tr><th>${level}</th><td>${items(req)}</td></tr>`)}</tbody></table>
 <p class="schoolNote">${senior?s.at(-1):r.at(-1)}</p>`
 const labels=senior?['Academic','Arts and Design','Sports','Technical-Vocational']:['Elementary','Junior High School']
 const trackPhotos=[
  ['study4','Students reading in the library'],
  ['track1','Two students performing in front of their classmates'],
  ['track2','Basketball players competing in the gym'],
  ['track3','Culinary students preparing food in a training kitchen']
 ]
 const views=senior?[school.shs,...tracks.slice(1)]:[school.elementary,tracks[0]]
 return box(h(title(senior?44:39))+choices(labels,views.map(([heading,description,sub,...points],i)=>
  `<div class="basicSchool${i===1?' framedPhoto':senior?' seniorTrack':''}"><h4>${heading}</h4>${senior?studyPhoto(...trackPhotos[i]):i?studyPhoto('junior-high','Students gathered at an Arellano University campus event'):studyPhoto('study0')}
  ${p(description)}<b>${sub}</b>${items(points)}
  ${!senior&&i?link(17,'View admission requirements →'):requirements}
  ${senior?'':link(school.enroll,'Enroll Now','btn enroll')}${schoolContact}</div>`)))
}

function pathwayRows(title,rows){
 return `<section class="pathRows"><h4>${title}</h4>${map(rows,([key,name,body])=>
  `<div><b>${key}</b><div><b>${name}</b>${Array.isArray(body)?items(body):p(body)}</div></div>`)}</section>`
}

function internationalTabs(){
 const sections=data=>map(Object.entries(data),([title,rows])=>pathwayRows(title,rows))
 const timeline=map(school.history,([year,event,body])=>
  `<div><dt>${year}</dt><dd><strong>${event}</strong>${p(body)}</dd></div>`)
 const team=map(school.team,([name,role,phone,email],i)=>
  `<address>${studyPhoto('ip-team-'+i)}<b>${name}</b>${role}<br>${phone}<br><a href="mailto:${email}">${email}</a></address>`)
 return [sections(school.internationalPrograms),sections(school.enrollment),
  `<section class="ipMore">
   <h4>History of International Programs Division</h4>
   <dl class="ipTimeline">${timeline}</dl>
   ${map(school.purpose,([label,description])=>`<h3>${label}</h3>${p(description)}`)}
   <h3>Team</h3><div class="ipTeam">${team}</div>
  </section>`]
}

function officeAddress(text,heading){
 const content=lines(text)
 const name=heading||content.shift()
 const body=content.join('<br>').replace(/[\w.]+@arellano\.edu\.ph/g,email=>`<a href="mailto:${email}">${email}</a>`)
 return `<address><b>${name}</b>${body}</address>`
}

function equivalencyTabs(labels){
 const [courses,qualifications,requirements]=school.eteeap
 return [courses,qualifications].map((rows,i)=>`<h4>${labels[i+1]}</h4>${items(rows)}`).concat(
  `<div class="documentList">${map(requirements,([title,docs])=>`<section><h4>${title}</h4>${items(docs)}</section>`)}</div>`)
}

function pathways(id){
 const [intro,motto,detail,programs,office,nursing]=school.international
 const a=D[41],ete=id===41
 const labels=ete?['About','Course Offerings','Qualifications','Requirements']:['About','Programs','Enrollment Procedures','More']
 const about=ete?`<h4>ETEEAP</h4>${p(a[6])}${studyPhoto('study2')}<h4>VISION</h4>${p(a[8])}<h4>MISSION</h4>${p(a[10])}
 <b>${a[11]}</b><div class="industries">${items(lines(a[12]))}${items(lines(a[13]))}</div>`:
 `<h4>International Programs</h4>${p(intro)}<div class="globalPhoto">${studyPhoto('study3')}<strong>${motto}</strong></div>
 ${p(detail)}<b>Program Offerings</b>${items(lines(programs))}<h4 class="partnersTitle">PARTNERS</h4>${'<div class="partnerLogos">'+map([0,1,6,2,3,4,5],i=>studyPhoto('partner'+i))+'</div>'}`
 const more=ete?equivalencyTabs(labels):internationalTabs()
 const offices=ete?officeAddress(a[14],'ETEEAP'):officeAddress(office)+officeAddress(nursing)
 return box(h(ete?a[0]:title(id))+choices(labels,[about,...more])+`<div class="schoolOffice">${contactLink}${offices}</div>`)

}

function graduateDirectory(key){
 const programs=graduateSchools.flatMap(school=>school.programs.map(program=>({...program,school})))
 const selected=/^\d+$/.test(key)&&programs[key]
 if(selected){
  const {degree,name,overview,school}=selected
  const heading=degree.endsWith(' in')?degree+' '+name:degree+' — '+name
  return box(link(40,'<span>Graduate School</span>','arrow backLink')+h(heading)+
   rule('Program overview')+p(overview)+inquiry)+
   box(rule(school.label+' goals and objectives')+items(school.goals,'ol'))
 }
 const cards=programs.map(({degree,name,school},i)=>link('40?program='+i,
  `<small>${degree}</small><b>${name}</b><em>School</em>${school.label}`,'programCard graduateCard'))
 const groups=[null,...graduateSchools]
 return box(h(title(40))+p(school.intro))+
  choices(groups.map(group=>group?.label||'All'),groups.map(group=>
   `<div class="programGrid">${cards.filter((_,i)=>!group||programs[i].school===group).join('')}</div>`),'filters')+
  link('https://www.arellano.edu.ph/graduate-school/','Graduate School website','arrow')
}

function academics(id,query){
 const key=new URLSearchParams(query).get('program')
 if(id===47)return /^\d+$/.test(key)&&degrees[key]?degreePage(degrees[key]):degreeList()
 if(id===39||id===44)return basicEducation(id===44)
 if(id===40)return graduateDirectory(key)
 return pathways(id)
}
