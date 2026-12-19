// Source review: 19 December 2026. Each entry follows schools.js order.
// Program, university program or admissions source, graduate English source.
const records = [
  [null,"https://www.yukonu.ca/future-students/apply",null], // 0 Yukon University
  ["MSc Computer Science","https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-science-computer-science","https://www.grad.ubc.ca/prospective-students/application-admission/english-language-test"], // 1 University of British Columbia
  ["MSc Computer Science","https://www.uvic.ca/graduate/programs/graduate-programs/credential-pages/computer-science-msc/computer-science-msc.php","https://www.uvic.ca/graduate/admissions/language-proficiency/"], // 2 University of Victoria
  ["MSc Computing Science","https://www.sfu.ca/fas/study/future-graduates/programs/master-science-thesis.html","https://www.sfu.ca/gradstudies/apply/applying/requirements.html"], // 3 Simon Fraser University
  ["MSc Computer Science","https://www.unbc.ca/calendar/graduate/computer-science-msc-program","https://www.unbc.ca/programs-and-admissions/graduate/english-language-proficiency"], // 4 University of Northern British Columbia
  ["MSc Data Science","https://new.tru.ca/programs/catalogue/master-of-science-in-data-science.html","https://new.tru.ca/programs/catalogue/master-of-science-in-data-science.html"], // 5 Thompson Rivers University
  ["MSc Computer Science","https://www.ufv.ca/computing/programs/msc-computer-science-how-to-apply/",null], // 6 University of the Fraser Valley
  ["Master of Business Administration","https://www.viu.ca/programs/business-management/master-business-administration-mba","https://www.viu.ca/programs/business-management/master-business-administration-mba"], // 7 Vancouver Island University
  [null,"https://www.capilanou.ca/admissions/course-registration/capilano-university-calendar/capu-calendar-2026-2027/programs-by-credential/",null], // 8 Capilano University
  [null,"https://www.kpu.ca/international/future-students/apply",null], // 9 Kwantlen Polytechnic University
  ["Master of Global Management","https://www.royalroads.ca/programs/master-global-management?page=20&tab=admission-requirements","https://www.royalroads.ca/programs/master-global-management"], // 10 Royal Roads University
  ["MBA","https://www.twu.ca/academics/school-business/business-mba","https://www.twu.ca/admissions-aid/international/graduate-studies-international-applicants"], // 11 Trinity Western University
  ["Master of Design","https://ecuad.ca/degree-programs/graduate-programs/","https://ecuad.ca/degree-programs/graduate-programs/how-to-apply-graduate/gs-application-requirements/"], // 12 Emily Carr University of Art + Design
  ["MSc Computing Science","https://www.gsa.ualberta.ca/en/computing-science/graduate-studies/programs-and-admissions/applications-and-admissions/index.html","https://www.gsa.ualberta.ca/en/computing-science/graduate-studies/programs-and-admissions/applications-and-admissions/index.html"], // 13 University of Alberta
  ["MSc Computer Science (Thesis)","https://grad.ucalgary.ca/future-students/graduate/discover-opportunities/explore-programs/computer-science-msc-thesis","https://grad.ucalgary.ca/future-students/graduate/admissions/how-apply"], // 14 University of Calgary
  ["MSc Computer Science","https://www.ulethbridge.ca/future-student/graduate-studies/master-science/computer-science","https://www.ulethbridge.ca/ross/admissions/grad/elr"], // 15 University of Lethbridge
  [null,"https://www.macewan.ca/c/documents/university_viewbook.pdf#page=43",null], // 16 MacEwan University
  [null,"https://www.mtroyal.ca/Admission/how-to-apply.htm",null], // 17 Mount Royal University
  ["MSc Computing and Information Systems","https://www.athabascau.ca/science-and-technology/resources/mscis-application-information.html","https://www.athabascau.ca/calendar/graduate/additional-information/english-language-proficiency-requirements.html"], // 18 Athabasca University
  ["MSc Computer Science","https://grad.usask.ca/programs/computer-science.php","https://grad.usask.ca/programs/computer-science.php"], // 19 University of Saskatchewan
  ["MSc Computer Science","https://www.uregina.ca/science/computer-science/graduate-programs/application-process.html","https://www.uregina.ca/graduate-studies-research/graduate-calendar/application-procedures.html"], // 20 University of Regina
  ["MSc Environmental and Life Sciences","https://www.brandonu.ca/mels/how-to-apply/",null], // 21 Brandon University
  ["MSc Computer Science","https://umanitoba.ca/graduate-studies/admissions/programs-of-study/computer-science-msc","https://umanitoba.ca/graduate-studies/admissions/requirements"], // 22 University of Manitoba
  ["MSc Applied Computer Science","https://acs.uwinnipeg.ca/graduate/graduate_admissions/graduate_course_based","https://www.acs.uwinnipeg.ca/graduate/graduate_admissions"], // 23 University of Winnipeg
  ["MBA","https://www.cmu.ca/graduate-studies/mba/admission-requirements",null], // 24 Canadian Mennonite University
  ["MSc Computer Science","https://algomau.ca/academics/graduate-programs/master-of-science-in-cs/","https://algomau.ca/academics/graduate-programs/master-of-science-in-cs/"], // 25 Algoma University
  ["MSc Computer Science","https://www.lakeheadu.ca/programs/graduate/programs/masters/computer-science","https://www.lakeheadu.ca/programs/graduate/Graduate-english-requirements"], // 26 Lakehead University
  ["Master of Science in Applied Computing (MScAC)","https://mscac.utoronto.ca/apply/","https://mscac.utoronto.ca/apply/"], // 27 University of Toronto
  ["MSc Computational Sciences","https://laurentian.ca/academics/program/computational-sciences-msc",null], // 28 Laurentian University
  ["MSc Mathematics","https://future.nipissingu.ca/programs/mathematics-msc/",null], // 29 Nipissing University
  ["MSc Computer Science","https://lassonde.yorku.ca/academics/graduate-program-in-computer-science","https://lassonde.yorku.ca/academics/graduate-program-in-computer-science"], // 30 York University
  ["MSc Computer Science","https://www.torontomu.ca/graduate/programs/computer-science/","https://www.torontomu.ca/graduate/future-students/requirements/"], // 31 Toronto Metropolitan University
  ["Digital Futures · MDes","https://gradadmissions.ocadu.ca/program/DIGF","https://gradadmissions.ocadu.ca/apply/application-requirements"], // 32 OCAD University
  ["MMath Computer Science","https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath","https://uwaterloo.ca/future-graduate-students/programs/by-faculty/math/computer-science-master-math-mmath"], // 33 University of Waterloo
  ["Master of Applied Computing","https://www.wlu.ca/programs/science/graduate/applied-computing-mac/index.html","https://www.wlu.ca/academics/faculties/graduate-and-postdoctoral-studies/admissions/assets/resources/english-proficiency.html"], // 34 Wilfrid Laurier University
  ["MSc Computer Science","https://www.eng.mcmaster.ca/cas/degree-options/computer-science-msc/","https://www.eng.mcmaster.ca/future-students/future-graduate-students/how-to-apply/"], // 35 McMaster University
  ["MSc Computer Science","https://www.uoguelph.ca/programs/msc-computer-science","https://calendar.uoguelph.ca/graduate-calendar/general-regulations/admission/application-admission/"], // 36 University of Guelph
  ["MSc Computer Science","https://grad.uwo.ca/admissions/program.cfm?p=37","https://grad.uwo.ca/admissions/program.cfm?p=37"], // 37 Western University
  ["MSc Computer Science","https://www.uwindsor.ca/graduate-studies/494/computer-science","https://www.uwindsor.ca/graduate-studies/494/computer-science"], // 38 University of Windsor
  ["MSc Computer Science","https://brocku.ca/programs/graduate/msc-cosc/","https://brocku.ca/programs/graduate/msc-cosc/"], // 39 Brock University
  ["Master of Computer Science","https://catalogue.uottawa.ca/en/graduate/master-computer-science/","https://www.uottawa.ca/study/graduate-studies/how-to-apply"], // 40 University of Ottawa
  ["Master of Computer Science","https://graduate.carleton.ca/program/computer-science-masters-programs/","https://calendar.carleton.ca/grad/gradregulations/gradregulations.pdf#page=2"], // 41 Carleton University
  ["MSc Computing","https://www.cs.queensu.ca/graduate/msc/index.php",null], // 42 Queen’s University
  ["MSc Computer Science","https://ontariotechu.ca/programs/graduate/science/masters-computer-science/","https://gradstudies.ontariotechu.ca/future_students/application_process_and_requirement/step%203/english-language-proficiency.php/index.php"], // 43 Ontario Tech University
  ["MSc Computer Science","https://www.trentu.ca/futurestudents/program/computer-science-msc","https://www.trentu.ca/graduatestudies/admissions/how-apply/international-applicants"], // 44 Trent University
  ["MSc Computer Science","https://www.rmc-cmr.ca/en/registrars-office/graduate-studies-programmes-offered","https://www.rmc-cmr.ca/en/registrars-office/admission-graduate-studies"], // 45 Royal Military College of Canada
  ["MSc Computer Science","https://www.mcgill.ca/gradapplicants/program/computer-science-msc-non-thesis","https://www.mcgill.ca/compsci/programs/graduate-studies/masters-non-thesis/admission-requirements"], // 46 McGill University
  ["Master of Computer Science (MCompSc)","https://www.concordia.ca/academics/graduate/computer-science-mcompsc.html","https://www.concordia.ca/gradstudies/future-students/how-to-apply/english-language-proficiency.html"], // 47 Concordia University
  ["Maîtrise en informatique","https://admission.umontreal.ca/programmes/maitrise-en-informatique/",null], // 48 Université de Montréal
  ["Maîtrise en informatique","https://etudier.uqam.ca/programme?code=2283",null], // 49 Université du Québec à Montréal
  ["Maîtrise en informatique","https://www.ulaval.ca/etudes/programmes/maitrise-en-informatique",null], // 50 Université Laval
  ["Maîtrise en informatique","https://www.usherbrooke.ca/admission/programme/654/maitrise-en-informatique/",null], // 51 Université de Sherbrooke
  ["MSc Computer Science","https://www.ubishops.ca/academics/faculties-and-schools/faculty-of-natural-sciences-and-mathematics/computer-science/masters-degree-program/graduate-admission/",null], // 52 Bishop’s University
  ["Maîtrise en mathématiques et informatique appliquées","https://oraprdnt.uqtr.uquebec.ca/portail/pgmw001j.generer_pdf?p_cd_pgm=3799",null], // 53 Université du Québec à Trois-Rivières
  ["Maîtrise en informatique","https://www.uqac.ca/programme/3017-maitrise-en-informatique/",null], // 54 Université du Québec à Chicoutimi
  ["Maîtrise en informatique","https://www.uqar.ca/programmes-domaines-detudes/maitrise-en-informatique/",null], // 55 Université du Québec à Rimouski
  ["Maîtrise en ingénierie","https://www.uqat.ca/etudes/ecole-de-genie/maitrise-en-ingenierie/",null], // 56 Université du Québec en Abitibi-Témiscamingue
  ["Maîtrise en informatique","https://uqo.ca/departement-dinformatique-et-dingenierie/maitrise-en-informatique",null], // 57 Université du Québec en Outaouais
  ["Master of Computer Science","https://www.unb.ca/fredericton/cs/grad/masters.html","https://www.unb.ca/gradstudies/admissions/international.html"], // 58 University of New Brunswick
  ["Master of Social Work","https://stu.ca/admission-msw/","https://www.stu.ca/admission-msw/"], // 59 St. Thomas University
  ["Maîtrise ès sciences (informatique)","https://www.umoncton.ca/repertoire/programmes?programme_select=222",null], // 60 Université de Moncton
  ["MSc Biology","https://mta.ca/admissions/how-apply/graduate-students-admissions","https://mta.ca/admissions/how-apply/graduate-students-admissions"], // 61 Mount Allison University
  ["MSc Mathematical and Computational Sciences","https://www.upei.ca/programs/master-science-mathematical-and-computational-sciences","https://calendar.upei.ca/current/chapter/graduate-program-admissions/"], // 62 University of Prince Edward Island
  ["Computer Science (MCSc)","https://apply.dal.ca/portal/program-explorer?cmd=details_page&program=MCSC","https://www.dal.ca/faculty/gradstudies/apply-graduate-studies/admission-requirements/english-requirements.html"], // 63 Dalhousie University
  ["MSc Computing and Data Analytics","https://www.smu.ca/academics/msc-in-computing-and-data-analytics.html","https://www.smu.ca/gradstudies/graduate-studies-language-requirements.html"], // 64 Saint Mary’s University
  ["MSc Applied Human Nutrition","https://www.msvu.ca/academics/graduate-studies-at-the-mount/applied-human-nutrition/program-requirements/","https://www.msvu.ca/academics/university-academic-calendars/graduate-academic-calendar/admissions/"], // 65 Mount Saint Vincent University
  ["MSc Computer Science","https://www2.acadiau.ca/academics/graduate/computer-science.html","https://cs.acadiau.ca/graduate/graduate-faq.html"], // 66 Acadia University
  ["MSc Computer Science","https://www.stfx.ca/programs-courses/programs/master-science-computer-science","https://www.stfx.ca/programs-courses/programs/master-science-computer-science"], // 67 St. Francis Xavier University
  ["Master of Artificial Intelligence and Business Analytics","https://www.cbu.ca/academics/programs/master-of-artificial-intelligence-and-business-analytics/","https://www.cbu.ca/wp-content/uploads/CBU-2026-Viewbook.pdf#page=7"], // 68 Cape Breton University
  ["Master of Design","https://nscad.ca/graduate-programs/master-of-design/","https://nscad.ca/admissions/how-to-apply/graduate-admission-requirements/"], // 69 NSCAD University
  ["Maîtrise en éducation","https://www.usainteanne.ca/etudes/universitaires/programmes/maitrise-en-education",null], // 70 Université Sainte-Anne
  ["MSc Computer Science","https://www.mun.ca/become/graduate/programs-and-courses/computer-science/","https://www.mun.ca/become/graduate/apply-to-memorial/"], // 71 Memorial University of Newfoundland
]
const deadlineSources={
  "3": "https://www.sfu.ca/content/sfu/fas/study/future-graduates/apply/computing-science.html",
  "6": "https://www.ufv.ca/programs/computing/computer-science-msc/",
  "27": "https://mscac.utoronto.ca/apply/",
  "37": "https://www.csd.uwo.ca/graduate/future/faq.html",
  "42": "https://www.cs.queensu.ca/apply/graduate.php",
  "46": "https://www.mcgill.ca/compsci/programs/graduate-studies/masters-non-thesis"
}
const additionalSources={
  "6": "https://www.ufv.ca/programs/computing/computer-science-msc/",
  "28": "https://laurentian.ca/academics/admissions/language-requirements",
  "42": "https://www.cs.queensu.ca/apply/graduate.php",
  "46": "https://www.mcgill.ca/compsci/programs/graduate-studies/masters-non-thesis/admission-requirements",
  "58": "https://www.unb.ca/fredericton/cs/grad/admission.html",
  "66": "https://cs.acadiau.ca/graduate/graduate-faq.html"
}
const sources = {
  "atlantic": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration/how-to-immigrate/job-offer.html",
  "rural": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/rural-franco-pilots/rural-immigration-program/job-offer.html",
  "pgwp": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html",
  "ontario": "https://www.ontario.ca/page/2026-ontario-immigrant-nominee-program-updates",
  "living": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html",
  "fx": "https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/",
  "dli": "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html",
  "rank": "https://edurank.org/geo/ca/",
  "pnp": "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees/express-entry/get-confirm-nomination.html"
}
const streamSources = {
  "AB": "https://www.alberta.ca/aaip-alberta-express-entry-stream-eligibility",
  "BC": "https://www.welcomebc.ca/immigrate-to-b-c/bc-pnp-si-program-guide-may-28-2026-pdf#page=24",
  "MB": "https://immigratemanitoba.com/wp-content/uploads/2022/09/mpnp-policy-guidelines-public.pdf#page=5",
  "NB": "https://www.gnb.ca/en/topic/family-home-community/immigration/provincial-nominee-program/express-entry-stream.html",
  "NL": "https://www.gov.nl.ca/immigration/4-express-entry-skilled-worker-category-eligibility-criteria/",
  "NS": "https://liveinnovascotia.com/sites/default/files/2026-02/Guide-NSNP-Nova%20Scotia%20Express%20Entry-English.pdf#page=21",
  "PE": "https://www.princeedwardisland.ca/en/information/office-of-immigration/pei-express-entry?wbdisable=false",
  "SK": "https://www.saskatchewan.ca/residents/moving-to-saskatchewan/live-in-saskatchewan/by-immigrating/saskatchewan-immigrant-nominee-program/browse-sinp-programs/applicants-international-skilled-workers/innovation-and-tech-talent-pathway",
  "YT": "https://yukon.ca/en/immigration/yukon-nominee-program/apply-express-entry-stream-hire-foreign-worker",
  "ON": "https://www.ontario.ca/page/ontario-workforce-priority-stream",
  "QC": "https://www.quebec.ca/en/education/study-quebec/required-conditions/costs-studies"
}

// Duration, academic minimum, format, co-op. Empty fields are deliberately unknown.
const admission={
  1:['2 years','Normally B+ (76% at UBC) or equivalent','Thesis route'],
  2:['2 years',null,'Thesis or project','Optional'],
  3:[null,null,'Thesis'],
  4:[null,null,'Thesis or project'],
  5:['Normally 2 years',null,'Project or thesis'],
  6:[null,'Related four-year degree and 3.00/4.33 in last 60 credits','Project or thesis'],
  7:['20 months'],
  11:['16–20 months',null,'Hybrid'],
  12:['2 years full-time'],
  13:[null,'Normally 3.0 GPA','Thesis'],
  14:[null,'3.3/4.0 over the last two years','Thesis'],
  15:['24 months full-time',null,null,'Available'],
  21:[null,'Normally 3.30/4.30 in last 30 credits'],
  19:['20 months',null,'Thesis'],
  20:[null,'70% overall and 75% in computing'],
  22:['2 years','Four-year CS degree, or four-year degree with 3.5 GPA and CS minor equivalent','Thesis'],
  23:[null,'3.0 GPA in computing, maths and statistics','Course-based route'],
  24:[null,'B in last 60 credits or two years'],
  25:['2 years · 6 semesters','Four-year related bachelor’s, 75% in last two years','Thesis'],
  26:['Course 1 year · project or thesis 2 years','B in honours CS or equivalent, with prerequisites','Course, project or thesis','Available'],
  27:['16 months','B+ in final bachelor’s year','Applied research and internship'],
  28:[null,'70% (B)','Thesis or coursework'],
  30:[null,'B+ in last two years'],
  31:[null,'3.00/4.33 (B) in last two years'],
  33:['24 months','78% in honours CS, engineering or equivalent','Thesis at entry'],
  34:['16 months for coursework','Four-year honours degree, B+ in final year and CS courses','Coursework or thesis','Available'],
  35:['2 years','B+ (77–79%)','Thesis','Available'],
  36:['24 months','75% in last two years','Thesis'],
  37:['4 terms course · 5 terms thesis or project','78% or B+','Course, thesis or project'],
  38:[null,null,'Thesis','Optional after entry'],
  39:['16 months project · 2 years thesis','75% in last two years of a related four-year degree','Project or thesis'],
  40:[null,'Honours CS or equivalent, B (70%)'],
  41:['2 years',null,'Coursework, project or thesis'],
  42:[null,'Honours degree with first-class (A) standing for international students'],
  43:['About 24 months','B in last two years','Thesis'],
  44:['24 months',null,'Thesis'],
  45:[null,'Civilian entry restricted to Canadian citizens or permanent residents'],
  46:[null,'Normally 3.2/4.0 CGPA and CS background','Non-thesis route'],
  47:['2 years',null,'Thesis'],
  49:['2 years full-time'],
  50:['2 years full-time'],
  52:[null,'Related BSc with 70% (B) or equivalent','Thesis'],
  53:[null,'Relevant degree and 13/20 minimum for studies outside Quebec','Thesis'],
  58:['16–24 months','Normally B+ for thesis or report','Research route','Available'],
  60:['2 years full-time'],
  62:[null,'B in final four semesters'],
  64:['16 months','Four-year CS degree or quantitative equivalent, interview required','8 months study and 8 months paid work'],
  65:[null,'Related bachelor’s degree, B (3.0)'],
  66:['12–16 months','CS degree, B− in required computing and maths courses','Thesis'],
  67:[null,'70% minimum','Thesis'],
  68:['16 months','B in last 60 credits and prerequisite courses'],
  70:['2.5 years part-time'],
  71:['2 years','CS or computer engineering major, 75% overall','Course or thesis']
}
// IELTS overall, component minimum, PTE overall, component minimum, scope.
const scores={
  1:[7,6.5,null,null,'Program'],
  2:[6.5,6,65,60],3:[6.5,6,65,60],4:[6.5,6,65,60],
  5:[6.5,6,null,null,'Program'],11:[7,'Reading and writing 6.5 · others 6.0',65,'Reading and writing 56 · others 50','MBA'],
  12:[7,null,66],13:[7,6.5,68,null,'Computing Science'],
  14:[6.5,6,59],15:[6.5,6,61,60],19:[7,6.5,null,null,'Program'],
  20:[6.5,6,59],22:[6.5,null,61],23:[6.5,null,null,null,'Program'],
  25:[6.5,6,65,60,'Program'],
  26:[6.5,6,58,50],27:[7,6.5,null,null,'Program'],30:[7,null,null,null,'Program'],
  31:[7,null,63],32:[7,7,80,80],33:[6.5,'Writing 6.0 · speaking 6.5',null,null,'Program'],
  34:[6.5,6,59],35:[6.5,5.5,70,null,'Engineering faculty'],
  36:[6.5,null,60,60],37:[6.5,6,null,null,'Program'],
  38:[6.5,'6.0 · only one 6.0 allowed',65,null,'Program'],
  39:[6.5,6,null,null,'Program'],40:[6.5,'6.0 · writing 6.5',60,59],
  41:[6.5,6,null,60],43:[6.5],44:[null,null,60,60],
  46:[6.5,null,null,null,'Computing department'],47:[6.5,6.5,61,53,'Direct English clearance'],
  58:[7,null,65],63:[7,null,65,54],64:[6.5,6,60,50],
  66:[6.5,null,null,null,'Program'],67:[6.5,6,null,null,'Program'],71:[6.5,null,null,58]
}
// Published 2027 application windows for international applicants only.
// Each term holds status as reviewed and an optional ISO deadline.
const intakes={
  1:{September:['Open','2026-12-20']},
  3:{September:['Open','2027-01-19']},
  6:{September:['Open']},
  13:{Fall:['Closed','2026-12-15'],January:['Fall only'],February:['Fall only'],May:['Fall only']},
  25:{Fall:['Open','2027-07-14']},
  26:{January:['Closed'],September:['Open']},
  27:{Fall:['Closed','2026-12-01']},
  34:{Fall:['Open','2027-05-30']},
  36:{January:['Closed'],May:['Closed'],September:['Deadline published','2027-03-01']},
  37:{January:['September only'],February:['September only'],May:['September only'],September:['Open','2027-02-15']},
  42:{September:['Published']},
  46:{Fall:['Closed','2026-12-15']},
  48:{Fall:['Published','2027-02-01']},
  64:{September:['Open','2027-05-01']},
  63:{January:['Closed','2026-08-01'],September:['Open','2027-04-01']}
}
const pathways={
  AB:['Alberta Express Entry · Accelerated Tech','Qualifying Alberta tech employment or offer',null,'Check occupation and employer industry lists','300','Active federal profile and provincial invitation required.'],
  BC:['BC Skilled Worker · EEBC option','Eligible skilled job in BC','2 years skilled work or equivalent',null,null,'Meet provincial requirements and hold a qualifying Express Entry profile.'],
  ON:['Current linked stream not officially confirmed',null,null,null,null,'Ontario closed Human Capital Priorities and its former Express Entry streams. Do not count on an invitation through them.'],
  QC:['No Quebec PNP','Not applicable','Not applicable','Not applicable','Not applicable','Quebec selects skilled workers separately. Quebec selection does not award the federal nomination bonus.'],
  NB:['New Brunswick Express Entry',null,'1 continuous year in one qualifying NOC in the last 10 years',null,null,'Meet your pathway, CLB 7 and the provincial 67/100 grid. This grid is separate from federal CRS.'],
  NL:['NL Express Entry Skilled Worker','Full-time skilled job or offer for at least a year with extension prospects',null,null,null,'Must qualify for the federal pool and meet Newfoundland and Labrador selection criteria.'],
  NS:['Nova Scotia Express Entry',null,'1,560 hours of qualifying paid work in Nova Scotia within 3 years',null,null,'Check eligible skilled work and current provincial intake restrictions.'],
  PE:['PEI Express Entry',null,null,null,null,'Check work permit conditions and provincial invitation priorities before filing an expression of interest.'],
  SK:['Innovation and Tech Talent · Express Entry','Permanent full-time work in an eligible Saskatchewan role','6 months with supporting employer or qualifying experience of a year in the past 5 years','Examples include NOC 21230, 21231 and 21232',null,'Confirm duties, employer approval and federal pool status.'],
  YT:['Yukon Express Entry','Yukon employer sponsorship required',null,null,null,'The employer and candidate apply together after invitation.'],
  MB:[null,null,null,null,null,'Confirm the current Manitoba selection route and whether it supports Express Entry before relying on a nomination.']
}
const feeSources={
  "1": "https://www.grad.ubc.ca/prospective-students/graduate-degree-programs/master-of-science-computer-science",
  "2": "https://www.uvic.ca/graduate/finances/tuition-costs/",
  "4": "https://www.unbc.ca/programs-and-admissions/graduate/tuition-and-fees",
  "5": "https://truworld.tru.ca/truworld/future-students/fees.html",
  "6": "https://international.ufv.ca/future-students/tuition-scholarships-jobs/tuition-fees-future-students/",
  "10": "https://www.royalroads.ca/student-life/tuition-fees/search-tuition-fees",
  "11": "https://www.twu.ca/academics/office-registrar/tuition-fees",
  "12": "https://ecuad.ca/tuition-fees-graduate/",
  "13": "https://www.ualberta.ca/en/graduate-studies/fees-funding/tuition-fees/instructional-fees-international.html",
  "15": "https://www.ulethbridge.ca/financial-services/fee-schedules",
  "18": "https://www.athabascau.ca/calendar/graduate/fst/master-of-science-in-information-systems.html",
  "19": "https://grad.usask.ca/programs/computer-science.php",
  "20": "https://www.uregina.ca/graduate-studies-research/future-students/tuition-and-fees.html",
  "21": "https://www.brandonu.ca/future-students/tuition/",
  "22": "https://umanitoba.ca/registrar/tuition-fees/graduate",
  "24": "https://www.heartsoffreedom.cmu.ca/financial/tuition-fees",
  "25": "https://algomau.ca/students/tuition-scholarships-financial-aid/graduate-programs-tuition-awards-and-funding/",
  "26": "https://www.lakeheadu.ca/students/finances/student-fees/fees/graduate-fees/2026-2027/node/349412",
  "28": "https://laurentian.ca/academics/international/master-computational-sciences-coursebased",
  "29": "https://www.nipissingu.ca/departments/student-financial-services/fees-and-payments/grad-tuition-fees/graduate-international",
  "30": "https://www.futurestudents.yorku.ca/financing-your-degree/tuition-fees",
  "31": "https://www.torontomu.ca/current-students/tuition-fees/graduate/",
  "32": "https://gradadmissions.ocadu.ca/afford/tuition-fees",
  "33": "https://uwaterloo.ca/finance/masters-and-phd-program-tuition-fall-2026-international-0",
  "34": "https://students.wlu.ca/finances/tuition-and-fees/fees-breakdown/tuition-fees.html",
  "35": "https://registrar.mcmaster.ca/fees/graduate/",
  "36": "https://www.uoguelph.ca/registrar/finances-fees/tuition-fees/guelph-grad",
  "40": "https://www.uottawa.ca/study/fees-financial-support/university-fees/estimating-total-university-fees",
  "41": "https://carleton.ca/studentaccounts/tuition-fees/grad-per-cred_f26w27_intl/",
  "42": "https://www.queensu.ca/registrar/tuition-fees/graduate",
  "45": "https://www.rmc-cmr.ca/en/registrars-office/rmcc-academic-fees?wbdisable=true",
  "47": "https://www.concordia.ca/students/financial/tuition-fees/rates/grad.html",
  "48": "https://admission.umontreal.ca/programmes/maitrise-en-informatique/",
  "49": "https://etudier.uqam.ca/programme?code=2283",
  "50": "https://www.ulaval.ca/etudes/programmes/maitrise-en-informatique",
  "51": "https://www.usherbrooke.ca/admission/couts-et-aide-financiere/frais-scolarite/personnes-etudiantes-internationales",
  "52": "https://www.ubishops.ca/admissions/tuition-and-fees/",
  "54": "https://www.uqac.ca/srf/droits-de-scolarite-et-autres-frais/",
  "55": "https://www.uqar.ca/programmes-domaines-detudes/maitrise-en-informatique/",
  "56": "https://www.uqat.ca/admission//frais-de-scolarite/internationaux/",
  "59": "https://www.stu.ca/future-students/tuition/",
  "61": "https://mta.ca/current-students/student-finances/tuition-fees-and-payments",
  "62": "https://www.upei.ca/fees?field_faculty_department_tid=9&field_level_value=graduate&field_time_value=fulltime&field_type_value=international",
  "66": "https://www2.acadiau.ca/student-services/student-accounts/tuition-fees/full-time-student-fees.html",
  "67": "https://www.stfx.ca/student-accounts",
  "68": "https://www.cbu.ca/current-students/student-finance-hub/tuition-and-fees/",
  "69": "https://nscad.ca/tuition/",
  "70": "https://www.usainteanne.ca/etudiants/questions-financieres/frais-detudes",
  "71": "https://www.mun.ca/become/graduate/programs-and-courses/computer-science/"
}
// Annual, program total, note. Where stated, planning estimates hold tuition constant.
const tuition={
  1:[10283.28,null,'First year only, before awards.'],
  13:[10518.72,null,'Standard thesis rate for 2026–27 entrants. Confirm billing category.'],
  19:[12837,null,'2026–27 international thesis rate.'],
  64:[null,42000,'University estimate including fees for September 2027 entry.'],
  25:[8049.30*3,8049.30*6,'Estimate using the 2026–27 thesis rate of CAD 8,049.30 per term for 3 terms a year and 6 terms total.'],
  26:[8708.33*3,null,'Estimate for 3 terms at CAD 8,708.33 per term in 2026–27. Total depends on route.'],
  27:[null,90050,'September 2026 cohort estimate including fees. The 2027 rate is unconfirmed.'],
  28:[16355.45,32710.90,'University estimate for the two-year course-based route.'],
  71:[null,null,'International MSc tuition is CAD 1,734–2,600 per semester.']
}

const intakeNotes={
  2:'Recurring application targets are June 15 for January, October 15 for May and December 15 for September. Confirm the cycle.',
  6:'Rolling review. Seats may fill early.',
  22:'Annual international deadline for September is December 1. Confirm the cycle.',
  25:'Documents due 28 July 2027.',
  28:'The course route lists January, May and September. Check 2027 availability.',
  33:'Recurring deadlines are June 1 for January, October 1 for May and December 1 for September. Confirm the specific cycle.',
  34:'The displayed deadline is for coursework. For fall 2027, co-op closes 15 January and thesis closes 31 January 2027.',
  38:'Annual deadlines are April 15 for fall, August 15 for winter and December 15 for summer. Confirm the cycle.',
  42:'Funding consideration closes 15 January 2027. This is a separate funding cutoff.',
  46:'The non-thesis route lists fall entry only.',
  47:'International deadlines are March 1 for fall, July 1 for winter and November 1 for summer. Confirm the cycle.',
  50:'Fall and winter terms listed. Verify dates for 2027.',
  51:'Fall, winter and summer vary by route.',
  62:'Published deadlines are July 1 for fall, November 1 for winter and March 1 for summer. Confirm international timing.',
  64:'Documents due 31 May 2027. Admission may close at capacity.',
  71:'The MSc lists December 1 for fall and April 1 for winter. Check the route and cycle.'
}

// City benchmarks apply across campuses in the same city; each source has its own assumptions.
const livingCosts={
  "Vancouver": [
    2200,
    null,
    "UBC visiting student budget minimum",
    "https://goglobal.ubc.ca/go-global/coming-ubc/visiting-international-research-students/virs-fee-imed-budgeting"
  ],
  "Saskatoon": [
    1700,
    2500,
    "USask exchange student estimate",
    "https://students.usask.ca/international/exchange-students.php"
  ],
  "Toronto": [
    2025,
    null,
    "U of T low-end off-campus monthly budget, excluding books and emergency funds",
    "https://www.studentlife.utoronto.ca/task/living-costs-in-toronto/"
  ],
  "Waterloo": [
    2121,
    3071,
    "University of Waterloo single graduate student estimate",
    "https://uwaterloo.ca/future-graduate-students/funding/living-costs-and-housing"
  ],
  "Montréal": [
    1807,
    3171,
    "McGill graduate student budget range",
    "https://www.mcgill.ca/macdonald/graduate-studies/funding"
  ],
  "St. John’s": [
    1695.8333333333333,
    null,
    "Memorial 2025–26 housing, food and personal costs divided by 12",
    "https://www.mun.ca/become/graduate/tuition-fees-and-funding/cost-of-living/"
  ]
}
