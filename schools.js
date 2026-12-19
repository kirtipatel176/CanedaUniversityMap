// Approximate campus coordinates. DLI and institution type from IRCC, world rank from EduRank 2026.
const schools = `
YT|Whitehorse|Yukon University|60.75|-135.1|Yukon||O19604209351|Public|yukonu.ca
BC|Vancouver|University of British Columbia|49.26|-123.25|UBC|29|O19330231062|Public|ubc.ca
BC|Victoria|University of Victoria|48.46|-123.31||289|O19280533442|Public|uvic.ca
BC|Burnaby|Simon Fraser University|49.279|-122.92||129|O18781994282|Public|sfu.ca
BC|Prince George|University of Northern British Columbia|53.89|-122.81||1544|O19283889692|Public|unbc.ca
BC|Kamloops|Thompson Rivers University|50.67|-120.36||2119|O19395299610|Public|tru.ca
BC|Abbotsford|University of the Fraser Valley|49.03|-122.29||2616|O19395299642|Public|ufv.ca
BC|Nanaimo|Vancouver Island University|49.16|-123.97||2351|O19395299688|Public|viu.ca
BC|North Vancouver|Capilano University|49.32|-123.02||3758|O19280078102|Public|capilanou.ca
BC|Surrey|Kwantlen Polytechnic University|49.13|-122.87||2851|O19350676872|Public|kpu.ca
BC|Victoria|Royal Roads University|48.43|-123.47||2585|O19330635812|Public|royalroads.ca
BC|Langley|Trinity Western University|49.14|-122.6||2685|O19347055392|Private|twu.ca
BC|Vancouver|Emily Carr University of Art + Design|49.268|-123.094||3941|O19361259712|Public|ecuad.ca
AB|Edmonton|University of Alberta|53.523|-113.526|U of Alberta|68|O19257171832|Public|ualberta.ca
AB|Calgary|University of Calgary|51.078|-114.13|U of Calgary|111|O18886830282|Public|ucalgary.ca
AB|Lethbridge|University of Lethbridge|49.68|-112.87||1328|O18776949622|Public|ulethbridge.ca
AB|Edmonton|MacEwan University|53.547|-113.505||2139|O19092022262|Public|macewan.ca
AB|Calgary|Mount Royal University|51.01|-114.13||2005|O18761482032|Public|mtroyal.ca
AB|Athabasca|Athabasca University|54.72|-113.31|||O19092373272|Public|athabascau.ca
SK|Saskatoon|University of Saskatchewan|52.13|-106.63|U of Saskatchewan|297|O19425660421|Public|usask.ca
SK|Regina|University of Regina|50.42|-104.59||864|O19425660270|Public|uregina.ca
MB|Brandon|Brandon University|49.84|-99.96|Brandon|2023|O19201298932|Public|brandonu.ca
MB|Winnipeg|University of Manitoba|49.81|-97.14|U of Manitoba|248|O19091528512|Public|umanitoba.ca
MB|Winnipeg|University of Winnipeg|49.89|-97.153||1167|O19147986012|Public|uwinnipeg.ca
MB|Winnipeg|Canadian Mennonite University|49.86|-97.23||5566|O19021102272|Private|cmu.ca
ON|Sault Ste. Marie|Algoma University|46.504|-84.28|Algoma University|3428|O19395422197|Public|algomau.ca
ON|Thunder Bay|Lakehead University|48.42|-89.26|Lakehead|1270|O19396019447|Public|lakeheadu.ca
ON|Toronto|University of Toronto|43.663|-79.395|U of Toronto|14|O19332746152|Public|utoronto.ca
ON|Sudbury|Laurentian University|46.47|-80.97||1401|O19304259382|Public|laurentian.ca
ON|North Bay|Nipissing University|46.34|-79.49||2726|O19395535971|Public|nipissingu.ca
ON|Toronto|York University|43.773|-79.5||205|O19361109242|Public|yorku.ca
ON|Toronto|Toronto Metropolitan University|43.657|-79.378||496|O19395677651|Public|torontomu.ca
ON|Toronto|OCAD University|43.653|-79.391||2577|O19332928222|Public|ocadu.ca
ON|Waterloo|University of Waterloo|43.472|-80.545||106|O19305471522|Public|uwaterloo.ca
ON|Waterloo|Wilfrid Laurier University|43.475|-80.526||794|O19395164307|Public|wlu.ca
ON|Hamilton|McMaster University|43.26|-79.92||134|O19395535729|Public|mcmaster.ca
ON|Guelph|University of Guelph|43.53|-80.23||315|O19305391192|Public|uoguelph.ca
ON|London|Western University|43.01|-81.27||141|O19375892122|Public|uwo.ca
ON|Windsor|University of Windsor|42.31|-83.06||661|O19358946722|Public|uwindsor.ca
ON|St. Catharines|Brock University|43.12|-79.25||838|O19394569014|Public|brocku.ca
ON|Ottawa|University of Ottawa|45.423|-75.68||172|O19397188593|Public|uottawa.ca
ON|Ottawa|Carleton University|45.38|-75.7||311|O19332687812|Public|carleton.ca
ON|Kingston|Queen’s University|44.225|-76.496||680|O19376023352|Public|queensu.ca
ON|Oshawa|Ontario Tech University|43.945|-78.896||1447|O19315945002|Public|ontariotechu.ca
ON|Peterborough|Trent University|44.36|-78.29||1211|O19395164223|Public|trentu.ca
ON|Kingston|Royal Military College of Canada|44.23|-76.47||2362|O19993856974|Public|rmc-cmr.ca
QC|Montréal|McGill University|45.504|-73.577|McGill|35|O19359011033|Public|mcgill.ca
QC|Montréal|Concordia University|45.497|-73.579||373|O19359011007|Public|concordia.ca
QC|Montréal|Université de Montréal|45.504|-73.615||126|O19359011045|Public|umontreal.ca
QC|Montréal|Université du Québec à Montréal|45.513|-73.56||379|O19359011134|Public|uqam.ca
QC|Québec City|Université Laval|46.78|-71.28||177|O19359011020|Public|ulaval.ca
QC|Sherbrooke|Université de Sherbrooke|45.38|-71.93||474|O19359011083|Public|usherbrooke.ca
QC|Sherbrooke|Bishop’s University|45.365|-71.845||2234|O19359010995|Public|ubishops.ca
QC|Trois-Rivières|Université du Québec à Trois-Rivières|46.35|-72.58||1276|O19359011172|Public|uqtr.ca
QC|Saguenay|Université du Québec à Chicoutimi|48.42|-71.05||1398|O19359011122|Public|uqac.ca
QC|Rimouski|Université du Québec à Rimouski|48.45|-68.51||1906|O19359011159|Public|uqar.ca
QC|Rouyn-Noranda|Université du Québec en Abitibi-Témiscamingue|48.23|-79||2525|O19359011109|Public|uqat.ca
QC|Gatineau|Université du Québec en Outaouais|45.42|-75.74||2076|O19359011146|Public|uqo.ca
NB|Fredericton|University of New Brunswick|45.95|-66.64|UNB|609|O19348802512|Public|unb.ca
NB|Fredericton|St. Thomas University|45.946|-66.65||3267|O19391556376|Public|stu.ca
NB|Moncton|Université de Moncton|46.106|-64.78||1711|O19391556532|Public|umoncton.ca
NB|Sackville|Mount Allison University|45.9|-64.37||1818|O19273922302|Public|mta.ca
PE|Charlottetown|University of Prince Edward Island|46.26|-63.14||1492|O19220071452|Public|upei.ca
NS|Halifax|Dalhousie University|44.637|-63.59|Dalhousie|233|O19209939282|Public|dal.ca
NS|Halifax|Saint Mary’s University|44.63|-63.58||1446|O19021279692|Public|smu.ca
NS|Halifax|Mount Saint Vincent University|44.67|-63.65||2465|O19301947442|Public|msvu.ca
NS|Wolfville|Acadia University|45.088|-64.37||1513|O19391556792|Public|acadiau.ca
NS|Antigonish|St. Francis Xavier University|45.62|-61.99||1537|O19391556899|Public|stfx.ca
NS|Sydney|Cape Breton University|46.17|-60.09||2744|O19391556824|Public|cbu.ca
NS|Halifax|NSCAD University|44.65|-63.57||5042|O19021269652|Public|nscad.ca
NS|Church Point|Université Sainte-Anne|44.33|-66.12||5295|O19391556726|Public|usainteanne.ca
NL|St. John’s|Memorial University of Newfoundland|47.57|-52.73|Memorial|469|O19440995346|Public|mun.ca
`.trim().split('\n').map((line,id)=>{
  const [province,city,name,lat,lon,short,num,dli,type,domain]=line.split('|')
  const area=['NB','PE','NS','NL'].includes(province)?'atlantic':
    ['Brandon','North Bay','Sudbury','Sault Ste. Marie','Thunder Bay'].includes(city)?'rural':
    ['Toronto','Montréal','Vancouver','North Vancouver','Burnaby','Surrey','Langley','Calgary','Edmonton','Winnipeg','Ottawa','Gatineau','Hamilton','Québec City','London','Kitchener','Waterloo','Victoria','Windsor','Saskatoon','Regina','Oshawa','Sherbrooke','Kingston','Guelph'].includes(city)?'metro':'other'
  return {id,province,city,name,lat:+lat,lon:+lon,short,rank:num?Number(num).toLocaleString('en-CA'):'',dli,type,domain,area}
})
const provincialSites = {
  "AB": "https://www.alberta.ca/alberta-advantage-immigration-program",
  "BC": "https://www.welcomebc.ca/immigrate-to-b-c/about-the-bc-provincial-nominee-program",
  "MB": "https://immigratemanitoba.com/mpnp/",
  "NB": "https://www.gnb.ca/en/topic/family-home-community/immigration/provincial-nominee-program.html",
  "NL": "https://www.gov.nl.ca/immigration/immigrating-to-newfoundland-and-labrador/provincial-nominee-program/overview/",
  "NT": "https://www.immigratenwt.ca/immigrate-here",
  "NS": "https://liveinnovascotia.com/",
  "ON": "https://www.ontario.ca/page/ontario-immigrant-nominee-program-oinp",
  "PE": "https://www.princeedwardisland.ca/en/topic/immigrate-to-pei-as-a-worker",
  "SK": "https://www.saskatchewan.ca/residents/moving-to-saskatchewan/live-in-saskatchewan/by-immigrating/saskatchewan-immigrant-nominee-program",
  "YT": "https://yukon.ca/en/immigration/apply-immigrate-yukon/immigrate-yukon",
  "QC": "https://www.quebec.ca/en/immigration"
}
