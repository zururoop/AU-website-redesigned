const groups={
 admission:['Admission',16,1,5,3,29,6,38,14,17],
 about:['About AU',9,10,12,11,34,36,37,35],
 partners:['Industry Partnerships',31,32,30],
 academics:['Academics',39,44,47,40,41,42]
}
const levels=['Elementary and Junior High School','Senior High School','Undergraduate programs','Graduate school','Degree equivalency (ETEEAP)','International programs']
const labels={3:"Enrollment Procedure",30:'Industry Partnerships for College',31:'About',32:'Industry Partnerships for Senior High School',13:'Alumni'}
groups.academics.slice(1).forEach((id,i)=>labels[id]=levels[i])
const title=id=>labels[id]||D[id][0]
const map=(arr,fn)=>arr.map(fn).join('')
const link=(id,name,cls='')=>id==='library'?`<a aria-disabled="true" title="Library coming soon">${name}</a>`:
 `<a class="${cls}" href="${String(id).startsWith('https')?id:'#'+id}">${cls==="arrow"?"<span>"+name+"</span>":name}</a>`
const photo=(name,alt='')=>`<img src="assets/${name}.png" alt="${alt}">`
const box=s=>`<section class="box">${s}</section>`
const h=s=>`<h2>${s}</h2>`,rule=s=>`<h3>${s}</h3>`,p=s=>`<p>${s}</p>`
const duo=(a,b)=>`<div class="duo"><div>${a}</div><div>${b}</div></div>`
const bullets=s=>'<ul>'+map(s.split('\n').filter(Boolean),v=>'<li>'+v+'</li>')+'</ul>'
const listCard=s=>{let [a,...b]=s.split(/\r?\n/).filter(v=>v.trim());return box('<b>'+a+'</b>'+bullets(b.join('\n')))}
const guide=(label,steps,more)=>`<h4>FOR ${label.toUpperCase()} STUDENTS</h4><div class="steps">${map(steps,listCard)}</div><details><summary>Enrollment Guide for ${label} Students</summary>${p(more)}${link(17,'Student admission requirements →')}</details>`
const pay="Bursar’s Office\nPresent Student Enrollment Form\nPayment of fees",it='I.T. Center\nPrinting of RAF and stamping “OFFICIALLY ENROLLED”\nFill up ID application form\nID picture and signature'
function procedure(){
 return guide('New',['Registrar’s Office\nSubmit credentials\nFill up Student Information Sheet (SIS)\nSecure student number','Dean’s Office\nFill up Student Enrollment Form\nApproval of schedule of subjects\nEncoding and assessment of subjects',pay,it],'Bring your credentials to the Registrar. Use your student number to complete the enrollment form and confirm your schedule with the Dean before paying fees. Keep your stamped RAF.')+
 guide('Old',['Dean’s Office\nFill up Student Enrollment Form\nHave subjects and grades evaluated by enrollment adviser\nGet schedule approval and fee assessment',pay,it],'Review your grades and remaining prerequisites with your adviser before confirming your subjects. Present your approved form at the Bursar’s Office, then visit the I.T. Center.')+
 guide('Foreign',[],D[17][3].split('\n').slice(1).join('\n'))
}
const grad='Doctor of Education\nMaster of Arts in Education\nMaster of Arts in Psychology\nMaster of Arts in Nursing\nMaster in Business Administration'
const courses=[
 [/Graduate/,grad],[/Arts and Sciences/,'Psychology'],[/Criminal/,'Criminology'],[/Accountancy/,'Accountancy'],[/Computer Science/,'Computer Science'],[/Business/,'Business Administration'],[/School of Education/,'Teacher Education'],[/Allied/,'Nursing\nMedical Laboratory Science\nPhysical Therapy\nPharmacy\nRadiologic Technology\nMidwifery'],[/Hospitality/,'Bachelor of Science in Hospitality Management (BSHM)\nBachelor of Science in Tourism Management (BSTM)'],[/BSN|College of Nursing/,'Bachelor of Science in Nursing'],[/International/,D[42][10]],[/ETEEAP/,D[41][6]],[/Basic Education/,'Pre-School · Pre-Kindergarten · Kindergarten\nElementary (Grades 1–6)\nJunior High School (Grades 7–10)\nSenior High School'],[/Senior High/,'GAS · HUMSS · ABM · STEM'],[/Medical Laboratory/,'Medical Laboratory Science'],[/Information Technology/,'Information Technology'],[/Midwifery/,'Midwifery']]
function programs(under=false){
 let result='',campus=0
 for(let i=1;i<D[29].length;){
  let name=D[29][i++],address=D[29][i++],rows=''
  while(i<D[29].length&&!D[29][i].includes('Campus (')){
   let t=D[29][i++]
   if(under&&/Graduate|Basic Education|Senior High|International|ETEEAP/.test(t))continue
   let data=courses.find(([re])=>re.test(t))?.[1]||t
   if(campus===6&&t==='Basic Education')data='Junior High School (Grades 7–10)\nSenior High School'
   rows+=`<details ${rows?'':'open'}><summary>${t}</summary>${bullets(data)}</details>`
  }
  if(rows)result+=`<section class="campus"><div><strong>${name}</strong><small>${address}</small></div>${rows}</section>`
  campus++
 }
 return result
}
function biography(id,a){
 let hist=id===10,start=hist?4:11
 let intro=hist?duo(h(a[0])+rule(a[1])+p(a[2]),photo('history','Early campus')):`<div class="profile">${photo(id===11?'flo':'cay',a[0])}<div>${h(a[0])}<b>${a[1]}</b><dl>${map([2,4,6,8],i=>`<dt>${a[i]}</dt><dd>${a[i+1]}</dd>`)}</dl></div></div>`
 return intro+rule(a[start-1])+map(Array.from({length:9},(_,j)=>start+j*3),i=>`<div class="time"><strong>${a[i]}</strong><div><b>${a[i+1]}</b>${p(a[i+2])}</div></div>`)+(hist?rule(a[31])+duo(...[0,1].map(k=>map(contacts.filter((v,i)=>i<7&&i%2===k),v=>p('<b>'+v[1]+'</b><br>'+v[0])))):'')
}
function partners(id,a){
 if(id===31)return box(h('About')+photo('logos','Industry partners')+p(a[1]))
 if(id===32)return box(h(a[0])+p(a[1])+ '<b>'+a[2]+'</b><h4>'+a[3]+'</h4><table>'+map([4,6,8,10,12,14,16],i=>`<tr><th>${a[i]}</th><td>${a[i+1]}</td></tr>`)+'</table>')+box(h(a[18])+duo('<h4>'+a[19]+'</h4>'+bullets(a[22]),'<h4>'+a[20]+'</h4>'+map([21,23,24,25],i=>listCard(a[i]))))
 let output='',body=h(a[0][2])+p(a[1][2])+p(a[2][2])
 let rows=[]
 function table(){return '<table>'+map(rows,([k,v])=>`<tr><th>${k}</th><td>${v.join('<br>')}</td></tr>`)+'</table>'}
 for(let [x,y,t] of a.slice(3)){
  if(t.includes('Campus')){if(rows.length)output+=box(body+table());rows=[];body='<h4>'+t+'</h4>'}
  else if(x<700)rows.push([t,[]])
  else if(rows.length)rows.at(-1)[1].push(t)
 }
 return output+box(body+table())
}
function content(id){
 let a=D[id],head=h(title(id))
 if([30,31,32].includes(id))return partners(id,a)
 if(id===47)return head+degreeList()+rule("Programs by campus")+programs(true)
 if(id===29)return head+programs()
 if(id===3)return head+procedure()
 if(id===14||id===17)return head+'<div class="cards c'+id+'">'+map(a.slice(1),listCard)+'</div>'
 if([10,11,12].includes(id))return box(biography(id,a))
 if(id===9)return box('<div class="profile">'+photo('seal','University seal')+'<div>'+head+rule(a[1])+p(a[2])+'</div></div>'+rule(a[3])+map([4,8],i=>duo('<strong>'+a[i]+'</strong>'+p(a[i===4?7:10]),'<strong>'+a[i+1]+'</strong>'+p(a[i===4?6:11]))))
 if(id===36)return box(head+duo(rule(a[1])+p(a[3]),rule(a[2])+link('https://www.youtube.com/watch?v=RqwtfKBDv58&amp;list=RDRqwtfKBDv58&amp;start_radio=1',photo('hymn','Listen to the Arellano Hymn'))))
 if(id===37)return box(head+duo(rule(a[1])+p(a[3]),rule(a[2])+p(a[4])))
 if(id===13)return box(head+rule(a[1])+p(a[2]+'\n'+a[5])+p(a[3]+'\n'+a[4])+rule(a[11])+map(a.slice(12),p))
 if(id===40)return box(head+rule('Florentino Cayco Memorial School of Graduate Studies')+bullets(grad)+link(29,'View programs by campus →'))
 if(id===39||id===44||id===41||id===42){
 let parts=id===39?a.slice(3,21):id===44?a.slice(5,26):id===41?a.slice(5,15):[a[6],a[8],a[9],a[10],a[12]]
 return box(head+map(parts.filter(t=>t!=='•'),t=>t.length<25?rule(t):p(t))+link('contact','Campus contacts →'))
 }
 return box(head+map(a.slice(1),(s,j)=>{
 if(id===38&&j%2)return bullets(s)
 if(id===6&&j>=5)return '<div class="chip">• '+s+'</div>'
 return map(s.split(/\n{2,}/).filter(Boolean),t=>(t.length<100||t===t.toUpperCase())&&!t.includes('\n')?rule(t):p(t))
 }))
}


function degreeList(){
 return '<div class="degrees">'+map(degrees,([name,text])=>'<details><summary>'+name+'</summary>'+p(text)+link(17,'Admission requirements →')+'</details>')+'</div>'
}
function articleText(body){
 let out=''
 for(let i=0;i<body.length;i++){
  const t=body[i]
  if(t.startsWith('•')&&body[i+1]?.startsWith('•'))out+=duo(p(t),p(body[++i]))
  else if(t.startsWith('Roll of Successful')||t.startsWith('First-Timer')||/^Arellano University . (Manila|Mandaluyong)$/.test(t))out+='<b>'+t+'</b><br>'
  else out+=p(t)
 }
 return out
}
