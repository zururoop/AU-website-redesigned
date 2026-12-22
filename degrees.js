const degrees = [
  [
    "Bachelor of Science in Nursing",
    "The Bachelor of Science in Nursing program is a four-year program designed to prepare future professional nurses to provide optimum nursing care to individuals, families, and groups in any setting at any stage of the health-illness continuum.\n\nThe program is an Outcomes Based Curriculum where Professional courses are threaded through from first year to 4th year with emphasis on Nursing Concepts with corresponding Related learning Experiences (RLE). It provides an Intensive Nursing Practicum that will refine further the nursing competencies to ensure achievement of BSN program outcomes required of an entry level nurse."
  ],
  [
    "Bachelor of Science in Physical Therapy",
    "The BSPT Program aims to produce physical therapists who are competent to fulfill professional responsibilities in the following areas: patient/client care in various settings for different populations; education of individuals and groups; administration and management of physical therapy programs, institutions and facilities, including private practice and delivery of home health care services; lifelong learning for the development of the profession; health promotion; advocacy for the advancement of the profession; community service and development; and research."
  ],
  [
    "Bachelor of Science in Medical Laboratory Science",
    "Graduates of Bachelor of Science in Medical Technology/Medical Laboratory Science like any other Health Professions Education must be able to apply analytical and critical thinking in clinical laboratory. \n\nAs such, collect samples, prepare specimen for analysis, determine the acceptability of samples with guidelines, perform the test according to standard methods/techniques; demonstrate skills in judgment and decision making to analyze quality control and recognize implausible results and take appropriate actions to maintain accuracy and precision; perform accurately data gathering, processing and encoding into the computer system; observe the principles of data security or patient confidentiality, maintain ethical standards in working with other laboratory and hospital personnel; and possess good communication and human relation skills for effective and healthy interaction with health care professionals."
  ],
  [
    "Bachelor of Science in Pharmacy",
    "The College of Pharmacy offered a multi-faceted four–year program, Bachelor of Science in Pharmacy, as mandated by the Pharmacy Law, is composed of general education courses, core courses, and professional pharmacy courses. The program would provide support to students in order for them to grow and achieve their full potential, acquire technical and practical experience in the various areas of pharmacy practice such as Community, Hospital, Public Health and Regulatory Pharmacy, Manufacturing Pharmacy, and Research, and mold in them the attitude of Competence, Humility, Integrity, Equity, Fortitude, and Stewardship.\n\nThe program aims to provide the country with legally qualified professional pharmacists who are scientifically and morally competent and efficient to deliver the full spectrum of pharmaceutical services required in health care delivery that is consistent with international, moral, and ethical standards of the profession in the areas of community, hospital, pharmaceutical industry, home care, drug information centers, and laboratories."
  ],
  [
    "Bachelor of Science in Radiologic Technology",
    "Radiologic Technology is an auxiliary branch of Radiology that deals with the technical application of radiation in the diagnosis and treatment of diseases. The technological advancements since the discovery of x-rays have been overwhelming that imaging evolves into one of the most needed in the diagnosis and treatment of diseases areas such as Computed Tomography (CT), Ultrasonography, Magnetic Resonance Imaging (MRI), Interventional Radiology, Mammography, Radiotherapy among others.\n\nBachelor of Science in Radiologic Technology is a four-year degree program that involves didactic and clinical competency training in the different aspects of imaging sciences for the main purpose of producing quality output for the diagnosis and treatment of diseases. Graduates of the program must have the knowledge to perform its tasks with confidence, effectiveness and efficiency in patient care, operation of specialized equipment in a competent and safe manner. "
  ],
  [
    "Bachelor of Science in Midwifery",
    "The Midwifery is a health care profession in which providers offer care to childbearing women during pregnancy, labour and birth, and during the postpartum period. They also help care for the newborn and assist the mother with breastfeeding.\n\nConsists of 70 units of general education, core and professional courses. This includes a total of 1,071 hours of Clinical Practicum."
  ],
  [
    "Bachelor of Science in Accountancy",
    "This is a four-year course that qualifies graduates to sit in the CPA Licensure Examination (CPALE). At the terminal term, the students are exposed to a mini-review program aimed at preparing them for the board examination. The reviewers during the last semesters are seasoned reviewers from other review centers. \n \nThe Institute of Accountancy prepare students for a career in the fields of accounting and to equipped them with the necessary tools to compete in the outside world and to deal effectively with the problems they will face as professional accountants and responsible citizens."
  ],
  [
    "Bachelor of Science in Business Administration",
    "The Bachelor of Science in Business Administration major in Marketing Management provides a comprehensive set of courses that focuses on specific areas of marketing, which includes: e-commerce, marketing research, price strategy, retail management, product/brand management, sales and distribution management, professional salesmanship. These courses help the students to develop skills, knowledge and abilities to become the new generation of marketing experts."
  ],
  [
    "Bachelor of Science in Computer Science",
    "The BS Computer Science program includes the study of computing concepts and theories, algorithmic foundations and new developments in computing. The program prepares students to design and create algorithmically complex software and develop new and effective algorithms for solving computing problems.\n \nThe program also includes the study of the standards and practices in Software Engineering. It prepares students to acquire skills and disciplines required for designing, writing and modifying software components, modules and applications that comprise software solutions."
  ],
  [
    "Bachelor of Science in Information Technology",
    "The BS Information Technology program includes the study of the utilization of both hardware and software technologies involving planning, installing, customizing, operating, managing and administering and maintaining information technology infrastructure that provides computing solutions to address the needs of an organization.\n \nThe program prepares graduates to address various user needs involving the selection, development, application, integration and management of computing technologies within an organization."
  ],
  [
    "Bachelor of Science in Information System",
    "The Bachelor of Science in Information Systems is focused on design and implementation of solutions that integrate Information Technology with business processes. The program prepares students to be IT professionals and to be expert on design and implementation of Information Systems for business processes."
  ],
  [
    "Bachelor of Science in Hospitality Management",
    "Bachelor of Science in Hospitality Management (BSHM)is a four-year degree program that focuses on the creation, planning, development, human resource management, and management of many elements of hotel, restaurant and resort operations."
  ],
  [
    "Bachelor of Science in Tourism Management",
    "Bachelor of Science in Tourism Management (BSTM) is a four-year curriculum in tourism management. It allows students to work directly in transportation-related professions as well as other travel, events, and tour-operating agency management."
  ],
  [
    "Bachelor of Arts in English",
    "Graduates of the AB in English Language/ AB in English Language Studies program are in demand in fields that require effective use of the English language to realize specific goals. Career opportunities include academic and scholarly work such as teaching and research, business and industry jobs such as public relations. Advertising and documentation, and media and publishing such as writing, translating and editing, and government and diplomatic service.\n\nThe AB in English Language/AB in English Language Studies program shall have a minimum of 134 units. The curriculum consists of five (5) parts: (a) General Education Courses, (b) Core Courses, (c) Major Courses and (d) Cognates and (e) Foreign Language elective."
  ],
  [
    "Bachelor of Arts in History",
    "The BA History program has a total of one hundred seven (107) units, of which thirty six (36) are general education courses, the remaining seventy six (71) units are distributed among the discipline's Core, Major, Cognates/Electives, Thesis, Practicum, Physical Education and National Service Training Program (NSTP).\n\nGeneral Education Courses essentially prepare the students for the study of history with exposure to the other social sciences, the humanities and the natural sciences, based on CHED CMO on General Education. Core Course is a compulsory course, which provides basic knowledge, understanding, skills and attitudes in the study of history. Major Course focuses on the program major or area of specialization. Cognates/Electives expose students in related fields of inquiry to the discipline."
  ],
  [
    "Bachelor of Arts in Political Science",
    "The American Political Science Association, the first association of political scientists to distinguish the discipline form others, defines Political Science as the study of governments, public policies and political behavior, using both humanistic and scientific perspectives and skills to examine all countries and regions of the world.  From this definition, it is important to emphasize that the discipline deals with a rather broad spectrum of concerns, understanding the links between the individual (micro) and the institutional (macro), and the connections between the national and global structures of policy making and politics.  Political Science scholars, national professional associations with their distinctive traditions and interests, and scholarly outputs have also been growing in number throughout the world, as evidenced by the growing membership and activities reported by the International Political Science Association."
  ],
  [
    "Bachelor of Performing Arts (Dance)",
    "The academic program of Bachelor of Performing Arts will comprise mandatory course components in theory and criticism, aesthetics  and semiotics, music, movement and choreography. \n\nThe dance shall produce graduates who are highly skilled practitioners of their specific technique, genre, and style and who are competent in the theory, history, literature and production of the dance.  The theater program shall produce graduates who are highly skilled practitioners of their field of concentration (i.e. directing, acting, production and design) and who are competent in the theory, history and literature of theater."
  ],
  [
    "Bachelor of Arts in Psychology",
    "Explore how relationships, culture and individual experience shape behavior. Connect psychological theory with questions about everyday social life.\n\nThe arts pathway places behavior in a wider human context. Students explore how family relationships, group membership and cultural expectations influence the way people understand themselves and others."
  ],
  [
    "Bachelor of Science in Psychology",
    "Psychology is the scientific study of behavior and mental processes. In general, the emphasis is on the individual person and how the person’s mental processes and behavior are affected by internal, relational and social factors. Psychology as a discipline and professional practice contributes to national development through basic and applied research and interventions aimed at solving problems and promoting optimal development and functioning at the individual, family, group, organizations/institutions, community and national levels. \n\nThe undergraduate programs in psychology provide initial training for those interested in teaching, research and the practice of psychology. Furthermore, they provide preparation for graduate studies in psychology as well as further studies in other professions such as medicine, law, and business management."
  ],
  [
    "Bachelor of Science in Criminology",
    "This course is a 4-year college degree program intended for individuals who wish to have a career in the fields of law enforcement, security administration, crime detection and prevention or correctional administration. This course is comprised of CHED mandated general education subjects, profession-related courses and 2-phase practicum or On-The-Job Training (OJT)."
  ],
  [
    "Bachelor of Elementary Education",
    "This is a four-year teacher education program designed to prepare individuals intending to teach in the elementary level. It aims to develop highly motivated and competent teachers specializing in the content and pedagogy for elementary education. The program draws from various allied disciplines like social sciences, science, math, technology, languages, and humanities to ensure that graduates have a multi-disciplinary preparation to address the needs of 21st century learning."
  ],
  [
    "Bachelor of Secondary Education",
    "This is a four-year teacher education program designed to equip students with adequate and relevant competencies to teach their chosen area of specialization / major in the secondary level. It aims to develop highly motivated and competent teachers specializing in the content and pedagogy for secondary education. The areas of specialization offered by the program are: \n\nScience. The pre-service teachers in this specialization venture on scientific theories, principles, concepts and investigations involving the challenges and demands of the changing world. Trends and innovations brought by technology and human activities and environmental relationships provide them the avenues for the discovery of knowledge and acquisition of skills for personal growth and professional advancement."
  ],
  [
    "Bachelor of Physical Education",
    "This is a four-year education program designed to equip graduates with relevant competencies to meet the cognitive, psychomotor, and affective needs of learners in the areas of physical education, sports, recreation, and fitness. It aims at physical literacy which serves as a foundation of a wide range of physical and social activities."
  ],
  [
    "Bachelor of Library and Information Science",
    "The BLIS program is the study of the development, deployment, and management of information resources in print, non-print, electronic and digital formats and services. Graduates of this program are being prepared to apply information technology to basic library operations and functions. Moreover, they are trained to harness a range of bibliographical and online tools to support teaching, research, and other services.\n\nGraduates if this program are likewise expected to systematically organize, conserve, preserve and restore information objects (e.g., realia, museum pieces), historical and cultural documents (e.g., artifacts, archival documents, indigenous knowledge), and other intellectual properties (creative ideas and works by individuals and groups).\n\nThe program was based on the Guidelines for Professional Library Information Education Programs of the International Federation of the Library Associations and Institutions (IFLA) as well as on the curricula of various library schools abroad."
  ],
  [
    "Bachelor of Science in Accounting Information Systems",
    "The Accounting Information System offers a four-year program that complies with the latest competency framework of professional accountants issued by the International Federation of Accountants through their International Education Standards. This qualifies the graduates of this program to take assessments leading to certification in Accounting Information System given by global professional Accounting Information System organizations.\n\nAccounting Information System produces experts in both accounting and technological matters than can be qualified for a variety of career opportunities.  It is functionally most closely related to the fields of business administration and management, advertising, agri-business, banking and finance, business entrepreneurship, commercial and mercantile law, customs administration, economics, educational administration/management, legal management, marketing management, office administration/management, public administration/management, real estate management, tourism, and travel management."
  ]
]
