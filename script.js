/* Masari — pilot MVP v0.1
   Three must-have features: (1) role path with course suggestions, (2) weekly hand-picked
   opportunities feed, (3) Career Milestone Score. Plus the value action ("I'm interested")
   and a team view of the pilot measures (sign-ins, 7-day return, interest clicks). */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const KEY = 'masariPilotV2';
const WEEK = { start: '2026-11-16', label: 'Week of 16 Nov 2026' };

/* ---------- Opportunities (hand-picked; providers are real, details must be checked) ---------- */
const opportunities = [
 // ===== IT: Cloud Architect =====
 {id:'aws-ccp',title:'AWS Certified Cloud Practitioner (CLF-C02)',provider:'Amazon Web Services',type:'Certificate',roles:['cloud-architect'],majors:['IT'],icon:'☁',tone:'gold',description:'The entry-level AWS certificate: cloud concepts, core services, security and pricing. Free preparation material is available on AWS Skill Builder.',tags:['Cloud','AWS','Beginner'],url:'https://aws.amazon.com/certification/certified-cloud-practitioner/',duration:'4–6 weeks of study',cost:'Exam fee USD 100',season:'Any break',week:WEEK.start},
 {id:'netacad',title:'Networking basics',provider:'Cisco Networking Academy',type:'Course',roles:['cloud-architect','cybersecurity-analyst'],majors:['IT'],icon:'⌁',tone:'blue',description:'Learn how networks work: IP addressing, subnets, routing and DNS.',tags:['Networking','TCP/IP','Online'],url:'https://www.netacad.com/',duration:'Self-paced',cost:'Free online courses',season:'Spring break',week:WEEK.start},
 {id:'linux',title:'Introduction to Linux',provider:'The Linux Foundation',type:'Course',roles:['cloud-architect','cybersecurity-analyst'],majors:['IT'],icon:'❯',tone:'purple',description:'Get comfortable with the Linux command line, files, users and permissions. Most servers run Linux.',tags:['Linux','Command line','Online'],url:'https://training.linuxfoundation.org/',duration:'Self-paced',cost:'Check provider',season:'Summer'},
 {id:'aws-project',title:'Host a static website on AWS',provider:'Masari guided project',type:'Project',roles:['cloud-architect'],majors:['IT'],icon:'⌂',tone:'green',description:'Put a simple website on Amazon S3 and CloudFront using the AWS Free Tier. Write a one-page summary of the services you used and what it costs.',tags:['AWS','Portfolio','Hands-on'],url:'https://aws.amazon.com/free/',duration:'1–2 weeks',cost:'Free Tier (watch your usage)',season:'Summer'},
 {id:'aws-saa',title:'AWS Certified Solutions Architect – Associate (SAA-C03)',provider:'Amazon Web Services',type:'Certificate',roles:['cloud-architect'],majors:['IT'],icon:'★',tone:'gold',description:'The core certificate for cloud architects: designing secure, reliable and cost-efficient systems on AWS.',tags:['Architecture','AWS','Intermediate'],url:'https://aws.amazon.com/certification/certified-solutions-architect-associate/',duration:'8–12 weeks of study',cost:'Exam fee USD 150',season:'Spring / Summer'},
 {id:'terraform',title:'Infrastructure as Code tutorials',provider:'HashiCorp (Terraform)',type:'Course',roles:['cloud-architect'],majors:['IT'],icon:'▤',tone:'blue',description:'Learn to create cloud resources from code instead of clicking in a console. A skill most cloud job ads ask for.',tags:['Terraform','Automation','Online'],url:'https://developer.hashicorp.com/terraform/tutorials',duration:'Self-paced',cost:'Free tutorials',season:'Any break'},
 {id:'azure',title:'Azure Fundamentals learning path',provider:'Microsoft Learn',type:'Certificate',roles:['cloud-architect'],majors:['IT'],icon:'▧',tone:'blue',description:'A second cloud platform is a plus on your CV. Free Microsoft Learn modules cover cloud concepts, Azure services and governance.',tags:['Azure','Cloud','Self-paced'],url:'https://learn.microsoft.com/training/azure/',duration:'Self-paced',cost:'Free learning modules; exam fee separate',season:'Any break'},
 {id:'python-project',title:'Build a small Python script',provider:'Masari guided project',type:'Project',roles:['cloud-architect','cybersecurity-analyst','data-analyst'],majors:['IT'],icon:'⌘',tone:'gold',description:'Write a short script that automates something you do often, such as renaming files or reading a spreadsheet. Put it on GitHub with a short README.',tags:['Python','Scripting','Portfolio'],url:'https://www.python.org/about/gettingstarted/',duration:'2–3 weeks',cost:'Free',season:'Any break'},
 {id:'ga-bahrain',title:'Tech bootcamps supported by Tamkeen',provider:'General Assembly Bahrain',type:'Course',roles:['cloud-architect','cybersecurity-analyst','data-analyst'],majors:['IT'],icon:'⚑',tone:'purple',description:'Part-time and full-time bootcamps in areas such as software engineering and data science, supported by Tamkeen for eligible Bahrainis. Check eligibility and intake dates.',tags:['Bootcamp','Tamkeen','Bahrain'],url:'https://bahrain.generalassemb.ly/',duration:'12–24 weeks',cost:'Tamkeen-supported for eligible Bahrainis',season:'Check intake dates',week:WEEK.start},
 {id:'reboot',title:'Coding and technology programmes',provider:'Reboot 01 Bahrain',type:'Course',roles:['cloud-architect'],majors:['IT'],icon:'⌬',tone:'blue',description:'Project-based coding education in Bahrain. Confirm current programmes, admission and dates with the provider.',tags:['Coding','Projects','Bahrain'],url:'https://reboot01.com/',duration:'Check provider',cost:'Check provider',season:'Check provider'},
 // ===== IT: Cybersecurity Analyst =====
 {id:'cyber-intro',title:'Introduction to Cybersecurity',provider:'Cisco Networking Academy',type:'Course',roles:['cybersecurity-analyst'],majors:['IT'],icon:'⛨',tone:'blue',description:'A beginner course on threats, attacks and how organisations protect their data and networks.',tags:['Security','Beginner','Online'],url:'https://www.netacad.com/',duration:'Self-paced',cost:'Free online course',season:'Any break'},
 {id:'tryhackme',title:'Hands-on security labs',provider:'TryHackMe',type:'Course',roles:['cybersecurity-analyst'],majors:['IT'],icon:'⌖',tone:'purple',description:'Practise real security skills in guided browser-based labs, from the basics to beginner SOC analyst work.',tags:['Labs','Hands-on','Online'],url:'https://tryhackme.com/',duration:'Self-paced',cost:'Free to start; paid plan available',season:'Any break',week:WEEK.start},
 {id:'picoctf',title:'Join a Capture the Flag (CTF) competition',provider:'picoCTF (Carnegie Mellon University)',type:'Event',roles:['cybersecurity-analyst'],majors:['IT'],icon:'⚑',tone:'gold',description:'Solve security puzzles alone or in a team. CTFs are a common way for students to build and show their skills.',tags:['CTF','Competition','Team'],url:'https://picoctf.org/',duration:'Event or self-paced practice',cost:'Free',season:'Check event dates'},
 {id:'secplus',title:'CompTIA Security+',provider:'CompTIA',type:'Certificate',roles:['cybersecurity-analyst'],majors:['IT'],icon:'★',tone:'gold',description:'A widely requested entry-level security certificate covering threats, security controls, network security and incident response.',tags:['Certificate','Security','Entry-level'],url:'https://www.comptia.org/certifications/security',duration:'8–12 weeks of study',cost:'Check CompTIA for the current exam fee',season:'Spring / Summer'},
 {id:'isc2-cc',title:'ISC2 Certified in Cybersecurity (CC)',provider:'ISC2',type:'Certificate',roles:['cybersecurity-analyst'],majors:['IT'],icon:'✓',tone:'green',description:'An entry-level certificate on security principles, access control, network security and security operations.',tags:['Certificate','Beginner'],url:'https://www.isc2.org/certifications/cc',duration:'4–6 weeks of study',cost:'Check ISC2 for current fees and offers',season:'Any break'},
 {id:'google-cyber',title:'Google Cybersecurity Certificate',provider:'Google (on Coursera)',type:'Certificate',roles:['cybersecurity-analyst'],majors:['IT'],icon:'G',tone:'blue',description:'An online beginner programme covering security tools, Linux, SQL, Python and SIEM basics.',tags:['Online','Beginner','SIEM'],url:'https://www.coursera.org/professional-certificates/google-cybersecurity',duration:'About 6 months part-time',cost:'Coursera subscription; financial aid available',season:'Any break'},
 {id:'home-lab',title:'Build a home security lab with log monitoring',provider:'Masari guided project',type:'Project',roles:['cybersecurity-analyst'],majors:['IT'],icon:'⌂',tone:'green',description:'Set up a small lab with virtual machines and a free, open-source monitoring tool (e.g. Wazuh). Collect logs, detect a simple attack and write up what you found.',tags:['Lab','SIEM','Portfolio'],url:'https://wazuh.com/',duration:'3–4 weeks',cost:'Free (open-source tools)',season:'Summer'},
 // ===== IT: Data Analyst (some shared with Business roles) =====
 {id:'excel',title:'Excel and data analysis practice',provider:'Masari guided learning',type:'Course',roles:['data-analyst','business-analyst','financial-analyst'],majors:['IT','Business'],icon:'▦',tone:'green',description:'Practise formulas, pivot tables, charts and simple analysis on a small real dataset.',tags:['Excel','Data'],url:'https://support.microsoft.com/excel',duration:'3–4 weeks',cost:'Free resources available',season:'Any break'},
 {id:'sql',title:'Learn SQL basics',provider:'Khan Academy',type:'Course',roles:['data-analyst','business-analyst'],majors:['IT','Business'],icon:'▤',tone:'blue',description:'Learn to ask questions of data with SQL: selecting, filtering, joining and summarising tables.',tags:['SQL','Beginner','Free'],url:'https://www.khanacademy.org/computing/computer-programming/sql',duration:'2–3 weeks',cost:'Free',season:'Summer',week:WEEK.start},
 {id:'stats',title:'Statistics basics',provider:'Khan Academy',type:'Course',roles:['data-analyst'],majors:['IT'],icon:'∑',tone:'purple',description:'Averages, spread, distributions and sampling: the statistics every analyst uses to read data correctly.',tags:['Statistics','Free'],url:'https://www.khanacademy.org/math/statistics-probability',duration:'4–6 weeks',cost:'Free',season:'Any break'},
 {id:'powerbi',title:'Get started with Power BI',provider:'Microsoft Learn',type:'Course',roles:['data-analyst','business-analyst','financial-analyst'],majors:['IT','Business'],icon:'▥',tone:'gold',description:'Free modules on connecting data, cleaning it and building interactive dashboards in Power BI.',tags:['Power BI','Dashboards','Free'],url:'https://learn.microsoft.com/training/powerplatform/power-bi',duration:'Self-paced',cost:'Free learning modules',season:'Any break'},
 {id:'kaggle',title:'Kaggle Learn courses and datasets',provider:'Kaggle',type:'Course',roles:['data-analyst'],majors:['IT'],icon:'K',tone:'blue',description:'Short free courses in Python, pandas and data visualisation, plus thousands of public datasets to practise on.',tags:['Python','pandas','Datasets'],url:'https://www.kaggle.com/learn',duration:'Self-paced',cost:'Free',season:'Any break',week:WEEK.start},
 {id:'google-data',title:'Google Data Analytics Certificate',provider:'Google (on Coursera)',type:'Certificate',roles:['data-analyst'],majors:['IT'],icon:'G',tone:'green',description:'An online beginner programme covering spreadsheets, SQL, Tableau and R, ending with a case-study project.',tags:['Online','Beginner','Portfolio'],url:'https://www.coursera.org/professional-certificates/google-data-analytics',duration:'About 6 months part-time',cost:'Coursera subscription; financial aid available',season:'Any break'},
 {id:'pl300',title:'Microsoft Power BI Data Analyst (PL-300)',provider:'Microsoft',type:'Certificate',roles:['data-analyst'],majors:['IT'],icon:'★',tone:'gold',description:'The Microsoft certificate for building data models and dashboards in Power BI. Free preparation material is on Microsoft Learn.',tags:['Certificate','Power BI'],url:'https://learn.microsoft.com/credentials/certifications/data-analyst-associate/',duration:'6–10 weeks of study',cost:'Exam fee varies by country; check Microsoft',season:'Spring / Summer'},
 {id:'tableau-public',title:'Publish a dashboard portfolio',provider:'Tableau Public',type:'Project',roles:['data-analyst'],majors:['IT'],icon:'◫',tone:'pink',description:'Build 2–3 dashboards from public data and publish them on a free Tableau Public profile.',tags:['Dashboards','Portfolio'],url:'https://public.tableau.com/',duration:'3–4 weeks',cost:'Free',season:'Summer'},
 // ===== Business: Business Analyst =====
 {id:'iiba-ba',title:'Business analysis basics',provider:'IIBA (International Institute of Business Analysis)',type:'Course',roles:['business-analyst'],majors:['Business'],icon:'◎',tone:'blue',description:'Learn what business analysts do: gathering requirements, mapping processes and recommending changes.',tags:['Business analysis','Requirements'],url:'https://www.iiba.org/',duration:'Self-paced',cost:'Check provider',season:'Summer',week:WEEK.start},
 {id:'ba-project',title:'Map and improve a real process',provider:'Masari guided project',type:'Project',roles:['business-analyst'],majors:['Business'],icon:'⇄',tone:'green',description:'Pick a real process (for example, a club sign-up or a small shop\'s ordering). Draw it with a free diagram tool, find one problem and suggest a fix.',tags:['Process mapping','Portfolio'],url:'https://www.drawio.com/',duration:'2–3 weeks',cost:'Free tools',season:'Summer'},
 {id:'agile',title:'Agile and Scrum basics',provider:'Atlassian Agile Coach',type:'Course',roles:['business-analyst'],majors:['Business'],icon:'↻',tone:'purple',description:'Learn how teams plan work in short sprints, write user stories and run stand-ups. Most business analysts work in agile teams.',tags:['Agile','Scrum','Free'],url:'https://www.atlassian.com/agile',duration:'Self-paced',cost:'Free',season:'Any break'},
 {id:'ecba',title:'IIBA Entry Certificate in Business Analysis (ECBA)',provider:'IIBA',type:'Certificate',roles:['business-analyst'],majors:['Business'],icon:'★',tone:'gold',description:'An entry-level business analysis certificate for students and career starters.',tags:['Certificate','Entry-level'],url:'https://www.iiba.org/business-analysis-certifications/ecba/',duration:'6–10 weeks of study',cost:'Check IIBA for the current exam fee',season:'Spring / Summer'},
 // ===== Business: Digital Marketing Specialist =====
 {id:'hubspot',title:'Inbound Marketing certification',provider:'HubSpot Academy',type:'Certificate',roles:['digital-marketing'],majors:['Business'],icon:'✦',tone:'pink',description:'A free beginner course and certificate on attracting and engaging customers with content, social media and email.',tags:['Marketing','Free','Certificate'],url:'https://academy.hubspot.com/',duration:'1–2 weeks',cost:'Free',season:'Any break',week:WEEK.start},
 {id:'club-social',title:'Run social media for a student club',provider:'Masari guided project',type:'Project',roles:['digital-marketing'],majors:['Business'],icon:'◉',tone:'purple',description:'Plan and post content for a club for one semester. Track followers, reach and event sign-ups, and write down what worked.',tags:['Social media','Portfolio'],url:'https://www.canva.com/',duration:'1 semester',cost:'Free',season:'During semester'},
 {id:'skillshop-ga',title:'Google Analytics certification',provider:'Google Skillshop',type:'Certificate',roles:['digital-marketing'],majors:['Business'],icon:'▲',tone:'gold',description:'Learn to measure website and campaign results with Google Analytics. Free training and certificate.',tags:['Analytics','Free','Certificate'],url:'https://skillshop.withgoogle.com/',duration:'2–3 weeks',cost:'Free',season:'Any break'},
 {id:'canva-design',title:'Design basics',provider:'Canva Design School',type:'Course',roles:['digital-marketing'],majors:['Business'],icon:'✎',tone:'pink',description:'Free short lessons on layout, colour and typography for social posts and ads.',tags:['Design','Free'],url:'https://www.canva.com/designschool/',duration:'Self-paced',cost:'Free',season:'Any break'},
 {id:'google-dm',title:'Google Digital Marketing & E-commerce Certificate',provider:'Google (on Coursera)',type:'Certificate',roles:['digital-marketing'],majors:['Business'],icon:'G',tone:'blue',description:'An online beginner programme on digital marketing, email, social media, e-commerce and measuring results.',tags:['Online','Beginner','Certificate'],url:'https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce',duration:'About 6 months part-time',cost:'Coursera subscription; financial aid available',season:'Any break'},
 {id:'meta-blueprint',title:'Social media advertising courses',provider:'Meta Blueprint',type:'Course',roles:['digital-marketing'],majors:['Business'],icon:'∞',tone:'blue',description:'Free courses on planning, running and measuring ads on Instagram and Facebook.',tags:['Social ads','Free'],url:'https://www.facebook.com/business/learn',duration:'Self-paced',cost:'Free courses; exam fee separate',season:'Any break'},
 {id:'campaign-project',title:'Run a small campaign for a local business',provider:'Masari guided project',type:'Project',roles:['digital-marketing'],majors:['Business'],icon:'◈',tone:'green',description:'Help a small local business with a 2–4 week campaign. Set one goal, measure the results and turn it into a case study.',tags:['Campaign','Portfolio'],url:'https://www.canva.com/',duration:'2–4 weeks',cost:'Free (no paid ads needed)',season:'Summer'},
 // ===== Business: Financial Analyst =====
 {id:'khan-finance',title:'Finance and capital markets basics',provider:'Khan Academy',type:'Course',roles:['financial-analyst'],majors:['Business'],icon:'∑',tone:'blue',description:'Free lessons on interest, financial statements, stocks and bonds.',tags:['Finance','Free'],url:'https://www.khanacademy.org/economics-finance-domain/core-finance',duration:'4–6 weeks',cost:'Free',season:'Summer',week:WEEK.start},
 {id:'cfi',title:'Financial modelling and accounting courses',provider:'Corporate Finance Institute (CFI)',type:'Course',roles:['financial-analyst'],majors:['Business'],icon:'▥',tone:'gold',description:'Practical courses on reading financial statements and building models in Excel. Some courses are free.',tags:['Modelling','Excel'],url:'https://corporatefinanceinstitute.com/',duration:'Self-paced',cost:'Some free courses; check provider',season:'Any break'},
 {id:'bourse-project',title:'Analyse a listed company\'s annual report',provider:'Masari guided project',type:'Project',roles:['financial-analyst'],majors:['Business'],icon:'⌕',tone:'green',description:'Pick a company listed on Bahrain Bourse, read its annual report and calculate key ratios. Write a one-page summary.',tags:['Financial statements','Portfolio'],url:'https://www.bahrainbourse.com/',duration:'2–3 weeks',cost:'Free',season:'Summer'},
 {id:'bibf-business',title:'Professional business and finance training',provider:'Bahrain Institute of Banking and Finance (BIBF)',type:'Course',roles:['financial-analyst','business-analyst'],majors:['Business'],icon:'▥',tone:'green',description:'Professional courses in banking, finance and business. Some are supported by Tamkeen. Check fees and dates with BIBF.',tags:['Business','Finance','Bahrain'],url:'https://www.bibf.com/',duration:'Varies',cost:'Check provider',season:'Any break'},
 {id:'cfa',title:'CFA Program (Level I)',provider:'CFA Institute',type:'Certificate',roles:['financial-analyst'],majors:['Business'],icon:'★',tone:'gold',description:'The best-known qualification for investment and financial analysts. Check when you become eligible to register.',tags:['Certificate','Investment'],url:'https://www.cfainstitute.org/',duration:'4–6 months of study',cost:'Check CFA Institute for fees and eligibility',season:'Check exam dates'},
 // ===== All roles =====
 {id:'networking-event',title:'Attend a talk or career event',provider:'University and community events',type:'Event',roles:['all'],majors:['all'],icon:'◇',tone:'blue',description:'Check university news for talks, workshops and career fairs. Talk to at least one person working in the role you want.',tags:['Networking','Events'],url:'https://www.polytechnic.bh/',duration:'One session',cost:'Usually free',season:'During semester'},
 {id:'careers-centre',title:'Book a career advice session',provider:'University careers service',type:'Event',roles:['all'],majors:['all'],icon:'☺',tone:'green',description:'Talk to a careers adviser about your target role, your CV and internships.',tags:['Advice','Free','On campus'],url:'https://www.polytechnic.bh/',duration:'30–60 minutes',cost:'Free for students',season:'During semester'},
 {id:'volunteer',title:'Find a volunteering activity',provider:'Bahrain volunteer opportunities',type:'Volunteering',roles:['all'],majors:['all'],icon:'♡',tone:'pink',description:'Volunteer where you can practise teamwork and communication. Confirm details with each organiser.',tags:['Teamwork','Community'],url:'https://www.volunteer.gov.bh/',duration:'Varies',cost:'Free',season:'Summer / Spring'},
 {id:'internship',title:'Look for an internship',provider:'University careers portal and employer listings',type:'Internship',roles:['all'],majors:['all'],icon:'↗',tone:'green',description:'Check the university careers portal and employer pages for summer internships. Note the deadlines: many close months before summer.',tags:['Experience','Applications'],url:'https://www.polytechnic.bh/',duration:'Varies',cost:'—',season:'Apply in spring',week:WEEK.start},
 {id:'portfolio',title:'Build your portfolio',provider:'Masari guided project',type:'Project',roles:['all'],majors:['all'],icon:'✧',tone:'purple',description:'Collect your best projects in one place and write a short summary of what you did and learned in each.',tags:['Portfolio'],url:'https://github.com/',duration:'2–4 weeks',cost:'Can be free',season:'Summer / Spring'}
];

/* ---------- Majors and roles ---------- */
const MAJORS = {IT:'IT', Business:'Business'};
const ROLES = {
 // ===== IT =====
 'cloud-architect': {
  label:'Cloud Architect', major:'IT', ready:true,
  have:['Programming basics','Databases and SQL','Systems analysis and design','Project management'],
  need:['Networking (IP, subnets, DNS)','Linux command line','AWS core services','Scripting (Python)','Security and identity basics','Designing for reliability and cost'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Cloud Architect role',desc:'Read 5 cloud job ads in Bahrain or the GCC. List the skills and certificates that come up most often. Keep this list; your plan is built around it.',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Learn networking basics',desc:'Every cloud design is built on networking. Learn IP addressing, subnets, routing and DNS.',type:'Course',points:8,ids:['netacad'],icon:'book',duration:'4–6 weeks'},
   {year:1,term:'Summer',title:'Get comfortable with Linux',desc:'Practise the command line, files, users and permissions. Most cloud servers run Linux.',type:'Course',points:8,ids:['linux'],icon:'book',duration:'3–4 weeks'},
   {year:2,term:'Fall',title:'Earn AWS Cloud Practitioner',desc:'Your first cloud certificate. It proves you understand cloud concepts, core AWS services and pricing.',type:'Certificate',points:12,ids:['aws-ccp','azure'],icon:'award',duration:'4–6 weeks'},
   {year:2,term:'Spring',title:'Join a tech club or cloud event',desc:'Meet students and professionals working in cloud. Ask one person how they got their first cloud role.',type:'Event',points:5,ids:['networking-event','volunteer'],icon:'users',duration:'1 semester'},
   {year:2,term:'Summer',title:'Host your first project on AWS',desc:'Put a static website on AWS using the Free Tier. This becomes the first item in your cloud portfolio.',type:'Project',points:10,ids:['aws-project'],icon:'route',duration:'1–2 weeks'},
   {year:3,term:'Fall',title:'Learn Python for automation',desc:'Cloud architects automate. Write a small script and put it on GitHub.',type:'Project',points:8,ids:['python-project','ga-bahrain'],icon:'route',duration:'2–3 weeks'},
   {year:3,term:'Spring',title:'Earn AWS Solutions Architect – Associate',desc:'The core certificate for the role: designing secure, reliable and cost-efficient systems.',type:'Certificate',points:15,ids:['aws-saa'],icon:'award',duration:'8–12 weeks'},
   {year:3,term:'Summer',title:'Do a cloud or IT infrastructure internship',desc:'Apply in spring. Look for roles in cloud, IT infrastructure or DevOps teams.',type:'Internship',points:10,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Build infrastructure as code',desc:'Rebuild your AWS project with Terraform so it can be created from code.',type:'Project',points:8,ids:['terraform'],icon:'route',duration:'3–4 weeks'},
   {year:4,term:'Spring',title:'Design a cloud architecture for your senior project',desc:'Draw the architecture, explain your choices (security, reliability, cost) and add it to your portfolio.',type:'Project',points:6,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior cloud roles',desc:'Target junior cloud engineer, cloud support or solutions architect associate roles. Your certificates and projects are your proof.',type:'Applications',points:5,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 'cybersecurity-analyst': {
  label:'Cybersecurity Analyst', major:'IT', ready:true,
  have:['Programming basics','Databases and SQL','Operating systems basics','IT project work'],
  need:['Networking (TCP/IP, ports, protocols)','Linux and Windows administration','Security fundamentals (threats and controls)','Log analysis and SIEM tools','Scripting (Python or Bash)','Incident response basics'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Cybersecurity Analyst role',desc:'Read 5 security job ads in Bahrain or the GCC (look for "SOC analyst" or "security analyst"). List the skills and certificates that come up most often.',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Learn networking basics',desc:'You cannot protect a network you do not understand. Learn IP addressing, ports, protocols and how traffic moves.',type:'Course',points:8,ids:['netacad'],icon:'book',duration:'4–6 weeks'},
   {year:1,term:'Summer',title:'Get comfortable with Linux',desc:'Most security tools run on Linux. Practise the command line, users, permissions and reading log files.',type:'Course',points:8,ids:['linux'],icon:'book',duration:'3–4 weeks'},
   {year:2,term:'Fall',title:'Take an introduction to cybersecurity',desc:'Learn the main threats, attack types and the controls organisations use to stop them.',type:'Course',points:8,ids:['cyber-intro','google-cyber'],icon:'book',duration:'4–6 weeks'},
   {year:2,term:'Spring',title:'Practise in hands-on security labs',desc:'Work through beginner labs every week. Hands-on practice is what employers look for.',type:'Course',points:10,ids:['tryhackme'],icon:'route',duration:'1 semester'},
   {year:2,term:'Summer',title:'Join a Capture the Flag competition',desc:'Enter a beginner CTF alone or with classmates. Write a short report on one challenge you solved.',type:'Event',points:8,ids:['picoctf'],icon:'users',duration:'1–2 weeks'},
   {year:3,term:'Fall',title:'Earn an entry-level security certificate',desc:'Start with ISC2 CC or go straight to CompTIA Security+, the certificate most entry-level security job ads ask for.',type:'Certificate',points:15,ids:['secplus','isc2-cc'],icon:'award',duration:'8–12 weeks'},
   {year:3,term:'Spring',title:'Learn Python for security tasks',desc:'Write a small script that checks something automatically, such as scanning a log file for failed logins.',type:'Project',points:8,ids:['python-project'],icon:'route',duration:'2–3 weeks'},
   {year:3,term:'Summer',title:'Do an IT security or SOC internship',desc:'Apply in spring. Look for roles in security operations, IT support or network teams.',type:'Internship',points:12,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Build a home security lab',desc:'Set up virtual machines and a log monitoring tool, detect a simple attack and write up what you found.',type:'Project',points:8,ids:['home-lab'],icon:'route',duration:'3–4 weeks'},
   {year:4,term:'Spring',title:'Add a security focus to your senior project',desc:'Include a short threat assessment and the security controls you used. Add it to your portfolio.',type:'Project',points:5,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior security roles',desc:'Target junior SOC analyst, security analyst or IT security support roles. Your labs, CTFs and certificate are your proof.',type:'Applications',points:5,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 'data-analyst': {
  label:'Data Analyst', major:'IT', ready:true,
  have:['Databases and SQL basics','Programming basics','Systems analysis','Spreadsheet basics'],
  need:['Excel (pivot tables, charts)','Advanced SQL','Statistics basics','Dashboards (Power BI or Tableau)','Python for data (pandas)','Telling a clear story with data'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Data Analyst role',desc:'Read 5 data analyst job ads in Bahrain or the GCC. List the tools that come up most often (usually Excel, SQL and Power BI).',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Get strong at Excel',desc:'Practise formulas, pivot tables and charts on a small real dataset.',type:'Course',points:8,ids:['excel'],icon:'book',duration:'3–4 weeks'},
   {year:1,term:'Summer',title:'Practise SQL',desc:'SQL is in almost every data analyst job ad. Practise selecting, filtering, joining and summarising tables.',type:'Course',points:10,ids:['sql'],icon:'book',duration:'2–3 weeks'},
   {year:2,term:'Fall',title:'Learn statistics basics',desc:'Averages, spread and sampling help you read data correctly and avoid wrong conclusions.',type:'Course',points:8,ids:['stats'],icon:'book',duration:'4–6 weeks'},
   {year:2,term:'Spring',title:'Build your first dashboard in Power BI',desc:'Turn a dataset into an interactive dashboard that answers one clear question.',type:'Course',points:10,ids:['powerbi'],icon:'route',duration:'3–4 weeks'},
   {year:2,term:'Summer',title:'Do a project with a public dataset',desc:'Pick a dataset on Kaggle, ask 3 questions, answer them and write a one-page summary.',type:'Project',points:10,ids:['kaggle'],icon:'route',duration:'2–3 weeks'},
   {year:3,term:'Fall',title:'Learn Python for data analysis',desc:'Use pandas to clean and analyse data faster than in Excel.',type:'Course',points:8,ids:['kaggle','python-project'],icon:'book',duration:'4–6 weeks'},
   {year:3,term:'Spring',title:'Earn a data analytics certificate',desc:'Choose Microsoft PL-300 if local job ads ask for Power BI, or the Google Data Analytics Certificate for a broad start.',type:'Certificate',points:12,ids:['pl300','google-data','ga-bahrain'],icon:'award',duration:'6–10 weeks'},
   {year:3,term:'Summer',title:'Do a data or business intelligence internship',desc:'Apply in spring. Look for roles in data, reporting or business intelligence teams.',type:'Internship',points:12,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Publish a dashboard portfolio',desc:'Build 2–3 dashboards from public data and publish them online so employers can see your work.',type:'Project',points:8,ids:['tableau-public'],icon:'route',duration:'3–4 weeks'},
   {year:4,term:'Spring',title:'Add data analysis to your senior project',desc:'Use data to support your project decisions and show the analysis in your final report.',type:'Project',points:4,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior data roles',desc:'Target junior data analyst, reporting analyst or BI analyst roles. Your dashboards and certificate are your proof.',type:'Applications',points:5,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 // ===== Business =====
 'business-analyst': {
  label:'Business Analyst', major:'Business', ready:true,
  have:['Business processes','Excel basics','Presentation and communication','Teamwork on business cases'],
  need:['Requirements gathering','Process mapping','SQL basics','Dashboards (Power BI)','Agile and Scrum','Writing clear recommendations'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Business Analyst role',desc:'Read 5 business analyst job ads in Bahrain or the GCC. List the skills and tools that come up most often.',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Get strong at Excel',desc:'Practise formulas, pivot tables and charts. Analysts use Excel every day.',type:'Course',points:8,ids:['excel'],icon:'book',duration:'3–4 weeks'},
   {year:1,term:'Summer',title:'Learn business analysis basics',desc:'Learn how analysts gather requirements, map processes and recommend changes.',type:'Course',points:8,ids:['iiba-ba'],icon:'book',duration:'3–4 weeks'},
   {year:2,term:'Fall',title:'Learn SQL basics',desc:'SQL lets you pull the data behind a business question yourself, without waiting for IT.',type:'Course',points:10,ids:['sql'],icon:'book',duration:'2–3 weeks'},
   {year:2,term:'Spring',title:'Build a dashboard in Power BI',desc:'Turn business data into a dashboard that answers one clear question for a manager.',type:'Course',points:10,ids:['powerbi'],icon:'route',duration:'3–4 weeks'},
   {year:2,term:'Summer',title:'Map and improve a real process',desc:'Draw a real process, find one problem and write a short recommendation. This is your first BA case study.',type:'Project',points:10,ids:['ba-project'],icon:'route',duration:'2–3 weeks'},
   {year:3,term:'Fall',title:'Learn Agile and Scrum',desc:'Learn how agile teams plan work, write user stories and run sprints.',type:'Course',points:8,ids:['agile'],icon:'book',duration:'2–3 weeks'},
   {year:3,term:'Spring',title:'Earn an entry business analysis certificate',desc:'The IIBA ECBA is designed for students and career starters in business analysis.',type:'Certificate',points:12,ids:['ecba','bibf-business'],icon:'award',duration:'6–10 weeks'},
   {year:3,term:'Summer',title:'Do a business or operations internship',desc:'Apply in spring. Look for roles in business analysis, operations, strategy or project teams.',type:'Internship',points:12,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Build a BA portfolio',desc:'Collect your process maps, requirements and dashboards into 2–3 short case studies.',type:'Project',points:8,ids:['portfolio'],icon:'route',duration:'3–4 weeks'},
   {year:4,term:'Spring',title:'Use BA methods in your senior project',desc:'Include requirements, a process map and clear recommendations in your final project.',type:'Project',points:4,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior business analyst roles',desc:'Target junior business analyst, operations analyst or graduate programme roles.',type:'Applications',points:5,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 'digital-marketing': {
  label:'Digital Marketing Specialist', major:'Business', ready:true,
  have:['Marketing principles','Consumer behaviour basics','Communication and presentation','Business writing'],
  need:['Social media content','Design basics','Web and campaign analytics','Paid social advertising','Email and content marketing','Measuring and reporting results'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Digital Marketing role',desc:'Read 5 digital marketing job ads in Bahrain or the GCC. List the platforms and skills that come up most often.',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Earn a free inbound marketing certificate',desc:'Learn the basics of content, social media and email marketing.',type:'Certificate',points:8,ids:['hubspot'],icon:'award',duration:'1–2 weeks'},
   {year:1,term:'Summer',title:'Learn design basics',desc:'Learn layout, colour and typography so your posts and ads look professional.',type:'Course',points:8,ids:['canva-design'],icon:'book',duration:'2–3 weeks'},
   {year:2,term:'Fall',title:'Run social media for a student club',desc:'Plan and post content for one semester. Track reach and sign-ups and write down what worked.',type:'Project',points:10,ids:['club-social'],icon:'route',duration:'1 semester'},
   {year:2,term:'Spring',title:'Get Google Analytics certified',desc:'Learn to measure website traffic and campaign results. Free training and certificate.',type:'Certificate',points:8,ids:['skillshop-ga'],icon:'award',duration:'2–3 weeks'},
   {year:2,term:'Summer',title:'Complete a digital marketing certificate',desc:'A structured programme covering digital marketing, e-commerce and measuring results.',type:'Certificate',points:12,ids:['google-dm'],icon:'award',duration:'8–12 weeks'},
   {year:3,term:'Fall',title:'Learn social media advertising',desc:'Learn how to plan, run and measure ads on Instagram and Facebook.',type:'Course',points:8,ids:['meta-blueprint'],icon:'book',duration:'3–4 weeks'},
   {year:3,term:'Spring',title:'Run a campaign for a local business',desc:'Help a small business with a short campaign. Set one goal, measure the result and write a case study.',type:'Project',points:10,ids:['campaign-project'],icon:'route',duration:'2–4 weeks'},
   {year:3,term:'Summer',title:'Do a marketing internship',desc:'Apply in spring. Look for roles in marketing, social media or communications teams, or at agencies.',type:'Internship',points:12,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Build a marketing portfolio',desc:'Turn your club, campaign and internship work into 2–3 case studies with results.',type:'Project',points:8,ids:['portfolio'],icon:'route',duration:'3–4 weeks'},
   {year:4,term:'Spring',title:'Include a digital plan in your senior project',desc:'Add a digital marketing plan with goals, channels and how you would measure success.',type:'Project',points:4,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior digital marketing roles',desc:'Target digital marketing executive, social media or content marketing roles. Your case studies are your proof.',type:'Applications',points:7,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 'financial-analyst': {
  label:'Financial Analyst', major:'Business', ready:true,
  have:['Accounting principles','Business maths','Excel basics','Economics basics'],
  need:['Reading financial statements','Financial modelling in Excel','Ratio and valuation analysis','Dashboards for financial data','Investment basics','Clear financial reporting'],
  steps:[
   {year:1,term:'Fall',title:'Explore the Financial Analyst role',desc:'Read 5 financial analyst job ads in Bahrain or the GCC (banks, investment firms, corporate finance teams). List the skills and certificates they ask for.',type:'Career exploration',points:5,ids:['networking-event'],icon:'compass',duration:'1–2 weeks'},
   {year:1,term:'Spring',title:'Get strong at Excel',desc:'Practise formulas, pivot tables and charts. Financial analysts live in Excel.',type:'Course',points:8,ids:['excel'],icon:'book',duration:'3–4 weeks'},
   {year:1,term:'Summer',title:'Learn finance and capital markets basics',desc:'Learn interest, financial statements, stocks and bonds.',type:'Course',points:8,ids:['khan-finance'],icon:'book',duration:'4–6 weeks'},
   {year:2,term:'Fall',title:'Learn financial modelling',desc:'Build a simple three-statement model in Excel and learn how assumptions change the results.',type:'Course',points:10,ids:['cfi'],icon:'book',duration:'4–6 weeks'},
   {year:2,term:'Spring',title:'Build a financial dashboard in Power BI',desc:'Show revenue, costs and key ratios in one clear dashboard.',type:'Course',points:8,ids:['powerbi'],icon:'route',duration:'3–4 weeks'},
   {year:2,term:'Summer',title:'Analyse a listed company',desc:'Pick a company on Bahrain Bourse, read its annual report and calculate key ratios. Write a one-page summary.',type:'Project',points:10,ids:['bourse-project'],icon:'route',duration:'2–3 weeks'},
   {year:3,term:'Fall',title:'Join a finance event or investment club',desc:'Meet people working in banking and finance. Ask how they got their first role.',type:'Event',points:5,ids:['networking-event','bibf-business'],icon:'users',duration:'1 semester'},
   {year:3,term:'Spring',title:'Take a professional finance course',desc:'Choose a recognised course at BIBF. Check for Tamkeen-supported options to reduce the cost.',type:'Course',points:12,ids:['bibf-business'],icon:'award',duration:'6–12 weeks'},
   {year:3,term:'Summer',title:'Do a finance or banking internship',desc:'Apply in spring. Look for roles at banks, investment firms or company finance teams.',type:'Internship',points:12,ids:['internship'],icon:'briefcase',duration:'8–10 weeks'},
   {year:4,term:'Fall',title:'Start preparing for CFA Level I',desc:'The best-known qualification for analysts. Check when you become eligible and plan your study time.',type:'Certificate',points:10,ids:['cfa'],icon:'award',duration:'4–6 months'},
   {year:4,term:'Spring',title:'Add financial analysis to your senior project',desc:'Include a cost, budget or valuation analysis in your final project.',type:'Project',points:7,ids:['portfolio'],icon:'route',duration:'1 semester'},
   {year:4,term:'Summer',title:'Apply for junior finance roles',desc:'Target junior financial analyst, credit analyst or graduate programme roles at banks and companies.',type:'Applications',points:5,ids:['internship','careers-centre'],icon:'flag',duration:'Ongoing'}
  ]
 },
 // ===== Any other role: request a plan template =====
 'other': {label:'Other', major:'all', ready:false}
};

/* ---------- State ---------- */
let state = {email:'',name:'',major:'',year:'',role:'',otherRole:'',done:[],custom:[],interests:[],requests:[],visits:[],log:[]};
try { state = {...state, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch (e) {}
state.requests = (state.requests || []).filter(r => r && typeof r === 'object');
let planYear = null, openCard = null, lastPage = 'discover', toastTimer = null;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function logEvent(type, detail = '') { state.log.push({at:new Date().toISOString(), type, detail}); save(); }
function showToast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600); }

const role = () => ROLES[state.role] || null;
const hasProfile = () => !!(state.name && state.major && state.year && state.role && (state.role !== 'other' || state.otherRole));
const roleReady = () => !!(role() && role().ready);
const roleLabel = () => role() ? role().label : 'your goal';
/* What the plan leads to: the chosen role, or the role an 'Other' student typed in */
const pathTarget = () => state.role === 'other' ? (state.otherRole || 'Other') : roleLabel();
const forWho = () => state.role === 'other' ? 'you' : roleLabel();
const isFoundation = () => state.year === 'F';
/* Plan-template requests for 'Other' roles */
const requestKey = () => `${state.major}:${pathTarget().toLowerCase()}`;
const myRequest = () => state.requests.find(r => r && r.key === requestKey());
const fmtDate = d => new Date(d).toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric'});
const readyBy = d => fmtDate(new Date(new Date(d).getTime() + 7 * 86400000));
const yearLabel = () => isFoundation() ? 'Foundation year' : `Year ${state.year}`;
/* Foundation-year students start their plan at Year 1 */
const currentYear = () => { const y = Number(state.year); return y >= 1 && y <= 4 ? y : 1; };
const TERMS = ['Fall', 'Spring', 'Summer'];

function pathSteps() {
 if (!roleReady()) return [];
 const steps = role().steps, prefix = state.role;
 const added = state.custom.filter(c => c.role === prefix).map(c => { const o = opportunities.find(x => x.id === c.oppId); return o && {year:c.year, term:c.term, title:o.title, desc:o.description, type:o.type, points:0, ids:[], icon:'book', duration:o.duration, id:c.id}; }).filter(Boolean);
 return [...steps.map((s, i) => ({...s, id:`${prefix}-${i}`})), ...added];
}
/* Steps in the order the student should do them: current year onward first, then earlier years to catch up */
function orderedSteps() { const cy = currentYear(), all = pathSteps(); return [...all.filter(s => s.year >= cy), ...all.filter(s => s.year < cy)]; }
const nextStep = () => orderedSteps().find(s => !state.done.includes(s.id));
function score() { return Math.min(100, pathSteps().filter(s => state.done.includes(s.id)).reduce((t, s) => t + s.points, 0)); }
function goalOps() {
 return opportunities.filter(o => o.roles.includes(state.role) || o.roles.includes('all') ||
   (!roleReady() && (o.majors.includes(state.major) || o.majors.includes('all'))));
}
const isNew = o => o.week === WEEK.start;

/* ---------- Icons ---------- */
const ICONS = {
 book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
 route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
 briefcase:'<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
 award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
 compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 check:'<path d="M20 6 9 17l-5-5"/>'
};
const icon = (name, size = 18) => `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
/* Brand mark: a route line that bends and ends in a dot (from the Mini Brand Kit) */
const LOGO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19V9.5A4.5 4.5 0 0 1 9.5 5h0A4.5 4.5 0 0 1 14 9.5v5a4.5 4.5 0 0 0 4.5 4.5"/><circle cx="18.5" cy="5.5" r="1.6" fill="currentColor" stroke="none"/></svg>';

/* ---------- Navigation ---------- */
function navigate(id) {
 if ($('#appShell').classList.contains('hidden')) return;
 if (['myPath','progress','discover','dashboard'].includes(id) && !hasProfile() && id !== 'dashboard') { populateForm(); id = 'profile'; }
 $$('.page').forEach(p => p.classList.remove('active'));
 const page = $(`#${id}Page`); if (page) page.classList.add('active');
 $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.page === id));
 if (id !== 'opportunityDetail') lastPage = id;
 if (id === 'discover') logEvent('view_feed');
 window.scrollTo({top:0, behavior:'smooth'});
 renderAll();
}

/* ---------- Render: cards ---------- */
function card(o) {
 return `<article class="op-card">
  <div class="op-top"><span class="op-icon ${o.tone}">${o.icon}</span>${isNew(o) ? '<span class="new-badge">NEW</span>' : ''}</div>
  <div class="op-type">${esc(o.type)}</div><h3>${esc(o.title)}</h3><div class="provider">${esc(o.provider)}</div>
  <p class="op-desc">${esc(o.description)}</p>
  <div class="tags">${o.tags.slice(0,3).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
  <div class="op-bottom"><span class="source-note">${esc(o.cost)}</span><button class="btn btn-outline" data-detail="${o.id}">Details →</button></div>
 </article>`;
}

function renderHeader() {
 $$('[data-logo]').forEach(el => { if (!el.innerHTML) el.innerHTML = LOGO; });
 $('#headerName').textContent = state.name || 'Student';
 $('#avatarInitials').textContent = (state.name || 'S').trim().split(/\s+/).slice(0,2).map(x => x[0]?.toUpperCase() || '').join('') || 'S';
 const n = goalOps().filter(isNew).length;
 $('#navNewCount').textContent = hasProfile() && n ? n : '';
}

function renderDashboard() {
 const ready = hasProfile();
 $('#welcomeEyebrow').textContent = ready ? `WELCOME BACK, ${esc(state.name).toUpperCase()}` : 'WELCOME';
 $('#welcomeSub').textContent = ready ? `${MAJORS[state.major]} · ${yearLabel()} → ${pathTarget()}` : 'A clear path from your major to the role you want.';
 $('#heroKicker').textContent = ready ? (roleReady() ? 'YOUR ROLE PATH' : (myRequest() ? 'PLAN UNDER REQUEST' : 'PLAN TEMPLATE NOT READY YET')) : 'START HERE';
 $('#heroTitle').textContent = ready ? `${MAJORS[state.major]} → ${pathTarget()}` : 'Set up your path.';
 const next = nextStep();
 const req = myRequest();
 $('#heroDescription').textContent = !ready ? 'Tell us your major and the role you want, and Masari builds your path.' : !roleReady() ? (req ? `Your request is being processed. Our team is building your plan; expect it by ${readyBy(req.at)}.` : 'We don\'t have a plan for this role yet. Request a plan template and our team will build it for you.') : (next ? `Your next step: ${next.title}.` : 'You have completed every step in your path.');
 const btn = $('#heroBtn'); btn.dataset.go = ready ? 'myPath' : 'profile'; btn.innerHTML = !ready ? 'Generate my free path <span>→</span>' : !roleReady() ? (req ? 'View request status <span>→</span>' : 'Request a plan template <span>→</span>') : 'Open my path <span>→</span>';

 const remaining = orderedSteps().filter(s => !state.done.includes(s.id)).slice(0, 3);
 $('#dashboardSteps').innerHTML = ready ? (remaining.map((s, i) => `<article class="op-card"><div class="op-top"><span class="op-icon ${['blue','green','gold'][i]}">${icon(s.icon,18)}</span><span class="tag">Year ${s.year} · ${s.term}</span></div><div class="op-type">${i === 0 ? (isFoundation() ? 'STARTS IN YEAR 1' : 'NEXT STEP') : s.year < currentYear() ? 'CATCH UP' : 'COMING UP'}</div><h3>${esc(s.title)}</h3><p class="op-desc">${esc(s.desc)}</p><div class="op-bottom"><span class="source-note">+${s.points} pts</span><button class="btn btn-outline" data-step="${s.id}">Mark done</button></div></article>`).join('') || (roleReady() ? '<div class="empty"><h3>All steps done</h3><p>Great work. Check this week\'s new opportunities.</p></div>' : '<div class="empty"><h3>Your steps will appear here</h3><p>As soon as our team finishes your plan template.</p></div>')) : '<div class="empty"><h3>No path yet</h3><p>Set up your profile to see your next steps.</p></div>';

 const fresh = goalOps().filter(isNew);
 $('#weekEyebrow').textContent = `NEW THIS WEEK · ${WEEK.label.toUpperCase()}`;
 $('#weekHeading').textContent = ready ? `New for ${forWho()}` : 'New this week';
 $('#recommendedGrid').innerHTML = (ready ? fresh : opportunities.filter(isNew)).slice(0, 3).map(card).join('');
 renderScore();
}

/* ---------- Render: path ---------- */
function renderPath() {
 if (!hasProfile()) return;
 const cur = currentYear(); if (planYear == null) planYear = isFoundation() ? 0 : cur;
 const r = role();
 $('#pathEyebrow').textContent = roleReady() ? 'ROLE PATH · MADE BY THE MASARI TEAM' : 'PLAN TEMPLATE';
 $('#pathTitle').textContent = `${MAJORS[state.major]} → ${pathTarget()}`;
 $('#pathSubtitle').textContent = roleReady() ? 'Your steps, laid out across your university years. Start from the year you are in now.' : (myRequest() ? 'Your request is being processed.' : 'We don\'t have a plan for this role yet.');
 $('#planBody').classList.toggle('hidden', !roleReady());

 if (roleReady()) {
  const have = r.have;
  $('#gapCard').innerHTML = `<div class="panel gap-card"><div class="eyebrow">YOUR SKILLS GAP</div><div class="gap-grid"><div><h3>What your ${esc(MAJORS[state.major])} degree usually gives you</h3><div class="chips">${have.map(x => `<span class="chip-have">✓ ${esc(x)}</span>`).join('')}</div></div><div><h3>What a ${esc(r.label)} also needs</h3><div class="chips">${r.need.map(x => `<span class="chip-need">+ ${esc(x)}</span>`).join('')}</div></div></div><p class="tiny muted">Built by the Masari team from official certification paths and job ads for this role. The steps below close this gap.</p></div>`;
  $('#requestCard').innerHTML = '';
 } else {
  $('#gapCard').innerHTML = '';
  const req = myRequest();
  $('#requestCard').innerHTML = req
   ? `<div class="panel status-page"><div class="status-icon">⏳</div><div class="eyebrow">UNDER REQUEST</div><h2>Your plan for ${esc(pathTarget())} is being prepared</h2><p>Your request is being processed. Our team builds each new plan by hand, using job ads and official course and certificate paths for the role.</p>
      <ol class="status-steps">
       <li class="done"><b>Request received</b><span>${fmtDate(req.at)}</span></li>
       <li class="current"><b>Our team is building your plan</b><span>In progress</span></li>
       <li><b>Your plan is ready</b><span>Expected by ${readyBy(req.at)}. It will appear here and we will email ${esc(state.email)}.</span></li>
      </ol>
      <div class="status-actions"><button class="btn btn-primary" data-go="discover">See this week's opportunities →</button><button class="btn btn-outline" data-go="profile">Change my role</button></div></div>`
   : `<div class="panel status-page"><div class="status-icon">✎</div><div class="eyebrow">PLAN TEMPLATE NOT READY YET</div><h2>We don't have a plan for ${esc(pathTarget())} yet</h2><p>Request a plan template and our team will build a step-by-step plan for ${esc(pathTarget())}, made for ${esc(MAJORS[state.major])} students, usually within a week.</p><div class="status-actions"><button class="btn btn-primary" id="requestRole">Request a plan template</button><button class="btn btn-outline" data-go="profile">Change my role</button></div></div>`;
  return;
 }

 const tabs = isFoundation() ? [0,1,2,3,4] : [1,2,3,4];
 $('#yearTabs').style.gridTemplateColumns = `repeat(${tabs.length},1fr)`;
 $('#yearTabs').innerHTML = tabs.map(y => `<button type="button" role="tab" class="year-tab${y === planYear ? ' active' : ''}" aria-selected="${y === planYear}" data-year="${y}">${y === 0 ? 'Foundation' : `Year ${y}`}</button>`).join('');
 if (planYear === 0) {
  $('#hereCard').className = 'here-card';
  $('#hereCard').innerHTML = `<div><small>You are here</small><b>Foundation year</b></div><div class="here-pct"><strong>Year 1</strong><small>your plan starts</small></div>`;
  $('#scheduleTitle').textContent = 'Foundation year';
  $('#scheduleMeta').innerHTML = '';
  $('#timeline').innerHTML = `<li class="foundation-card panel"><h3>Get ready for Year 1</h3><p>Your ${esc(pathTarget())} plan starts in Year 1. This year, focus on:</p><ul><li>Passing your foundation courses (English, maths and IT skills help in every role)</li><li>Reading about the ${esc(pathTarget())} role and what people in it do each day</li><li>Looking at your Year 1 steps so you know what's coming</li></ul><button type="button" class="btn btn-primary" data-year="1">See my Year 1 steps →</button></li>`;
  $('#exploreBtn').innerHTML = `${icon('search',15)}See this week's opportunities`;
  return;
 }
 const items = pathSteps().filter(x => x.year === planYear).sort((a, b) => TERMS.indexOf(a.term) - TERMS.indexOf(b.term));
 const done = items.filter(x => state.done.includes(x.id)).length;
 const atCur = planYear === cur && !isFoundation();
 const here = atCur ? 'You are here' : isFoundation() && planYear === 1 ? 'Starts after your foundation year' : planYear < cur ? 'Earlier years (catch up if needed)' : 'Coming up';
 $('#hereCard').className = 'here-card' + (atCur ? '' : ' away');
 $('#hereCard').innerHTML = `<div><small>${here}</small><b>Year ${planYear}</b></div><div class="here-pct"><strong>${done}/${items.length}</strong><small>steps done</small></div>`;
 $('#scheduleTitle').textContent = `Year ${planYear}`;
 $('#scheduleMeta').innerHTML = `${icon('calendar',14)}${items.length} step${items.length === 1 ? '' : 's'}`;
 const currentId = (nextStep() || {}).id;
 $('#timeline').innerHTML = items.map(x => {
  const isDone = state.done.includes(x.id), st = isDone ? 'done' : x.id === currentId ? 'current' : 'todo', open = openCard === x.id;
  const related = (x.ids || []).map(id => opportunities.find(o => o.id === id)).filter(Boolean);
  return `<li class="tl-item ${st}"><span class="tl-dot" aria-hidden="true">${isDone ? icon('check',9) : ''}</span>
   <article class="plan-card${open ? ' open' : ''}" data-id="${x.id}">
    <button type="button" class="plan-head" data-toggle="${x.id}" aria-expanded="${open}"><span class="plan-icon">${icon(x.icon,20)}</span>
     <span class="plan-text"><span class="plan-term">${x.term}${isDone ? '<i class="done-tag">Done</i>' : x.id === currentId ? '<i class="next-tag">Next</i>' : x.year < cur && !isFoundation() ? '<i class="catch-tag">Catch up</i>' : ''}</span><b>${esc(x.title)}</b><small>${esc(x.type)} • ${esc(x.duration)}</small></span>
     <span class="plan-chevron">${icon('chevron',16)}</span></button>
    <div class="plan-body"><div><p>${esc(x.desc)}</p>
     ${related.length ? `<div class="rel"><span>Suggested courses and opportunities</span>${related.map(o => `<button type="button" class="rel-link" data-detail="${o.id}">${esc(o.title)} · ${esc(o.provider)}</button>`).join('')}</div>` : ''}
     <div class="plan-actions"><button type="button" class="btn ${isDone ? 'btn-outline' : 'btn-primary'}" data-step="${x.id}">${isDone ? 'Mark as not done' : 'Mark as done'}</button><span class="plan-pts">+${x.points} pts</span></div>
    </div></div></article></li>`;
 }).join('') || '<li class="tl-empty">No steps planned for this year.</li>';
 $('#exploreBtn').innerHTML = `${icon('search',15)}See this week's opportunities`;
}
function togglePlanCard(id) {
 const c = $(`.plan-card[data-id="${id}"]`); if (!c) return;
 const willOpen = !c.classList.contains('open');
 $$('.plan-card.open').forEach(x => { x.classList.remove('open'); $('.plan-head', x).setAttribute('aria-expanded', 'false'); });
 if (willOpen) { c.classList.add('open'); $('.plan-head', c).setAttribute('aria-expanded', 'true'); }
 openCard = willOpen ? id : null;
}

/* ---------- Render: weekly feed ---------- */
function renderDiscover() {
 $('#weekLabel').textContent = WEEK.label;
 $('#feedEyebrow').textContent = hasProfile() ? `THIS WEEK · FOR ${forWho().toUpperCase()}` : 'THIS WEEK';
 let list = $('#scopeFilter').value === 'goal' && hasProfile() ? goalOps() : [...opportunities];
 const q = $('#search').value.trim().toLowerCase(), type = $('#typeFilter').value;
 if (q) list = list.filter(o => [o.title, o.provider, o.type, o.description, ...o.tags].join(' ').toLowerCase().includes(q));
 if (type !== 'All') list = list.filter(o => o.type === type);
 list.sort((a, b) => Number(isNew(b)) - Number(isNew(a)));
 const fresh = list.filter(isNew).length;
 $('#resultCount').textContent = `${list.length} opportunit${list.length === 1 ? 'y' : 'ies'}${fresh ? ` · ${fresh} new this week` : ''}`;
 $('#opportunityGrid').innerHTML = list.map(card).join('');
 $('#noResults').classList.toggle('hidden', list.length > 0);
}

/* ---------- Render: score ---------- */
function renderScore() {
 const s = score();
 $('#scoreValue').textContent = s; $('#scoreBar').style.width = s + '%';
 $('#progressScore').textContent = s; $('#bigPercent').textContent = s + '%'; $('#bigRing').style.setProperty('--progress', s + '%');
 $('#scoreHint').textContent = s === 0 ? 'Complete a step in your path to earn points.' : s >= 80 ? 'Almost there. Keep going.' : 'Every step you finish moves you forward.';
 $('#progressMessage').textContent = s === 0 ? 'Start with the first step in your path.' : s >= 80 ? 'You are close to job-ready for your goal.' : 'Keep going: your next step is on My path.';
 $('#milestoneList').innerHTML = hasProfile() && !roleReady() ? '<div class="empty"><h3>No checklist yet</h3><p>Your checklist will appear when your plan template is ready.</p></div>' : hasProfile() ? pathSteps().map(m => { const done = state.done.includes(m.id); return `<article class="milestone ${done ? 'done' : ''}"><input type="checkbox" data-milestone="${m.id}" ${done ? 'checked' : ''} aria-label="Complete ${esc(m.title)}"><div class="milestone-main"><h3>${esc(m.title)}</h3><p>Year ${m.year} · ${m.term} · ${esc(m.type)}</p></div><span class="points">+${m.points} pts</span></article>`; }).join('') : '';
}

/* ---------- Render: pilot data (team view) ---------- */
function dayDiff(a, b) { return Math.floor((new Date(b).setHours(0,0,0,0) - new Date(a).setHours(0,0,0,0)) / 86400000); }
function renderPilot() {
 const v = state.visits, first = v[0];
 const days = new Set(v.map(x => x.slice(0,10))).size;
 const returned = first ? v.some(x => { const d = dayDiff(first, x); return d >= 1 && d <= 7; }) : false;
 const m = [
  ['Sign-ins', v.length, 'Each time the student signs in'],
  ['Days active', days, 'Different days with a sign-in'],
  ['Returned within 7 days', first ? (returned ? 'Yes' : 'Not yet') : '—', 'MVP test: ≥ 5 of 10 students return'],
  ['"I\'m interested" clicks', state.interests.length, 'MVP test: ≥ 5 of 10 students click'],
  ['Steps completed', `${pathSteps().filter(s => state.done.includes(s.id)).length}/${hasProfile() ? pathSteps().length : 0}`, 'Ticked on My path or the checklist'],
  ['Career Milestone Score', score(), 'Out of 100'],
  ['Plan template requests', state.requests.length, state.requests.map(r => r.role).join(', ') || 'For roles chosen as Other']
 ];
 $('#pilotMetrics').innerHTML = m.map(([k, val, hint]) => `<div class="metric"><small>${esc(k)}</small><strong>${esc(val)}</strong><span>${esc(hint)}</span></div>`).join('');
 $('#pilotLog').innerHTML = state.log.slice(-25).reverse().map(e => `<li><time>${new Date(e.at).toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</time> ${esc(e.type.replace(/_/g,' '))}${e.detail ? ` · ${esc(e.detail)}` : ''}</li>`).join('') || '<li>No activity yet.</li>';
}

function renderAll() { renderHeader(); renderDashboard(); renderPath(); renderDiscover(); renderPilot(); }

/* ---------- Detail + interest ---------- */
function openDetail(id) {
 const o = opportunities.find(x => x.id === id); if (!o) return;
 const asked = state.interests.some(x => x.id === id);
 logEvent('view_opportunity', o.title);
 $('#opportunityDetail').innerHTML = `<article class="detail-card"><div class="detail-header"><span class="op-icon ${o.tone}">${o.icon}</span><div><div class="op-type">${esc(o.type)}${isNew(o) ? ' · NEW THIS WEEK' : ''}</div><h2>${esc(o.title)}</h2><div class="provider">${esc(o.provider)}</div></div></div>
  <div class="tags" style="margin-top:17px">${o.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
  <div class="detail-body"><div><h3>About</h3><p>${esc(o.description)}</p>
   <h3>Why it's in your path</h3><p>${o.roles.includes(state.role) ? `It closes part of the skills gap for ${esc(roleLabel())}.` : 'It builds experience that helps for any role.'}</p>
   <h3>Next step</h3><p>Click "I'm interested" and the Masari team will send you the current dates, cost and how to sign up within 24 hours.</p></div>
   <aside class="detail-side"><h3>Details</h3><p><b>Type</b><br>${esc(o.type)}</p><p><b>Good time to do it</b><br>${esc(o.season)}</p><p><b>Duration</b><br>${esc(o.duration)}</p><p><b>Cost</b><br>${esc(o.cost)}</p><p><b>Status</b><br>Hand-picked listing · check with provider</p></aside></div>
  <div class="detail-actions"><button class="btn btn-primary" data-interest="${o.id}" ${asked ? 'disabled' : ''}>${asked ? 'Interest sent ✓' : "I'm interested"}</button>${roleReady() ? `<button class="btn btn-outline" data-addpath="${o.id}">${state.custom.some(c => c.id === `${state.role}-add-${o.id}`) ? 'Remove from my path' : 'Add to my path'}</button>` : ''}<a class="btn btn-outline" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer" data-visit="${o.id}">Visit provider ↗</a></div></article>`;
 navigate('opportunityDetail');
}
function openInterest(id) {
 const o = opportunities.find(x => x.id === id); if (!o) return;
 $('#interestOpportunityId').value = id; $('#interestEmail').value = state.email || '';
 $('#interestTitle').textContent = `Interested in ${o.title}?`;
 $('#interestModal').classList.remove('hidden'); document.body.style.overflow = 'hidden';
}
function closeInterest() { $('#interestModal').classList.add('hidden'); document.body.style.overflow = ''; }
function submitInterest(e) {
 e.preventDefault();
 const id = $('#interestOpportunityId').value, o = opportunities.find(x => x.id === id);
 state.interests.push({id, email:$('#interestEmail').value.trim(), at:new Date().toISOString()});
 logEvent('interest_click', o ? o.title : id);
 closeInterest(); showToast("Got it. We'll email you the details within 24 hours.");
 if (o) openDetail(id);
}
/* ---------- Google Sheets Sync ---------- */
const SHEET_URL = "https://script.google.com/macros/s/AKfycbzwx09SdFYkdSN8I1b4f2lUh6rFM5gS0yxpbveczo15Lemd1sHylPLa23Ne3u0lWktG/exec";

function sendToSheet(payload) {
  if (!SHEET_URL || SHEET_URL.includes("PASTE_YOUR")) return;
  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors", // Required for GitHub Pages -> Google Apps Script
     keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).catch(err => console.error("Sheet sync failed:", err));
}
function submitInterest(e) {
  e.preventDefault();
  const id = $('#interestOpportunityId').value, o = opportunities.find(x => x.id === id);
  const enteredEmail = $('#interestEmail').value.trim();
  state.interests.push({id, email: enteredEmail, at: new Date().toISOString()});
  logEvent('interest_click', o ? o.title : id);

  // Send user details + chosen course to Google Sheet
  sendToSheet({
    studentName: state.name,
    email: enteredEmail || state.email,
    major: state.major,
    year: state.year,
    goal: pathTarget(),
    course: o ? o.title : id
  });

  closeInterest(); showToast("Got it. We'll email you the details within 24 hours.");
  if (o) openDetail(id);
}
/* ---------- Actions ---------- */
function populateForm() {
 $('#studentName').value = state.name || ''; $('#major').value = state.major || ''; $('#year').value = state.year || '';
 fillRoles(state.role); $('#otherRole').value = state.otherRole || ''; toggleOtherRole();
}
/* Each major shows its own three roles, plus Other */
function fillRoles(selected) {
 const major = $('#major').value;
 const list = Object.entries(ROLES).filter(([k, r]) => r.major === major || k === 'other');
 $('#role').innerHTML = major ? '<option value="">Select a role</option>' + list.map(([k, r]) => `<option value="${k}">${esc(r.label)}${k === 'other' ? ' (type your role and request a plan)' : ''}</option>`).join('') : '<option value="">Select your major first</option>';
 $('#role').disabled = !major;
 if (selected && list.some(([k]) => k === selected)) $('#role').value = selected;
}
function toggleOtherRole() { const on = $('#role').value === 'other'; $('#otherRoleField').classList.toggle('hidden', !on); $('#otherRole').required = on; }
function saveProfile(e) {
 e.preventDefault();
 state.name = $('#studentName').value.trim(); state.major = $('#major').value; state.year = $('#year').value; state.role = $('#role').value;
 state.otherRole = state.role === 'other' ? $('#otherRole').value.trim() : '';
 planYear = null; openCard = null; logEvent('generate_path', `${MAJORS[state.major]} → ${pathTarget()}`);
 navigate('myPath'); showToast('Your path is ready.');
}
function toggleStep(id) {
 const s = pathSteps().find(x => x.id === id);
 if (state.done.includes(id)) state.done = state.done.filter(x => x !== id); else state.done.push(id);
 logEvent(state.done.includes(id) ? 'step_done' : 'step_undone', s ? s.title : id);
 renderAll(); showToast(state.done.includes(id) ? `+${s ? s.points : 0} points` : 'Step reopened.');
}
function toggleCustom(oppId, btn) {
 const o = opportunities.find(x => x.id === oppId); if (!o) return;
 const id = `${state.role}-add-${oppId}`, on = state.custom.some(c => c.id === id);
 if (on) state.custom = state.custom.filter(c => c.id !== id);
 else state.custom.push({id, role:state.role, oppId, year:currentYear(), term:TERMS.find(t => o.season.includes(t)) || 'Summer'});
 logEvent(on ? 'path_remove' : 'path_add', o.title);
 btn.textContent = on ? 'Add to my path' : 'Remove from my path';
 renderAll(); showToast(on ? 'Removed from your path.' : `Added to Year ${currentYear()} of your path.`);
}
function signIn() {
 const email = $('#loginEmail').value.trim();
 if (!/^\S+@\S+\.\S+$/.test(email)) { showToast('Enter your university email to continue.'); $('#loginEmail').focus(); return; }
 state.email = email; state.visits.push(new Date().toISOString()); logEvent('sign_in', email);
 $('#loginPage').classList.add('hidden'); $('#appShell').classList.remove('hidden');
 if (hasProfile()) navigate('dashboard'); else { populateForm(); navigate('profile'); }
}
function exportData() {
 const blob = new Blob([JSON.stringify({exported:new Date().toISOString(), ...state, score:score()}, null, 2)], {type:'application/json'});
 const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `masari-pilot-${(state.email || 'student').split('@')[0]}.json`; a.click(); URL.revokeObjectURL(a.href);
}
function resetData() {
 if (!window.confirm('Delete all Masari pilot data in this browser?')) return;
 try { localStorage.removeItem(KEY); } catch (e) {} location.reload();
}

document.addEventListener('click', e => {
 const t = e.target;
 if (t.closest('#loginBtn')) return signIn();
 const yr = t.closest('[data-year]'); if (yr) { planYear = Number(yr.dataset.year); openCard = null; return renderPath(); }
 const tg = t.closest('[data-toggle]'); if (tg) return togglePlanCard(tg.dataset.toggle);
 const n = t.closest('[data-page]'); if (n) { e.preventDefault(); return navigate(n.dataset.page); }
 const g = t.closest('[data-go]'); if (g) { if (g.dataset.go === 'profile') populateForm(); return navigate(g.dataset.go); }
 const d = t.closest('[data-detail]'); if (d) return openDetail(d.dataset.detail);
 const st = t.closest('[data-step]'); if (st) return toggleStep(st.dataset.step);
 const ap = t.closest('[data-addpath]'); if (ap) return toggleCustom(ap.dataset.addpath, ap);
 const it = t.closest('[data-interest]'); if (it) return openInterest(it.dataset.interest);
 const vi = t.closest('[data-visit]'); if (vi) { const o = opportunities.find(x => x.id === vi.dataset.visit); logEvent('visit_provider', o ? o.provider : ''); return; }
 if (t.closest('#requestRole')) { if (!myRequest()) state.requests.push({key:requestKey(), major:state.major, role:pathTarget(), at:new Date().toISOString()}); logEvent('request_plan_template', `${pathTarget()} (${MAJORS[state.major]})`); navigate('myPath'); return showToast('Request sent. Your plan is now under request.'); }
 if (t.closest('[data-back]')) return navigate(lastPage);
 if (t.closest('#exportData')) return exportData();
 if (t.closest('#resetData')) return resetData();
});
document.addEventListener('change', e => { if (e.target.matches('[data-milestone]')) toggleStep(e.target.dataset.milestone); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeInterest(); if (e.key === 'Enter' && e.target.id === 'loginEmail') signIn(); });
$('#profileForm').addEventListener('submit', saveProfile);
$('#profileChip').addEventListener('click', () => { populateForm(); navigate('profile'); });
$('#search').addEventListener('input', renderDiscover);
$('#typeFilter').addEventListener('change', renderDiscover);
$('#scopeFilter').addEventListener('change', renderDiscover);
$('#role').addEventListener('change', toggleOtherRole);
$('#major').addEventListener('change', () => { fillRoles($('#role').value); toggleOtherRole(); });
$('#interestForm').addEventListener('submit', submitInterest);
$('#closeInterest').addEventListener('click', closeInterest);
$('#cancelInterest').addEventListener('click', closeInterest);
$('#interestModal').addEventListener('click', e => { if (e.target === $('#interestModal')) closeInterest(); });

renderHeader();
if (state.email) $('#loginEmail').value = state.email;
