const resources = [
  [
    [
      "Graduate School and College",
      "https://sites.google.com/view/aumainlibraryassistance"
    ],
    [
      "High School",
      "https://sites.google.com/view/aumainlibraryhighschoollibrary"
    ],
    [
      "Elementary",
      "https://sites.google.com/view/auelementarylibrary/home"
    ],
    [
      "All AU campuses",
      "https://sites.google.com/arellano.edu.ph/aulibraries"
    ]
  ],
  [
    [
      "Gale In Context: Student",
      "https://link.gale.com/apps/menu?u=arellano"
    ],
    [
      "3G E-Learning",
      "https://3gsmartlibrary.com/Default.aspx"
    ],
    [
      "Curiosity Stream",
      "https://curiositystream.com/"
    ],
    [
      "BSP Knowledge Resource Network",
      "https://sites.google.com/view/aumainlibrarybspkrn/home"
    ],
    [
      "All e-resources",
      "https://sites.google.com/view/aumainlibraryeresources/list-of-eresources"
    ]
  ],
  [
    [
      "Newly acquired books",
      "https://sites.google.com/view/aumainlibrarynewbooks/list-of-newbooks-per-program"
    ],
    [
      "Guidelines and services",
      "https://sites.google.com/view/aumainlibraryonlineguidelines/online-library-guidelines-services"
    ],
    [
      "Online service guides",
      "https://sites.google.com/view/aumainlibrarystepbysteponline/home"
    ],
    [
      "Registration form",
      "https://docs.google.com/forms/d/e/1FAIpQLSet6pIh6HFRJJUQHiA13-fphd-T6ISC8538dfRmi1hxAHaaZA/closedform"
    ],
    [
      "Request form",
      "https://sites.google.com/arellano.edu.ph/aumainlibraryrequestform"
    ]
  ],
  [
    [
      "Library outreach program",
      "https://sites.google.com/arellano.edu.ph/librarycommunityprogram"
    ],
    [
      "About us",
      "https://sites.google.com/view/aumainlibraryaboutus/home"
    ],
    [
      "Feedback form",
      "https://sites.google.com/view/aumainlibraryfeedbackform/home"
    ]
  ]
]
const mission = [
  "As specified in Constitution and Bylaws of the Arellano Alumni Association, its purpose is to promote the welfare of Arellano University by: ASPO will provide dynamic, pro-active, and responsive programs and services that will intensify and revitalized involvement of the AU ALUMNI community in University and community undertaking and to sustain strategic industry partnership for employments opportunities of Arellano Graduates. \n\nInspire Alumni to maintain a lifelong connection with their Alma Mater.",
  "To enhance the involvement of the University’s alumni in supporting the vision, mission and goals of the University as it represents the interests of AU graduates worldwide. \n\nThus, ASPO is further committed to keeping the alumni informed, involved, and invested in the alumni community and the future of Arellano University.",
  "The Alumni Services and Placement Office (ASPO) shall be an engaging and mutually beneficial lifetime link between Arellano University and its community of alumni."
]
const objectives = [
  "Nurture relationships with current and future alumni and engage them in the life of the University",
  "Communicate strategically with graduates to create and enhance affinity with the campus",
  "Showcase our graduates to increase pride among alumni, students, and faculty/staff",
  "Ensure the quality of the future alumni by continuing to assist the University in identifying and recruiting future students",
  "Intensify current sources of revenue for, and contributions to, the Alumni Services and Placement Office; and increase the number of sources",
  "Expand opportunities for alumni involvement"
]

// These values are the OPAC's form protocol, including spelling and spaces.
const libraries = ['JS','AB','AM','EE','JAS','JR','PL'].flatMap(code =>
  (['AM','EE'].includes(code) ? ['HS','Elem'] : ['College','HS','Elem']).map(level => `${code} ${level} Library`))
const materials = ['All materials','Academic researches','Archives','Articles','Audio recording','Books','Cases and jurisprudence','Electronic resources','Literature index','Museum','Serials','Special materials','Vertical files','Video recording','Web site']
const resourceTitles = ['Campus libraries','E-resources','Library services','About the library']
const resourceIcons = [
  'M1 8L12 2l11 6H1M4 11v9m8-9v9m8-9v9M1 22h22',
  'M12 5Q7 2 2 4v16q5-2 10 1 5-3 10-1V4Q17 2 12 5v16',
  'M4 2h16v20H4zM7 7h10M7 11h10M7 15h6',
  'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 10v7m0-11v2'
]
function libraryPage(){
  const options = list => map(list,item=>`<option>${item}</option>`)
  return `<div class="catalog">
    <div class="catalogHero">${link('home','Home')}　/　Library
      <h1>Information Technology Resource Center</h1>
      Find books, articles, research papers and more across Arellano University libraries.
    </div>
    <form role="search" aria-label="Library catalog" action="https://arellanolibrary.com/Search_Results_EasySearch.asp" method="post">
      <div class="catalogQuery">
        <select aria-label="Search field" name="Field"><option value="Any fields">All fields</option>${options(['Title','Author','Subject','Call number'])}</select>
        <input type="search" required pattern=".*\\S.*" name="Keyword1" aria-label="Catalog search terms" placeholder="Enter a title, author, subject or call number">
      </div>
      <input type="hidden" name="SearchBool" value="All words">
      <button type="submit">${lens} Search</button>
      <label>Library<select name="library">${options(libraries)}</select></label>
      <label>Material type<select name="mtype">${options(materials)}</select></label>
    </form>
    <h2 class="serviceHeading">Library resources</h2>
    <div class="resourceGrid">${map(resources,(rows,i)=>`<section>
      ${icon(resourceIcons[i])}<h3>${resourceTitles[i]}</h3>
      ${map(rows,([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`)}
    </section>`)}</div>
  </div>`
}

const alumniTabs = ['About','Guiding statements','Objectives']
function alumniPage(){
  return `<div class="alumni">
    <div class="officeHero">
      <div>${seal}${photo('alumni7','Arellano Chiefs')}</div>
      <h1>About the Alumni Office</h1>Alumni Services and Placement Office<small>ALUMNI</small>
    </div>
    <div class="officeBody">
      <div class="officeTabs" role="tablist" aria-label="Alumni office" aria-orientation="vertical">
        ${map(alumniTabs,(label,i)=>`<button role="tab" id="office${i}" aria-controls="panel${i}">${label}</button>`)}
      </div>
      <div role="tabpanel" id="panel0" aria-labelledby="office0">
        <div class="statements">${map(['Purpose','Mission','Vision'],(label,i)=>`<section><h3>${label}</h3>${mission[i]}</section>`)}</div>
        <div class="team"><h2 class="serviceHeading">Our team</h2>
          <div>${map(Array.from({length:7}),(_,i)=>`<figure>${photo('alumni'+i)}
            <figcaption><b>${['MS. SONIA M. DIGNADICE','MS. TRICIA E. ABAD'][i]||''}</b>
            ${i?'Administrative Staff':'Director, Alumni Services and Placement Officer'}</figcaption></figure>`)}</div>
          <section><div><h2>Contact us</h2>Arellano University Alumni Services Department<br>2600 Legarda St, Sampaloc, Manila 1008<br>Tel: (02) 734-7371 local 211</div>
          <div><a href="mailto:aualumni@arellano.edu.ph">aualumni@arellano.edu.ph</a>
          <a href="https://www.facebook.com/AUAlumniServices/">Facebook: AU Office of Alumni Services</a></div></section>
        </div>
      </div>
      <div role="tabpanel" id="panel1" aria-labelledby="office1" hidden>
        <p>The Alumni Services and Placement Office (ASPO) administers key programs for students and alumni of the university. Its priorities include providing programs and facilities for students and alumni, sharing current information about Arellano University alumni organizations, and coordinating services that support university initiatives for alumni welfare and the independent activities of alumni groups and their organizations.</p>
        <section><h2>Mantra</h2>${map(['Tracer','Respect','Accountability','Community Extension Service','Engagement','Reconnect'],s=>`<p><b>${s[0]}</b> - ${s}</p>`)}</section>
      </div>
      <div role="tabpanel" id="panel2" aria-labelledby="office2" hidden>
        <h2 class="serviceHeading">Objectives</h2><ul>${map(objectives,s=>`<li>${s}</li>`)}</ul>
      </div>
    </div>
  </div>`
}

function setupAlumni(){
  const tabs = [...main.querySelectorAll('[role=tab]')]
  function activate(index){
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',i===index)
      tab.tabIndex = i===index ? 0 : -1
      document.getElementById('panel'+i).hidden = i!==index
    })
  }
  tabs.forEach((tab,i)=>{
    tab.onclick = tab.onfocus = ()=>activate(i)
    tab.onpointermove = e=>{if(e.pointerType==='mouse') activate(i)}
    tab.onkeydown = e=>{
      const next = {ArrowDown:(i+1)%3,ArrowUp:(i+2)%3,Home:0,End:2}[e.key]
      if(next===undefined)return
      e.preventDefault()
      tabs[next].focus()
    }
  })
  activate(0)
}
