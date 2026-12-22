const library='library',lms='https://www.arellanolms.com/',fb='https://www.facebook.com/'
const contacts=[
['Manila • Main','Juan Sumulong Campus','2600 Legarda St., Sampaloc','8-734-7371 to 79','ArellanoUniversityOfficial'],
['Pasig','Andres Bonifacio Campus','Pag-asa St., Caniogan','8-404-1644 | 8-641-4203 | 8-579-7295 | 8-579-7296','A.BonifacioCampus'],
['Pasay','Apolinario Mabini Campus','Taft Ave. corner Menlo St.','8-524-2850','A.MabiniCampus'],
['Malabon','Elisa Esguerra Campus','Gen. Luna corner Esguerra St., Bayan-Bayanan','8-932-5209','ElisaEsguerraCampus'],
['Pasay','Jose Abad Santos Campus','3058 Taft Ave.','8-831-8077 | 8-804-0974 | 8-832-5525','aujoseabadsantos'],
['Malabon','Jose Rizal Campus','Gov. Pascual Ave.','8-921-2744 | 8-281-0025 | 8-579-7289 | 8-921-0386','aujoserizal'],
['Mandaluyong','Plaridel Campus','53 Gen. Kalentong St.','8-532-7741 | 8-531-4388','PlaridelCampus'],
['Pasay','School of Law','Taft Ave. corner Menlo St.','8404-3089 to 93']]
const seal=photo('seal'),apply=link(16,'Apply Now','btn')
const icon=d=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`
const lens=icon('M18 11a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5')
const main=document.querySelector('main')
document.querySelector('footer').innerHTML=`<div class="three"><div>University${link(9,'About AU')}${link(13,'Alumni')}${link(31,'Industry partnerships')}</div><div>Students${link(16,'Admissions')}${link(library,'Online Library')}${link(lms,'AU LMS')}</div><div>Resources${link('news','University news')}${link('contact','Contact us')}</div></div>${link('home','ARELLANO UNIVERSITY'+seal,'crest')}<small>Copyright © 2026 Arellano University</small><div class="social">${link(fb+contacts[0][4],'<img src="assets/facebook.svg" alt="Facebook">')}${link('https://www.youtube.com/@ArellanoUniversityOfficial','<img src="assets/youtube.svg" alt="YouTube">')}${link('https://x.com/arellano_u','<img src="assets/x.svg" alt="X">')}</div>`
let slide=0
function cards(start=0,count=12){
 return map(stories.slice(start,start+count),([category,date,name],i)=>link('story'+(i+start+1),photo('n'+(i+start+1))+`<span><small>${category}</small><time>${count===4?date.replace(/(\w{3})\w+/,'$1'):date}</time><b>${name}</b></span>`,'story'))
}
function contactPage(){return `<section id="contact">${h('Contact Us At:')}<div class="three">${map(contacts,([city,name,addr,tel,path])=>box(`<small>${city}</small><b>${name}</b>${p(addr)}${tel.split(' | ').map(n=>`<a href="tel:+632${n.split(' ')[0].replaceAll('-','')}">${n}</a>`).join(' | ')}${path?link(fb+path,'<span aria-label="'+name+' Facebook">f</span>','fb'):''}`))}</div></section>`}
function home(){
 const programs=['Discover our elementary and junior high programs, and find a senior high school strand based on your passion and strengths.','Build your foundation with an undergraduate degree or take the next step through graduate study.','Learn about international education options and how prior work experience can accelerate your degree.']
 return `<section class="hero"><h1>Home of the<br><em>Arellano Chiefs</em></h1><p>Committed to equitable learning, academic excellence, and preparing students to lead in their fields.</p>${apply} ${link(16,'View Admissions Guide')}</section>
 <div class="quick"><small>QUICK ACCESS</small>${link(library,icon('M2 2h4v20H2zM6 2h4v20H6zM10 3l4-1 7 18-4 2z')+'Online Library')}${link(lms,icon('M4 2h16v20H4zM4 17h16M8 14q4-8 8 0M14 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0')+'AU Learning Management System')}</div>
 <section class="study mark">${h('Explore Our Academic Programs')}<div class="three">${map(['Basic education','Higher education','Other study options'],(name,i)=>`<article>${photo('p'+i)}<div><strong>${name}</strong>${p(programs[i])}${map([i*2,i*2+1],j=>link(groups.academics[j+1],levels[j],'arrow'))}</div></article>`)}</div></section>
 <section class="ann">${h('Announcements')}<div>${map([['ADMISSIONS','Enrollment is open for S.Y. 2026-2027','Check the steps for your first term or your return to AU.',3,'Enrollment steps'],['SHS NEWS','DepEd vouchers accepted','Ask your campus about eligibility and fees for Grades 11 and 12.','contact','Campus contacts']],([cat,t,s,id,a])=>`<div><small>${cat}</small><b>${t}</b>${p(s)}${link(id,a,'arrow')}</div>`)}</div></section>
 <section class="high">${h('News Highlights')}<div class="four" aria-live="polite">${cards(slide*4,4)}</div><div class="pager"><b>0${slide+1} / 03</b><progress max="3" value="${slide+1}"></progress><button aria-label="Previous page" onclick="turn(-1)">←</button><button aria-label="Next page" onclick="turn(1)">→</button></div>${link('news','All university news','arrow')}</section>
 ${contactPage()}
 <section class="cta">${seal}<small>ENROLLMENT</small>${h('Already decided to become a Chief?')}${apply}</section>`
}
function turn(n){
 slide=(slide+n+3)%3
 const grid=document.querySelector('.four')
 grid.innerHTML=cards(slide*4,4)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)grid.animate([{opacity:.1},{opacity:1}],{duration:200,easing:'ease-out'})
 document.querySelector('.pager b').textContent='0'+(slide+1)+' / 03'
 document.querySelector('progress').value=slide+1
}
function article(i){
 let [,date,name,author,body]=stories[i-1]
 return `<h1 class="banner mark">${name}</h1><div class="by">${author}</div><section class="read">${link('news','←　News')}<article>${photo('n'+i,name)}<h4>${date}</h4>${articleText(body)}</article></section>`
}
function search(){
 return `<section class="find mark">${h('Search')}<form>${lens}<input aria-label="Search the university" type="search" placeholder="What are you looking for? (e.g., courses, admissions, scholarships)"><button class="btn">Search</button></form></section><div class="layout"><aside>Quick links${link(16,'> Admissions')}${link(library,'> Online library')}${link('news','> University news')}</aside><div id="results" aria-live="polite"></div></div>`
}
function results(q){
 let terms=q.toLowerCase().trim().split(/\s+/).map(v=>v.replace(/s$/,''))
 let entries=[[library,'Online Library','catalog books research '+resources.flat(2).join(' ')],[16,'Admissions','enroll apply'],[29,'Programs Offered','courses '+courses.flat().join(' ')],[9,'About AU','logo'],[31,'Industry Partnerships',''],['contact','Campus contacts',contacts.flat().join(' ')],[lms,'AU Learning Management System','lms'],['news','University news','updates'],...[1,5,3,6,38,14,17,10,12,11,34,36,37,35,32,30,13,...groups.academics.slice(1)].map(i=>[i,title(i),D[i]?.flat().join(' ')||'']),...degrees.map((d,i)=>['47?program='+i,d.name,d.locations.join(' ')]),...stories.map((s,i)=>['story'+(i+1),s[2],s.flat().join(' ')])]
 let found=entries.filter(([,name,s])=>terms.every(t=>(name+' '+s).toLowerCase().includes(t)))
 document.querySelector('#results').innerHTML=!q.trim()?'':found.length?map(found,([id,name])=>link(id,name,'arrow')):'No matches found. Try a program, campus or topic.'
}
function render(){
 let [key,query]=location.hash.slice(1).split('?'),id=Number(key)
 let group=Object.keys(groups).find(k=>groups[k].includes(id)),g=groups[group],story=/^story([1-9]|1[012])$/.test(key),news=story||key==='news'
 let active=news?'news':group||(!key||key==='home'?'home':'')
 document.querySelector('header').innerHTML=`${link('home',seal+'ARELLANO UNIVERSITY','brand')}<button aria-label="Menu" aria-expanded="false" onclick="this.setAttribute('aria-expanded',this.nextElementSibling.classList.toggle('show'))">☰</button><nav>${map([['home','Home','home'],[16,'Admissions','admission'],[39,'Academics','academics'],['news','News','news'],[9,'About AU','about']],([url,t,k])=>link(url,t,k===active?'active':''))}</nav><a href="#search" aria-label="Search" class="lens">${lens}</a>`
 main.className=group||(news?'news':key==='search'?'search':'')
 main.innerHTML=key==='contact'?contactPage():g?`<h1 class="banner mark">${g[0]}${[39,44,40].includes(id)?'<small>'+title(id)+'</small>':''}</h1><div class="layout"><aside>${map(g.slice(1),j=>link(j,title(j),id===j?'selected':''))}</aside><div class="copy">${group==='academics'?academics(id,query):content(id)}</div></div>`:id===13?alumniPage():['library','libraryy'].includes(key.toLowerCase())?libraryPage():story?article(+key.slice(5)):news?'<h1 class="banner">All News and Updates</h1><section class="archive">Shows 12 stories<div>'+cards()+'</div></section>':key==='search'?search():home()
 if(group==='academics')setupAcademics()
 if(id===13)setupAlumni()
 document.querySelectorAll("footer a").forEach(a=>{if(a.hash&&(a.hash===location.hash||a.hash==="#library"&&main.querySelector(".catalog")))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})
 document.title=([40,47].includes(id)?main.querySelector('h2').textContent:g?title(id):main.querySelector('h1,h2')?.innerText.replace(/\n/g,' '))+' | Arellano University'
 if(key==='search'){
 let input=document.querySelector('input')
 input.value=new URLSearchParams(query).get('q')||''
 input.oninput=()=>results(input.value)
 input.form.onsubmit=e=>{e.preventDefault();location.hash='search?'+new URLSearchParams({q:input.value})}
 input.focus();results(input.value)
 }
 scrollTo(0,0)
}
window.onhashchange=render
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){e.preventDefault();render()}})
render()

