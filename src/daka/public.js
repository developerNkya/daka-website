import { databaseEnabled, databaseEnquiry, databaseListings } from "./public-database.js"
import { previewRepository } from "./repository.js"
import "./public.css"
import asset0 from "./assets/bond.webp"
import asset1 from "./assets/finance.webp"
import asset2 from "./assets/hero.webp"
import asset3 from "./assets/local-apartment.webp"
import asset4 from "./assets/local-chickens.webp"
import asset5 from "./assets/local-clothes.webp"
import asset6 from "./assets/local-house.webp"
import asset7 from "./assets/people.webp"
import asset8 from "./assets/procurement.webp"
import asset9 from "./assets/trade.webp"
import asset10 from "./assets/logo.png"
const $=s=>document.querySelector(s);
let main;
let dialogue;
const readLanguage=()=>{try{return localStorage.getItem("daka-language")==="sw"?"sw":"en"}catch{return "en"}};
const saveLanguage=value=>{try{localStorage.setItem("daka-language",value)}catch{/* Keep the selection for this session. */}};
let language=readLanguage();
let selectedRole="buyer", marketCategory="all", route="home", enquiryService="General";
const t=(en,sw)=>language==="sw"?(sw||en):en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const embeddedAssets = { "bond": asset0, "finance": asset1, "hero": asset2, "local-apartment": asset3, "local-chickens": asset4, "local-clothes": asset5, "local-house": asset6, "people": asset7, "procurement": asset8, "trade": asset9, "logo": asset10 }
const asset=n=>embeddedAssets[n];
const LOGO = asset("logo")
const serviceData={
 procurement:{
  label:["Procurement & Supply Chains","Ununuzi na Minyororo ya Ugavi"],
  tagline:["Smarter procurement. Stronger supplier connections.","Ununuzi bora. Mahusiano imara na wasambazaji."],
  desc:["Connect procurement teams and suppliers through a clearer path from discovery to delivery. Find relevant opportunities, express interest and compare commercial responses.","Unganisha wanunuzi na wasambazaji kupitia njia iliyo wazi kutoka kutafuta fursa hadi kusafirisha bidhaa. Tafuta fursa, onesha nia na linganisha majibu ya kibiashara."],
  image:"procurement",alt:"Business professional reviewing procurement documents",
  heading:["A clearer way to buy and supply.","Njia iliyo wazi ya kununua na kusambaza."],
  intro:["DaKa World’s proposed procurement experience brings buyers and suppliers into a structured commercial process, keeping the parties responsible for their own decisions and contractual commitments.","Mfumo unaopendekezwa wa DaKa World unawaunganisha wanunuzi na wasambazaji kwa mchakato ulio wazi, huku kila upande ukiwajibika kwa maamuzi na mikataba yake."],
  features:[
   [["For buyers","Kwa wanunuzi"],["Define what you need, share specifications and request comparable quotations from relevant suppliers.","Eleza unachohitaji, toa maelezo na omba nukuu za bei zinazoweza kulinganishwa."]],
   [["For suppliers","Kwa wasambazaji"],["Discover suitable tenders, present your capabilities and respond to purchasing requirements.","Tambua zabuni zinazofaa, eleza uwezo wako na jibu mahitaji ya ununuzi."]],
   [["From order to delivery","Kutoka oda hadi uwasilishaji"],["A planned workflow can support the authorised purchase order, financing referrals and delivery tracking.","Utaratibu unaopangwa unaweza kusaidia oda rasmi, rufaa za ufadhili na ufuatiliaji wa uwasilishaji."]]
  ],
  checklist:[["Your role as buyer or supplier","Jukumu lako kama mnunuzi au msambazaji"],["Product or service specification","Maelezo ya bidhaa au huduma"],["Quantity, location and required timing","Kiasi, eneo na muda unaohitajika"],["Indicative budget or offer, where available","Makadirio ya bajeti au bei, yakipatikana"]],
  notice:["Procurement transactions and awards remain subject to the buyer’s authority, applicable rules and agreement between the parties.","Maamuzi ya zabuni na ununuzi yanabaki chini ya mamlaka ya mnunuzi, kanuni husika na makubaliano ya wahusika."],
  action:["Explore procurement","Chunguza ununuzi"]
 },
 trade:{
  label:["International Trade","Biashara ya Kimataifa"],
  tagline:["Reach beyond borders.","Fikia masoko nje ya mipaka."],
  desc:["Source products, discover export possibilities and connect with prospective buyers and suppliers in international markets.","Tafuta bidhaa, tambua fursa za kuuza nje na ungana na wanunuzi na wasambazaji watarajiwa katika masoko ya kimataifa."],
  image:"trade",alt:"Cargo ship and containers at an international port",
  heading:["Trade across markets, with clarity.","Fanya biashara katika masoko kwa uwazi."],
  intro:["Starting in Tanzania, DaKa World is designed to connect businesses with commercial counterparts across Africa and beyond, from a specific sourcing requirement to an international sales opportunity.","Kuanzia Tanzania, DaKa World imeundwa kuunganisha biashara na washirika wa kibiashara barani Afrika na kwingineko, kutoka hitaji la bidhaa hadi fursa ya mauzo ya kimataifa."],
  features:[
   [["Importers and buyers","Waagizaji na wanunuzi"],["Specify the goods you need, quantities, destination, delivery timing and commercial requirements.","Eleza bidhaa, kiasi, mahali pa kupeleka, muda na masharti ya kibiashara."]],
   [["Exporters and suppliers","Wauzaji nje na wasambazaji"],["Present your product catalogue, capacity, country of origin and proposed delivery terms.","Wasilisha orodha ya bidhaa, uwezo, nchi ya asili na masharti ya uwasilishaji."]],
   [["A connected trade pathway","Njia iliyounganishwa ya biashara"],["Explore introductions to logistics, inspection and financing specialists as the relevant arrangements become available.","Chunguza utambulisho kwa wataalamu wa usafirishaji, ukaguzi na ufadhili pale mipango husika itakapopatikana."]]
  ],
  checklist:[["Product and specifications","Bidhaa na maelezo yake"],["Quantity and destination country","Kiasi na nchi ya mwisho"],["Delivery terms and timing","Masharti na muda wa uwasilishaji"],["Buyer or supplier profile","Wasifu wa mnunuzi au msambazaji"]],
  notice:["Commercial agreements, customs, logistics and settlement remain the responsibility of the relevant parties and authorised providers.","Mikataba ya biashara, forodha, usafirishaji na malipo ni wajibu wa wahusika na watoa huduma walioidhinishwa."],
  action:["Explore international trade","Chunguza biashara ya kimataifa"]
 },
 bonds:{
  label:["Bond Secondary Market","Soko la Pili la Hatifungani"],
  tagline:["Discover potential bond counterparts privately.","Tambua wahusika wa hatifungani kwa faragha."],
  desc:["Explore potential buying and selling interests in existing bonds through a discreet, structured discovery and referral pathway.","Chunguza nia za kununua au kuuza hatifungani zilizopo kupitia njia ya faragha ya utambulisho na rufaa."],
  image:"bond",alt:"Investment professional reviewing fixed income information",
  heading:["A private route to bond opportunities.","Njia ya faragha ya fursa za hatifungani."],
  intro:["The proposed bond discovery service is designed to bring compatible indications of interest together before a referral to a licensed intermediary. It is not a trading venue, an investment recommendation or an execution service.","Huduma inayopendekezwa inalenga kuunganisha nia zinazolingana kabla ya rufaa kwa mpatanishi mwenye leseni. Si soko la utekelezaji wa miamala wala ushauri wa uwekezaji."],
  features:[
   [["Indicate your interest","Eleza nia yako"],["Specify whether you are exploring a purchase or sale, the instrument, indicative amount, price or yield and preferred timing.","Eleza kama unataka kununua au kuuza, aina ya hatifungani, kiasi, bei au mavuno na muda unaopendelea."]],
   [["Confidential discovery","Utambuzi wa faragha"],["The intended matching process protects counterparty identities until the relevant parties consent to an introduction.","Mchakato unaolengwa unalinda utambulisho wa wahusika hadi watakapokubali kutambulishwa."]],
   [["Licensed execution","Utekelezaji wenye leseni"],["Any execution, custody and settlement must be undertaken by the appropriate authorised intermediaries.","Utekelezaji, utunzaji na malipo ya miamala hufanywa na wapatanishi wanaoidhinishwa."]]
  ],
  checklist:[["Buying or selling interest","Nia ya kununua au kuuza"],["Instrument and maturity, if known","Hatifungani na ukomavu wake, ikijulikana"],["Indicative amount and price or yield","Makadirio ya kiasi na bei au mavuno"],["Preferred timing and consent to referral","Muda unaopendelea na ridhaa ya rufaa"]],
  notice:["All indications are nonbinding. This concept does not display live prices, quotes or orders. The service is subject to regulatory and operational clearance before activation.","Nia zote si ahadi ya kisheria. Toleo hili halionyeshi bei, nukuu au oda halisi. Huduma inategemea idhini za kisheria na kiutendaji kabla ya kuanza."],
  action:["Explore bond opportunities","Chunguza fursa za hatifungani"]
 },
 finance:{
  label:["Financial Hub","Kitovu cha Fedha"],
  tagline:["Finance the opportunity. Deliver with confidence.","Fadhili fursa. Tekeleza kwa kujiamini."],
  desc:["Explore financing pathways for confirmed orders, working capital and projects through relevant financing partners.","Chunguza njia za ufadhili kwa oda zilizothibitishwa, mtaji wa uendeshaji na miradi kupitia washirika husika wa fedha."],
  image:"finance",alt:"Business owner and financial professional discussing a commercial proposal",
  heading:["Link commercial needs with capital.","Unganisha mahitaji ya biashara na mtaji."],
  intro:["A dedicated pathway for businesses, procurement teams and project owners to structure their needs and explore a referral to a suitable financing provider.","Njia maalumu kwa biashara, timu za ununuzi na wamiliki wa miradi kueleza mahitaji yao na kuchunguza rufaa kwa mtoa ufadhili anayefaa."],
  features:[
   [["Purchase order financing","Ufadhili wa oda za ununuzi"],["Present a confirmed purchase order and the resources needed to source, supply or deliver the goods or services.","Wasilisha oda iliyothibitishwa na rasilimali zinazohitajika kupata, kusambaza au kuwasilisha bidhaa au huduma."]],
   [["Supplier funding","Ufadhili wa wasambazaji"],["Explore working capital needs associated with fulfilling an order and managing the period before payment.","Chunguza mahitaji ya mtaji wa uendeshaji yanayohusiana na kutimiza oda na kusubiri malipo."]],
   [["Project financing enquiries","Maombi ya ufadhili wa miradi"],["Describe a project’s purpose, funding requirement and expected milestones for partner consideration.","Eleza lengo la mradi, mahitaji ya fedha na hatua zinazotarajiwa ili washirika waweze kutathmini."]]
  ],
  checklist:[["Business or project profile","Wasifu wa biashara au mradi"],["Purpose and indicative financing need","Lengo na makadirio ya ufadhili"],["Order or project information","Taarifa ya oda au mradi"],["Expected delivery and cash flow timing","Muda wa uwasilishaji na mtiririko wa fedha"]],
  notice:["DaKa World does not lend or guarantee financing. The relevant financing provider independently evaluates applications, determines eligibility and makes all credit decisions.","DaKa World haitoi mikopo wala kudhamini ufadhili. Mtoa ufadhili husika hutathmini maombi, ustahiki na kufanya maamuzi yote ya mikopo."],
  action:["Discover Financial Hub","Chunguza Kitovu cha Fedha"]
 },
 technology:{
  label:["Technology Solutions","Suluhisho za Teknolojia"],
  tagline:["Build the systems that move business forward.","Jenga mifumo inayoendeleza biashara."],
  desc:["Explore enterprise software, integration, automation and digital infrastructure through DaKa Technologies Limited, an independent technology company.","Chunguza programu za biashara, ujumuishaji, uendeshaji otomatiki na miundombinu ya kidijitali kupitia DaKa Technologies Limited, kampuni huru ya teknolojia."],
  image:"people",alt:"Commercial professionals meeting in a modern workplace",
  heading:["Technology as an enabler.","Teknolojia kama nyenzo ya maendeleo."],
  intro:["DaKa World leads the commercial opportunity ecosystem. DaKa Technologies Limited is a separate operating company, delivering technology services to DaKa World and other organisations.","DaKa World inaongoza mfumo wa fursa za kibiashara. DaKa Technologies Limited ni kampuni tofauti inayotoa huduma za teknolojia kwa DaKa World na mashirika mengine."],
  features:[
   [["Enterprise software","Programu za biashara"],["Discuss tailored applications and workflows for your organisation’s operational needs.","Jadili programu na michakato inayolingana na mahitaji ya shirika lako."]],
   [["Systems integration","Ujumuishaji wa mifumo"],["Explore ways to connect applications, simplify processes and manage the movement of information.","Chunguza njia za kuunganisha programu, kurahisisha michakato na kusimamia taarifa."]],
   [["Digital transformation","Mabadiliko ya kidijitali"],["Identify practical opportunities for automation, data and intelligent solutions.","Tambua fursa za uendeshaji otomatiki, data na suluhisho za akili."]]
  ],
  checklist:[["Organisation and industry","Shirika na sekta"],["Existing systems or processes","Mifumo au michakato iliyopo"],["Business challenge to solve","Changamoto ya biashara"],["Expected outcomes and project timeframe","Matokeo na muda wa mradi"]],
  notice:["Technology engagements are scoped and contracted with the responsible entity. Capabilities and delivery arrangements are subject to confirmation.","Miradi ya teknolojia huainishwa na kuingia mikataba na kampuni inayohusika. Uwezo na mipango ya utekelezaji huthibitishwa."],
  action:["Discuss a technology project","Jadili mradi wa teknolojia"]
 },
 intelligence:{
  label:["Data & Intelligence","Data na Uchanganuzi"],
  tagline:["Turn information into commercial insight.","Geuza taarifa kuwa maarifa ya biashara."],
  desc:["Explore planned tools for opportunity monitoring, commercial comparison and informed business decisions.","Chunguza zana zinazopangwa kwa ufuatiliaji wa fursa, kulinganisha biashara na maamuzi yenye taarifa."],
  image:"procurement",alt:"Professional analysing commercial information",
  heading:["A more informed view of opportunity.","Mtazamo wenye taarifa zaidi kuhusu fursa."],
  intro:["As DaKa’s ecosystem develops, data and intelligence capabilities are intended to make authorised commercial information easier to interpret, compare and act upon.","Mfumo wa DaKa unapokua, uwezo wa data na uchanganuzi unalenga kurahisisha kufasiri, kulinganisha na kutumia taarifa za biashara zinazoruhusiwa."],
  features:[
   [["Market intelligence","Maarifa ya soko"],["Explore relevant market signals and opportunity categories through planned analytics.","Chunguza ishara za soko na makundi ya fursa kupitia uchanganuzi unaopangwa."]],
   [["Procurement insights","Maarifa ya ununuzi"],["Compare bids and monitor commercial progress using structured, authorised information.","Linganisha zabuni na fuatilia maendeleo ya biashara kwa taarifa zilizoidhinishwa."]],
   [["Institutional reporting","Ripoti za taasisi"],["Discuss potential dashboards and reporting requirements for commercial and operational decisions.","Jadili dashibodi na mahitaji ya ripoti kwa maamuzi ya biashara na uendeshaji."]]
  ],
  checklist:[["Information needs","Mahitaji ya taarifa"],["Approved sources of data","Vyanzo vya data vilivyoidhinishwa"],["Desired reports or dashboards","Ripoti au dashibodi zinazotakiwa"],["Business audience and decision context","Watumiaji na maamuzi ya biashara"]],
  notice:["Data and intelligence features are planned. No live market data, recommendations or metrics are represented here.","Vipengele vya data na uchanganuzi vinapangwa. Hakuna taarifa halisi za soko, mapendekezo au takwimu zilizowasilishwa hapa."],
  action:["Register analytics interest","Andikisha nia ya uchanganuzi"]
 },
 partnerships:{
  label:["Strategic Partnerships","Ushirikiano wa Kimkakati"],
  tagline:["Open new markets together.","Fungua masoko mapya kwa pamoja."],
  desc:["Build complementary opportunities with DaKa World through distribution, institutional collaboration and integrated services.","Jenga fursa zinazokamilishana na DaKa World kupitia usambazaji, ushirikiano wa taasisi na huduma jumuishi."],
  image:"people",alt:"Business professionals discussing collaboration",
  heading:["A network built through collaboration.","Mtandao unaojengwa kwa ushirikiano."],
  intro:["DaKa World invites banks, insurers, industry associations, logistics specialists, professional service providers and institutions to explore practical areas of mutual value.","DaKa World inakaribisha benki, bima, vyama vya sekta, wataalamu wa usafirishaji, watoa huduma za kitaaluma na taasisi kuchunguza maeneo ya manufaa ya pamoja."],
  features:[
   [["Financial institutions","Taasisi za fedha"],["Explore financing referral pathways, institutional connectivity and responsible access to capital.","Chunguza njia za rufaa za ufadhili, uunganishaji wa taasisi na upatikanaji wa mtaji unaowajibika."]],
   [["Commercial and specialist networks","Mitandao ya biashara na wataalamu"],["Connect businesses with expertise, suppliers, logistics services and new commercial markets.","Unganisha biashara na utaalamu, wasambazaji, huduma za usafirishaji na masoko mapya."]],
   [["Distribution and integration","Usambazaji na ujumuishaji"],["Discuss complementary distribution models, technology integrations and opportunities for shared growth.","Jadili mifumo ya usambazaji inayokamilishana, ujumuishaji wa teknolojia na fursa za ukuaji wa pamoja."]]
  ],
  checklist:[["Organisation and area of expertise","Shirika na eneo la utaalamu"],["Nature of proposed partnership","Aina ya ushirikiano unaopendekezwa"],["Target customers or markets","Wateja au masoko yanayolengwa"],["Expected shared value","Manufaa yanayotarajiwa kwa pamoja"]],
  notice:["All partnerships are subject to mutual agreement and due diligence. No institutional affiliation or endorsement is implied.","Ushirikiano wote unategemea makubaliano na uhakiki. Hakuna uhusiano au idhini ya taasisi inayodaiwa."],
  action:["Propose a partnership","Pendekeza ushirikiano"]
 }
};
const tr=arr=>t(arr[0],arr[1]);
const label=key=>tr(serviceData[key].label);
const generalLabel=()=>t("Register interest","Andikisha nia");
const button=(text,href,style="btn-primary",more="")=>`<a class="btn ${style}" href="${href}" ${more}>${text}</a>`;
const enqBtn=(text,key,style="btn-primary")=>`<button type="button" class="btn ${style}" data-enquiry="${key}">${text}</button>`;
function renderHeader(){
 const workspaceEnabled = Boolean(document.querySelector('meta[name="daka-workspace"]'));
 $("#header").innerHTML=`<div class="nav-shell">
  <a class="brand" href="#home" aria-label="DaKa World home"><img src="${LOGO}" alt="DaKa World" width="900" height="140"></a>
  <nav class="nav-links" id="navigation" aria-label="${t("Main navigation","Mwongozo mkuu")}">
   <a href="#home" class="${route==="home"?"active":""}">${t("Home","Mwanzo")}</a>
   <a href="#about" class="${route==="about"?"active":""}">${t("About DaKa","Kuhusu DaKa")}</a>
   <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false">${t("Opportunities","Fursa")}<i class="chev"></i></button>
    <div class="dropdown-menu"><a href="#local" class="local-nav-link">${localLabel()}</a><a href="#opportunities">${t("Explore opportunities","Chunguza fursa")}</a><a href="#procurement">${label("procurement")}</a><a href="#trade">${label("trade")}</a><a href="#bonds">${label("bonds")}</a><a href="#marketplace">${t("Digital Marketplace","Soko la Kidijitali")}</a></div>
   </div>
   <a href="#finance" class="${route==="finance"?"active":""}">${label("finance")}</a>
   <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false">${t("Solutions","Suluhisho")}<i class="chev"></i></button><div class="dropdown-menu"><a href="#technology">${label("technology")}</a><a href="#intelligence">${label("intelligence")}</a></div></div>
   <a href="#partnerships" class="${route==="partnerships"?"active":""}">${t("Partnerships","Ushirikiano")}</a>
   <a href="#contact">${t("Contact","Mawasiliano")}</a>
   <button type="button" class="btn btn-primary mobile-only" data-enquiry="General">${generalLabel()}</button>
  </nav>
  <div class="nav-actions"><button class="lang" type="button" id="lang-toggle" aria-label="${t("Switch to Kiswahili","Badili kwenda Kiingereza")}"><${language==="en"?"strong":"span"}>EN</${language==="en"?"strong":"span"}><span>/</span><${language==="sw"?"strong":"span"}>SW</${language==="sw"?"strong":"span"}></button>
   ${workspaceEnabled ? `<a href="/workspace" class="btn btn-primary btn-sm workspace-header-link">${t("Sign in","Ingia")}</a>` : enqBtn(generalLabel(),"General","btn-primary btn-sm")}
   <button id="mobile-toggle" aria-controls="navigation" aria-expanded="false" aria-label="${t("Open menu","Fungua menyu")}" class="mobile-toggle" type="button"><i></i><i></i><i></i></button>
  </div>
 </div>`;
 $("#lang-toggle").addEventListener("click",()=>{language=language==="en"?"sw":"en";saveLanguage(language);document.documentElement.lang=language;renderAll(false);});
 $("#mobile-toggle").addEventListener("click",e=>{let open=$("#header").classList.toggle("menu-open");e.currentTarget.setAttribute("aria-expanded",String(open));});
 document.querySelectorAll(".nav-trigger").forEach(b=>b.addEventListener("click",e=>{
   const d=e.currentTarget.parentElement;const open=!d.classList.contains("open");
   document.querySelectorAll(".nav-dropdown").forEach(x=>{x.classList.remove("open");x.querySelector("button").setAttribute("aria-expanded","false")});
   if(open){d.classList.add("open");b.setAttribute("aria-expanded","true")}
 }));
}
function closeMenus(){document.querySelectorAll(".nav-dropdown").forEach(d=>{d.classList.remove("open");d.querySelector("button").setAttribute("aria-expanded","false")});$("#header").classList.remove("menu-open");$("#mobile-toggle")?.setAttribute("aria-expanded","false")}
function renderFooter(){
 $("#footer").innerHTML=`<div class="footer"><div class="wrap"><div class="footer-grid">
 <div><a href="#home" class="footer-brand"><img src="${LOGO}" alt="DaKa World"></a><p>${t("DaKa Fursa. Catch Opportunities.","DaKa Fursa. Nasa Fursa.")}</p><p>${t("Connecting businesses, people and institutions to markets, opportunities and capital from Tanzania to the world.","Kuunganisha biashara, watu na taasisi na masoko, fursa na mtaji kutoka Tanzania kwenda duniani.")}</p></div>
 <div><h4>${t("Opportunities","Fursa")}</h4><div class="footer-links"><a href="#local">${localLabel()}</a><a href="#procurement">${t("Procurement","Ununuzi")}</a><a href="#trade">${label("trade")}</a><a href="#bonds">${label("bonds")}</a><a href="#marketplace">${t("Digital Marketplace","Soko la Kidijitali")}</a><a href="#finance">${label("finance")}</a></div></div>
 <div><h4>${t("The ecosystem","Mfumo wa DaKa")}</h4><div class="footer-links"><a href="#about">${t("About DaKa","Kuhusu DaKa")}</a><a href="#technology">${label("technology")}</a><a href="#intelligence">${label("intelligence")}</a><a href="#partnerships">${t("Partnerships","Ushirikiano")}</a><a href="#careers">${t("Careers","Ajira")}</a></div></div>
 <div><h4>${t("Connect with DaKa","Ungana na DaKa")}</h4><p>Dar es Salaam, Tanzania</p><div style="margin-top:16px">${enqBtn(generalLabel(),"General","btn-mint btn-sm")}</div><div class="footer-links" style="margin-top:14px"><a href="#contact">${t("Contact and enquiries","Mawasiliano na maombi")}</a></div></div>
 </div><div class="footer-bottom"><span>© 2026 DaKa World. ${t("All rights reserved.","Haki zote zimehifadhiwa.")}</span><span><a href="#privacy">${t("Privacy principles","Kanuni za Faragha")}</a><a href="#terms">${t("Operating principles","Kanuni za Uendeshaji")}</a></span></div></div></div>`;
}
const roles={
 individual:{title:["Discover opportunity in your neighbourhood.","Gundua fursa katika eneo lako."],desc:["Whether you are seeking an apartment, selling a few items or looking for a service provider, start with open discovery.","Iwe unatafuta fleti, unauza vitu au unatafuta mtoa huduma, anza kwa kugundua kwa uhuru."],steps:[
 [["Explore freely","Chunguza kwa uhuru"],["Search by need, category and vicinity without registering.","Tafuta kwa hitaji, kundi na eneo bila kujisajili."]],
 [["Post what you offer or seek","Chapisha unachotoa au kutafuta"],["List a good, service, property or request. Include a price only if you wish.","Orodhesha bidhaa, huduma, jengo au ombi. Weka bei ukitaka."]],
 [["Connect when ready","Ungana ukiwa tayari"],["Register when ready to make contact or pursue a transaction.","Jisajili ukiwa tayari kuwasiliana au kufuatilia muamala."]]],service:"local",cta:["Explore the Local Marketplace","Chunguza Soko la Karibu"]},
 buyer:{title:["Find the right supplier.","Pata msambazaji anayefaa."],desc:["Whether you are sourcing goods or managing institutional procurement, define your needs and explore a more structured route to commercial responses.","Iwe unatafuta bidhaa au unasimamia ununuzi wa taasisi, eleza mahitaji yako na chunguza njia iliyo wazi ya kupata majibu."],steps:[
  [["Define your requirements","Eleza mahitaji yako"],["Describe your product, specifications, budget and timing.","Eleza bidhaa, maelezo, bajeti na muda."]],
  [["Explore relevant suppliers","Chunguza wasambazaji husika"],["Identify suitable commercial counterparts and comparable offers.","Tambua washirika wa biashara na ofa zinazoweza kulinganishwa."]],
  [["Move toward an order","Elekea kwenye oda"],["Agree terms with the supplier and explore financing where needed.","Kubali masharti na msambazaji na chunguza ufadhili inapohitajika."]]],service:"procurement",cta:["Start a buying enquiry","Anza ombi la ununuzi"]},
 supplier:{title:["Find your next customer.","Pata mteja wako anayefuata."],desc:["Showcase what you supply, discover demand and establish connections with businesses seeking relevant products or services.","Onesha unachosambaza, tambua mahitaji na ungana na biashara zinazotafuta bidhaa au huduma husika."],steps:[
  [["Present your capabilities","Wasilisha uwezo wako"],["Describe your products, capacity and location.","Eleza bidhaa, uwezo na eneo."]],
  [["Discover commercial demand","Tambua mahitaji ya biashara"],["Explore tenders, sourcing requests and trade opportunities.","Chunguza zabuni, mahitaji ya bidhaa na fursa za biashara."]],
  [["Respond and deliver","Jibu na wasilisha"],["Present a quotation and discuss financing if needed to fulfil the order.","Wasilisha nukuu ya bei na jadili ufadhili ukihitajika kutimiza oda."]]],service:"procurement",cta:["Start a supplier enquiry","Anza ombi la usambazaji"]},
 investor:{title:["Explore bond interests discreetly.","Chunguza nia za hatifungani kwa faragha."],desc:["The proposed bond discovery pathway connects indications of interest before referral to an appropriate licensed intermediary.","Njia inayopendekezwa inaunganisha nia za hatifungani kabla ya rufaa kwa mpatanishi mwenye leseni."],steps:[
  [["Describe your interest","Eleza nia yako"],["Indicate purchase or sale, instrument and indicative amount.","Eleza ununuzi au uuzaji, aina ya hatifungani na kiasi."]],
  [["Explore compatibility","Chunguza ulinganifu"],["Potential counterparts remain confidential until consent is obtained.","Wahusika watarajiwa hubaki kwa faragha hadi ridhaa ipatikane."]],
  [["Refer to a licensed provider","Rufaa kwa mtoa huduma mwenye leseni"],["Any execution and settlement occurs through authorised providers.","Utekelezaji na malipo hufanywa kupitia watoa huduma walioidhinishwa."]]],service:"bonds",cta:["Prepare a bond interest","Andaa nia ya hatifungani"]},
 partner:{title:["Connect your expertise with opportunity.","Unganisha utaalamu wako na fursa."],desc:["Financial institutions, industry specialists and institutions can explore complementary relationships within the DaKa ecosystem.","Taasisi za fedha, wataalamu wa sekta na taasisi zinaweza kuchunguza mahusiano yanayokamilishana ndani ya mfumo wa DaKa."],steps:[
  [["Identify a shared opportunity","Tambua fursa ya pamoja"],["Set out your services and the customers or markets you serve.","Eleza huduma, wateja au masoko unayohudumia."]],
  [["Shape the collaboration","Buni ushirikiano"],["Discuss possible referrals, distribution or integration.","Jadili rufaa, usambazaji au ujumuishaji unaowezekana."]],
  [["Agree responsibilities","Kubali majukumu"],["Define scope, governance and commercial terms before activation.","Eleza wigo, usimamizi na masharti kabla ya uzinduzi."]]],service:"partnerships",cta:["Propose a partnership","Pendekeza ushirikiano"]}
};
function renderRole(){
 const info=roles[selectedRole];if(!$("#role-content"))return;
 document.querySelectorAll(".role-tab").forEach(b=>{b.setAttribute("aria-selected",String(b.dataset.role===selectedRole));b.setAttribute("tabindex",b.dataset.role===selectedRole?"0":"-1")});
 $("#role-content").innerHTML=`<h3>${tr(info.title)}</h3><p>${tr(info.desc)}</p><div class="mini-flow">${info.steps.map(s=>`<div class="mini-step"><span class="check" aria-hidden="true">✓</span><div><b>${tr(s[0])}</b><p>${tr(s[1])}</p></div></div>`).join("")}</div>${info.service==="local"?button(tr(info.cta),"#local","btn-primary"):enqBtn(tr(info.cta),info.service)}`;
 $("#role-content").setAttribute("aria-labelledby","tab-"+selectedRole);
}
function opportunityCard(key,short){
 const s=serviceData[key];return `<article class="op-card"><a href="#${key}" class="op-image" tabindex="-1" aria-hidden="true"><img src="${asset(s.image)}" alt="${s.alt}" loading="lazy"></a><div class="op-body"><h3>${label(key)}</h3><p>${short}</p>${button(tr(s.action),"#"+key,"btn-outline")}</div></article>`;
}
function renderHome(){
 main.innerHTML=`
 <section class="hero" aria-labelledby="hero-title">
 <img class="hero-media" src="${asset("hero")}" alt="Illustrative view of Dar es Salaam waterfront and commercial port" fetchpriority="high">
 <div class="wrap"><div class="hero-content">
  <div class="eyebrow white">${t("Rooted in Tanzania. Connected to the world.","Tumekita mizizi Tanzania. Tumeunganishwa na dunia.")}</div>
  <h1 id="hero-title">DaKa Fursa.<span>${t("Catch Opportunities.","Nasa Fursa.")}</span></h1>
  <p class="hero-copy">${t("Discover what you need, offer what you have and find your next opportunity. Connect with individuals, businesses, investors and institutions, from your neighbourhood to global markets.","Gundua unachohitaji, toa ulichonacho na pata fursa yako inayofuata. Ungana na watu, biashara, wawekezaji na taasisi, kuanzia mtaani hadi masoko ya kimataifa.")}</p>
  <div class="hero-buttons">${button(t("Explore opportunities","Chunguza fursa"),"#opportunities","btn-mint")}${button(localLabel(),"#local","btn-glass")}${button(label("finance"),"#finance","btn-glass")}</div>
 </div><div class="hero-caption"><strong>Dar es Salaam, Tanzania</strong>${t("Our starting point. A global ambition.","Mwanzo wetu. Dira ya kimataifa.")}</div></div>
 </section>
 <div class="wrap"><div class="entry-band local-enabled">
  <div class="entry-intro"><p>${t("Your next opportunity","Fursa yako inayofuata")}</p><h3>${t("Where do you want to go?","Unataka kwenda wapi?")}</h3></div>
  <a class="entry-link entry-local" href="#local"><span class="entry-icon" aria-hidden="true">L</span><div><strong>${t("Discover locally","Gundua karibu")}</strong><small>${t("Buy, sell, rent, find","Nunua, uza, kodi, tafuta")}</small></div></a>
  <a class="entry-link" href="#procurement"><span class="entry-icon" aria-hidden="true">P</span><div><strong>${t("Buy or supply","Nunua au sambaza")}</strong><small>${t("Procurement and tenders","Ununuzi na zabuni")}</small></div></a>
  <a class="entry-link" href="#trade"><span class="entry-icon" aria-hidden="true">T</span><div><strong>${t("Trade across borders","Biashara nje ya mipaka")}</strong><small>${t("Import and export","Ingiza na uza nje")}</small></div></a>
  <a class="entry-link" href="#bonds"><span class="entry-icon" aria-hidden="true">B</span><div><strong>${t("Explore bond interests","Chunguza hatifungani")}</strong><small>${t("Private discovery","Utambuzi wa faragha")}</small></div></a>
 </div></div>
 <section class="section" id="opportunities"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("Commercial opportunities","Fursa za biashara")}</div><h2>${t("Find the opportunity that moves you forward.","Pata fursa inayokupeleka mbele.")}</h2></div><p>${t("DaKa brings opportunity discovery, commercial connections and access to specialist services into one ecosystem. Start with something you need nearby, a tender, a sourcing requirement or an interest in an existing bond.","DaKa inaunganisha utambuzi wa fursa, mahusiano ya biashara na upatikanaji wa huduma maalumu katika mfumo mmoja. Anza kwa hitaji la karibu, zabuni, hitaji la bidhaa au nia ya hatifungani iliyopo.")}</p></div>
 <div class="cards four">
 <article class="op-card local-op"><a href="#local" class="op-image" tabindex="-1" aria-hidden="true"><img src="${asset("local-clothes")}" alt="Illustrative local market" loading="lazy"></a><div class="op-body"><h3>${localLabel()}</h3><p>${t("Browse freely, discover local goods and services, sell or rent a property, promote a business, or post what you are looking for. Prices are optional.","Vinjari kwa uhuru, gundua bidhaa na huduma za karibu, uza au pangisha jengo, tangaza biashara au chapisha unachotafuta. Bei si lazima.")}</p>${button(t("Explore local opportunities","Chunguza fursa za karibu"),"#local","btn-primary")}</div></article>
 ${opportunityCard("procurement",t("Discover relevant tenders, request comparable quotations and connect with potential suppliers. Businesses can also explore demand for the goods and services they offer.","Tambua zabuni husika, omba nukuu za bei zinazoweza kulinganishwa na ungana na wasambazaji watarajiwa. Biashara zinaweza pia kuchunguza mahitaji ya bidhaa na huduma zao."))}
 ${opportunityCard("trade",t("Connect importers and exporters around specific goods, quantities, destinations and commercial requirements, and explore access to new international markets.","Unganisha waagizaji na wauzaji nje kuhusu bidhaa, kiasi, mahali pa kupeleka na mahitaji ya biashara, na chunguza masoko mapya ya kimataifa."))}
 ${opportunityCard("bonds",t("Explore potential buying and selling interests in existing bonds through confidential discovery. Execution and settlement remain with authorised intermediaries.","Chunguza kwa faragha nia zinazowezekana za kununua na kuuza hatifungani zilizopo. Utekelezaji na malipo hubaki kwa wapatanishi walioidhinishwa."))}
 </div>
 <div class="market-note"><div><strong>${t("One marketplace. Many possibilities.","Soko moja. Fursa nyingi.")}</strong><p>${t("Explore buyer requests, supplier offers, tenders and international orders in the business marketplace.","Chunguza mahitaji ya wanunuzi, ofa za wasambazaji, zabuni na oda za kimataifa katika soko la biashara.")}</p></div><a href="#marketplace" class="text-link">${t("Explore the Digital Marketplace","Chunguza Soko la Kidijitali")}</a></div>
 </div></section>
 <section class="finance" id="financial-hub"><div class="finance-grid"><div class="finance-copy"><div class="eyebrow white">${label("finance")}</div><h2>${t("Finance the opportunity.","Fadhili fursa.")}<br><span>${t("Deliver with confidence.","Tekeleza kwa kujiamini.")}</span></h2><p>${t("An opportunity is only as valuable as your ability to act on it. The Financial Hub is designed to connect businesses and project owners with prospective financing providers, while each provider retains full responsibility for its own financing decisions.","Fursa ya biashara ina thamani pale unapoweza kuitumia. Kitovu cha Fedha kimeundwa kuunganisha biashara na wamiliki wa miradi na watoa ufadhili watarajiwa, huku kila mtoa huduma akiwajibika kwa maamuzi yake ya ufadhili.")}</p><ul class="finance-types"><li>${t("Purchase order financing","Ufadhili wa oda za ununuzi")}</li><li>${t("Supplier funding and working capital","Ufadhili wa wasambazaji na mtaji wa uendeshaji")}</li><li>${t("Project financing enquiries","Maombi ya ufadhili wa miradi")}</li></ul>${button(t("Discover Financial Hub","Chunguza Kitovu cha Fedha"),"#finance","btn-mint")}<p class="subnote">${t("Financing is subject to independent assessment and approval by the relevant provider.","Ufadhili unategemea tathmini na idhini huru ya mtoa huduma husika.")}</p></div><div class="finance-photo"><img src="${asset("finance")}" alt="Entrepreneur discussing funding with a financial professional" loading="lazy"></div></div></section>
 <section class="section path-section" id="pathways"><div class="wrap path-wrap">
  <div class="path-copy"><div class="eyebrow">${t("Your pathway","Njia yako")}</div><h2>${t("Designed around the way you do business.","Imeundwa kulingana na jinsi unavyofanya biashara.")}</h2><p>${t("Different ambitions require different pathways. Choose your role to see how DaKa World is designed to connect you with the next step.","Matarajio tofauti yanahitaji njia tofauti. Chagua jukumu lako kuona jinsi DaKa World ilivyoundwa kukuunganisha na hatua inayofuata.")}</p><img class="role-image" src="${asset("people")}" loading="lazy" alt="Business owners and professionals meeting in a logistics workplace"></div>
  <div class="role-panel"><div class="role-tabs" role="tablist" aria-label="${t("Choose your role","Chagua jukumu lako")}">${[["individual","Individual","Mtu binafsi"],["buyer","Buyer","Mnunuzi"],["supplier","Supplier","Msambazaji"],["investor","Investor","Mwekezaji"],["partner","Partner","Mshirika"]].map(r=>`<button type="button" class="role-tab" role="tab" id="tab-${r[0]}" data-role="${r[0]}" aria-controls="role-content" aria-selected="false">${t(r[1],r[2])}</button>`).join("")}</div><div class="role-content" id="role-content" role="tabpanel"></div></div>
 </div></section>
 <section class="flow-section"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("How DaKa works","Jinsi DaKa inavyofanya kazi")}</div><h2>${t("From discovery to growth.","Kutoka utambuzi hadi ukuaji.")}</h2></div><p>${t("A connected commercial journey that clarifies the next responsible party at every stage.","Safari ya biashara iliyounganishwa inayofafanua mhusika anayewajibika katika kila hatua.")}</p></div>
 <div class="flow-grid">${[
  [["Discover","Tambua"],["Find relevant opportunities and requirements.","Pata fursa na mahitaji husika."]],
  [["Connect","Ungana"],["Engage with suitable counterparties.","Ungana na wahusika wanaofaa."]],
  [["Transact","Fanya biashara"],["Agree commercial terms through the appropriate parties.","Kubali masharti kupitia wahusika husika."]],
  [["Finance","Fadhili"],["Explore capital through relevant financing partners.","Chunguza mtaji kupitia washirika husika."]],
  [["Grow","Kua"],["Expand your business, network and market reach.","Panua biashara, mtandao na masoko yako."]]
 ].map(f=>`<div class="flow-item"><h3>${tr(f[0])}</h3><p>${tr(f[1])}</p></div>`).join("")}</div></div></section>
 <section class="about-band"><div class="wrap about-grid"><div class="about-copy"><div class="eyebrow white">${t("Our purpose","Dhamira yetu")}</div><h2>${t("Rooted in Tanzania.","Tumekita mizizi Tanzania.")}<br><span>${t("Built for a connected world.","Tumejengwa kwa dunia iliyounganishwa.")}</span></h2><p>${t("DaKa means “Catch”. DaKa Fursa expresses our belief that opportunity should be easier to discover and pursue, whether you are an individual, a small trader or a large institution.","DaKa maana yake ni kunasa. DaKa Fursa inaeleza imani yetu kwamba fursa zinapaswa kuwa rahisi kutambua na kuzifuatilia iwe wewe ni mtu binafsi, mfanyabiashara mdogo au taasisi kubwa.")}</p>${button(t("Get to know DaKa","Ifahamu DaKa"),"#about","btn-glass")}</div><div class="about-side"><div><h4>${t("Our mission","Dhamira yetu")}</h4><p>${t("Make it easier to discover opportunities, connect with trustworthy counterparts and turn enquiries into commercial transactions.","Kufanya iwe rahisi kutambua fursa, kuungana na wahusika wa kuaminika na kubadili maombi kuwa miamala ya kibiashara.")}</p></div><div><h4>${t("Our vision","Dira yetu")}</h4><p>${t("Build a global network where individuals and businesses of every size can discover demand, reach markets, find suppliers and access relevant services from Tanzania and beyond.","Kujenga mtandao wa kimataifa ambapo watu binafsi na biashara za ukubwa wote wanaweza kutambua mahitaji, kufikia masoko, kupata wasambazaji na huduma husika kutoka Tanzania na kwingineko.")}</p></div></div></div></section>
 <section class="section-tight" id="solutions"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("The wider ecosystem","Mfumo mpana")}</div><h2>${t("Technology and intelligence for growth.","Teknolojia na uchanganuzi kwa ukuaji.")}</h2></div></div><div class="solution-grid"><article class="solution-card"><div class="solution-icon">DAKA TECHNOLOGIES</div><h3>${label("technology")}</h3><p>${t("Independent technology expertise in enterprise software, integration, automation and digital infrastructure.","Utaalamu huru wa teknolojia katika programu za biashara, ujumuishaji, uendeshaji otomatiki na miundombinu ya kidijitali.")}</p><a class="text-link" href="#technology">${t("Explore technology solutions","Chunguza suluhisho za teknolojia")}</a></article><article class="solution-card"><div class="solution-icon">${t("PLANNED CAPABILITY","UWEZO UNAOPANGWA")}</div><h3>${label("intelligence")}</h3><p>${t("Explore the future of market intelligence, opportunity monitoring and actionable commercial data.","Chunguza mustakabali wa maarifa ya soko, ufuatiliaji wa fursa na data za biashara zinazoweza kutumika.")}</p><a class="text-link" href="#intelligence">${t("Discover data and intelligence","Chunguza data na uchanganuzi")}</a></article></div></div></section>
 <section class="section-tight faq-section" id="questions"><div class="wrap faq-layout"><div><div class="eyebrow">${t("Understanding DaKa","Kuifahamu DaKa")}</div><h2>${t("A little more about how we connect opportunity.","Zaidi kuhusu jinsi tunavyounganisha fursa.")}</h2><p>${t("Practical answers to questions individuals, businesses and institutions may have before taking their next step.","Majibu ya maswali ambayo watu binafsi, biashara na taasisi zinaweza kuwa nayo kabla ya kuchukua hatua inayofuata.")}</p></div><div class="faq-list">${[
 [[ "Who is DaKa World designed for?","DaKa World imeundwa kwa ajili ya nani?" ],[ "Everyone: individuals exploring or trading locally, service providers, small and large businesses, procurement teams, suppliers, importers, exporters, institutions and investors seeking commercial connections. Our initial focus is Tanzania, with an ambition to reach markets across Africa and beyond.","Kila mtu: watu binafsi wanaochunguza au kufanya biashara za karibu, watoa huduma, biashara ndogo na kubwa, timu za ununuzi, wasambazaji, waagizaji, wauzaji nje, taasisi na wawekezaji wanaotafuta mahusiano ya biashara. Mwanzo wetu ni Tanzania, tukiwa na dira ya kufikia masoko barani Afrika na kwingineko." ]],
 [[ "Can I browse and post without registering?","Je, ninaweza kuvinjari na kuchapisha bila kujisajili?" ],["Yes. The Local Marketplace is designed for open browsing and posting goods, services and requests. The planned live platform will ask you to register when you wish to contact a counterpart or pursue a transaction. An asking price or budget is optional.","Ndiyo. Soko la Karibu limeundwa kwa kuvinjari kwa uhuru na kuchapisha bidhaa, huduma na mahitaji. Mfumo halisi unaopangwa utakuomba ujisajili unapotaka kuwasiliana na mhusika au kufuatilia muamala. Bei au bajeti si lazima."]],
 [[ "What makes DaKa different from a conventional marketplace?","DaKa ina tofauti gani na soko la kawaida?" ],[ "DaKa is designed to connect several stages of a commercial journey. Rather than simply listing products, it brings together procurement and trade opportunities, potential bond interests, specialist referrals and pathways to financing.","DaKa imeundwa kuunganisha hatua kadhaa za safari ya biashara. Badala ya kuorodhesha bidhaa pekee, inaunganisha fursa za ununuzi na biashara, nia za hatifungani, rufaa kwa wataalamu na njia za ufadhili." ]],
 [[ "Does DaKa lend money or guarantee financing?","Je, DaKa inatoa mikopo au kudhamini ufadhili?" ],[ "No. The Financial Hub connects relevant enquiries with prospective financing providers. Each provider assesses eligibility, credit risk, terms and approval independently.","Hapana. Kitovu cha Fedha kinaunganisha maombi husika na watoa ufadhili watarajiwa. Kila mtoa huduma anatathmini ustahiki, hatari ya mikopo, masharti na idhini kwa kujitegemea." ]],
 [[ "Can I trade bonds directly through DaKa?","Je, ninaweza kufanya miamala ya hatifungani moja kwa moja kupitia DaKa?" ],[ "The intended role is private discovery of potential buying and selling interests and consent based referral to authorised intermediaries. DaKa does not execute bond trades, provide custody or settle transactions through this design.","Jukumu linalolengwa ni utambuzi wa faragha wa nia za ununuzi na uuzaji na rufaa kwa ridhaa kwa wapatanishi walioidhinishwa. DaKa haitekelezi miamala ya hatifungani, kutoa huduma za utunzaji wala kufanya malipo kupitia muundo huu." ]],
 [[ "How do DaKa World and DaKa Technologies differ?","DaKa World na DaKa Technologies zinatofautianaje?" ],[ "DaKa World leads the commercial opportunity ecosystem. DaKa Technologies Limited is a separate technology company that develops and provides software, integration and digital solutions for DaKa World and other organisations.","DaKa World inaongoza mfumo wa fursa za biashara. DaKa Technologies Limited ni kampuni tofauti ya teknolojia inayotengeneza na kutoa programu, ujumuishaji na suluhisho za kidijitali kwa DaKa World na mashirika mengine." ]]
 ].map((item,i)=>`<details class="faq-item"${i===0?" open":""}><summary>${tr(item[0])}<span class="faq-mark" aria-hidden="true"></span></summary><p>${tr(item[1])}</p></details>`).join("")}</div></div></section>
 <section class="partner-section"><div class="wrap partner-inner"><div><h2>${t("Let's create opportunities together.","Tuunde fursa kwa pamoja.")}</h2><p>${t("Banks, institutions, commercial networks and specialist providers: explore how your expertise can connect with the DaKa World ecosystem.","Benki, taasisi, mitandao ya biashara na watoa huduma maalumu: chunguza jinsi utaalamu wako unaweza kuunganishwa na mfumo wa DaKa World.")}</p></div>${button(t("Explore partnerships","Chunguza ushirikiano"),"#partnerships","btn-primary")}</div></section>
 `;
 renderRole();
}
function pageHero(title,desc,imageName="",action="",key=""){
 return `<section class="page-hero ${imageName?"with-media":""}">${imageName?`<img src="${asset(imageName)}" alt="" aria-hidden="true">`:""}<div class="wrap"><div class="crumb"><a href="#home">${t("Home","Mwanzo")}</a><span class="breadcrumb-dot"></span><span>${title}</span></div><h1>${title}</h1><p>${desc}</p>${action?enqBtn(action,key,"btn-mint"):""}</div></section>`;
}
const serviceExamples={
 procurement:["A business seeking packaging materials defines its specifications and invites comparable quotations. A selected supplier may receive an authorised order from the buyer and explore a financing referral to fulfil it.","Biashara inayotafuta vifungashio inaeleza mahitaji yake na kuomba nukuu za bei zinazoweza kulinganishwa. Msambazaji aliyechaguliwa anaweza kupokea oda rasmi kutoka kwa mnunuzi na kuchunguza rufaa ya ufadhili ili kuitimiza."],
 trade:["An importer in Tanzania looking for specialised equipment can define specifications, quantity, destination and delivery terms so suitable international suppliers may respond. The parties then agree the commercial and logistics arrangements.","Mwagizaji nchini Tanzania anayetafuta vifaa maalumu anaweza kueleza mahitaji, kiasi, mahali na masharti ya uwasilishaji ili wasambazaji wa kimataifa wanaofaa waweze kujibu. Wahusika kisha hukubaliana kuhusu biashara na usafirishaji."],
 bonds:["An investor exploring a purchase and another considering a sale may have compatible interests. With the appropriate consent, they could be referred to a licensed intermediary for any transaction, subject to market and regulatory requirements.","Mwekezaji anayetafakari ununuzi na mwingine anayetafakari uuzaji wanaweza kuwa na nia zinazolingana. Kwa ridhaa inayofaa, wanaweza kupelekwa kwa mpatanishi mwenye leseni kwa muamala wowote, kwa kuzingatia masharti ya soko na kanuni."],
 finance:["A supplier with a confirmed purchase order may need working capital to acquire goods before delivery. The proposed Financial Hub pathway enables the supplier to prepare the relevant information for an independent financing provider to consider.","Msambazaji mwenye oda iliyothibitishwa anaweza kuhitaji mtaji wa uendeshaji ili kupata bidhaa kabla ya kuziwasilisha. Njia inayopendekezwa ya Kitovu cha Fedha inamwezesha kuandaa taarifa husika kwa mtoa ufadhili huru kuzitathmini."],
 technology:["An organisation with disconnected procurement and accounting systems can discuss how DaKa Technologies might integrate its workflows and streamline authorised information exchange.","Shirika lenye mifumo ya ununuzi na uhasibu isiyounganishwa linaweza kujadili jinsi DaKa Technologies inavyoweza kuunganisha michakato yake na kurahisisha ubadilishanaji wa taarifa zilizoidhinishwa."],
 intelligence:["A procurement team could use a future authorised dashboard to compare supplier responses and follow milestones across its outstanding orders.","Timu ya ununuzi inaweza kutumia dashibodi iliyoidhinishwa siku zijazo ili kulinganisha majibu ya wasambazaji na kufuatilia hatua za oda zake."],
 partnerships:["A financial institution may explore referral arrangements for eligible commercial enquiries, while a logistics specialist could discuss support for cross border sourcing and delivery.","Taasisi ya fedha inaweza kuchunguza mipango ya rufaa kwa maombi ya biashara yanayostahiki, huku mtaalamu wa usafirishaji akijadili usaidizi wa kupata bidhaa nje ya mipaka na kuziwasilisha."]
};
function renderService(key){
 const s=serviceData[key]; main.innerHTML=`
 ${pageHero(tr(s.label),tr(s.desc),s.image,generalLabel(),key)}
 <section class="section"><div class="wrap detail-layout"><div><div class="eyebrow">${tr(s.tagline)}</div><h2>${tr(s.heading)}</h2><p class="intro">${tr(s.intro)}</p>${s.features.map(f=>`<article class="detail-feature"><h3>${tr(f[0])}</h3><p>${tr(f[1])}</p></article>`).join("")}<div class="example-journey"><span class="eyebrow">${t("Illustrative commercial journey","Mfano wa safari ya biashara")}</span><p>${tr(serviceExamples[key])}</p></div><p class="notice">${tr(s.notice)}</p></div><aside class="detail-aside enquiry-aside"><div class="aside-heading"><div class="eyebrow white">${tr(s.label)}</div><h3>${t("Plan your next step","Panga hatua yako inayofuata")}</h3></div><div class="detail-aside-inner"><h3>${t("Prepare your enquiry","Andaa ombi lako")}</h3><ul>${s.checklist.map(c=>`<li>${tr(c)}</li>`).join("")}</ul>${enqBtn(t("Prepare enquiry","Andaa ombi"),key)}<p style="font-size:.82rem;margin-top:12px">${t("Enquiries in this design preview can be prepared and downloaded locally; live submissions are not enabled.","Maombi katika toleo hili yanaweza kuandaliwa na kupakuliwa kwenye kifaa; utumaji halisi haujawezeshwa.")}</p></div></aside></div></section>
 <section class="partner-section"><div class="wrap partner-inner"><div><h2>${t("Explore the wider DaKa ecosystem.","Chunguza mfumo mpana wa DaKa.")}</h2><p>${t("Discover how procurement, international trade, bond opportunities and financing pathways connect.","Tambua jinsi ununuzi, biashara ya kimataifa, fursa za hatifungani na ufadhili vinavyounganishwa.")}</p></div>${button(t("See all opportunities","Ona fursa zote"),"#opportunities","btn-primary")}</div></section>`;
}
const examples=[
 {kind:"buyer",title:["Industrial equipment sourcing","Kutafuta vifaa vya viwandani"],description:["A buyer seeking quotations for specified equipment and delivery terms.","Mnunuzi anayetafuta nukuu za vifaa maalumu na masharti ya uwasilishaji."],service:"procurement"},
 {kind:"supplier",title:["Packaging and material supply","Ugavi wa vifungashio na malighafi"],description:["A supplier presenting its product capability, location and capacity.","Msambazaji akiwasilisha aina ya bidhaa, eneo na uwezo."],service:"procurement"},
 {kind:"tender",title:["Facilities services requirement","Mahitaji ya huduma za majengo"],description:["A potential procurement requirement with scope, eligibility and submission timing.","Hitaji linalowezekana la ununuzi lenye wigo, ustahiki na muda wa kuwasilisha."],service:"procurement"},
 {kind:"international",title:["International sourcing request","Hitaji la bidhaa kimataifa"],description:["An importer seeking product specifications, destination and delivery terms.","Mwagizaji anayetafuta maelezo ya bidhaa, mahali na masharti ya uwasilishaji."],service:"trade"},
 {kind:"international",title:["Export supply interest","Nia ya ugavi wa bidhaa nje"],description:["An exporter presenting product availability, origin and commercial terms.","Muuzaji nje akiwasilisha upatikanaji wa bidhaa, asili na masharti ya biashara."],service:"trade"},
 {kind:"buyer",title:["Commercial services enquiry","Ombi la huduma za kibiashara"],description:["An organisation describing a service need and requesting a commercial response.","Shirika linaloeleza hitaji la huduma na kuomba jibu la kibiashara."],service:"procurement"}
];
const cats={all:["All types","Aina zote"],buyer:["Buyer requests","Mahitaji ya wanunuzi"],supplier:["Supplier offers","Ofa za wasambazaji"],tender:["Tenders","Zabuni"],international:["International trade","Biashara ya kimataifa"]};
function renderExamples(){
 const list=examples.filter(e=>marketCategory==="all"||marketCategory===e.kind);
 $("#example-grid").innerHTML=list.map(e=>`<article class="example-card"><span class="type">${tr(cats[e.kind])}</span><h3>${tr(e.title)}</h3><p>${tr(e.description)}</p><button class="btn btn-outline btn-sm" data-enquiry="${e.service}">${t("Prepare similar enquiry","Andaa ombi kama hili")}</button></article>`).join("");
 document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===marketCategory)));
 $("#example-count").textContent=t(list.length+(list.length===1?" illustrative example":" illustrative examples"),list.length+" mifano ya kuonesha");
}
function renderMarketplace(){
 main.innerHTML=`${pageHero(t("Digital Marketplace","Soko la Kidijitali"),t("Discover how commercial needs and offers can be organised by opportunity type.","Tambua jinsi mahitaji na ofa za kibiashara zinavyoweza kupangwa kwa aina ya fursa."),"trade",generalLabel(),"General")}
 <section class="section"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("Opportunity discovery","Utambuzi wa fursa")}</div><h2>${t("What are you looking for?","Unatafuta nini?")}</h2></div><p>${t("Browse the illustrative categories to understand the proposed marketplace experience.","Chunguza makundi ya mifano ili kuelewa mfumo unaopendekezwa wa soko.")}</p></div><div class="notice">${t("Design preview: the examples below are illustrative opportunity types, not active tenders or supplier listings. No live offers, prices or deadlines are represented.","Toleo la muundo: mifano hapa chini ni aina za fursa za kuonesha, si zabuni au ofa halisi. Hakuna ofa, bei au tarehe za mwisho halisi.")}</div><div class="filterbar" aria-label="${t("Filter opportunities","Chuja fursa")}">${Object.entries(cats).map(([k,v])=>`<button type="button" data-filter="${k}" aria-pressed="false">${tr(v)}</button>`).join("")}</div><p id="example-count" style="margin-bottom:16px;font-size:.88rem"></p><div class="example-grid" id="example-grid"></div><div class="market-note"><div><strong>${t("Looking for an existing bond?","Unatafuta hatifungani iliyopo?")}</strong><p>${t("Use the separate private bond interest pathway.","Tumia njia tofauti ya faragha ya hatifungani.")}</p></div><a href="#bonds" class="text-link">${label("bonds")}</a></div></div></section>`;
 renderExamples();
}
function renderAbout(){
 main.innerHTML=`${pageHero(t("Building a connected world of opportunities.","Kujenga dunia iliyounganishwa na fursa."),t("DaKa World is a Tanzania rooted commercial ecosystem with a global ambition.","DaKa World ni mfumo wa biashara wenye mizizi Tanzania na dira ya kimataifa."),"hero")}
 <section class="section"><div class="wrap detail-layout"><div><div class="eyebrow">${t("Who we are","Sisi ni nani")}</div><h2>${t("Opportunity should be accessible.","Fursa zinapaswa kufikika.")}</h2><p class="intro">${t("DaKa World is designed to connect people, businesses and institutions to suppliers, buyers, financing partners and specialist services. Our initial focus is Tanzania, connecting individuals, local traders, small and medium enterprises, and corporate and institutional users. Our ambition is to build commercial connections across Africa and onward to global markets, through appropriate partnerships and phased service activation.","DaKa World imeundwa kuunganisha watu, biashara na taasisi na wasambazaji, wanunuzi, washirika wa fedha na huduma maalumu. Mwanzo wetu ni Tanzania, tukiunganisha watu binafsi, wafanyabiashara wa karibu, biashara ndogo na za kati, kampuni na taasisi. Dira yetu ni kujenga mahusiano ya biashara barani Afrika na masoko ya kimataifa kupitia ushirikiano unaofaa na uzinduzi wa huduma kwa awamu.")}</p><article class="detail-feature"><h3>${t("Our mission","Dhamira yetu")}</h3><p>${t("Make opportunities easier to discover, connect businesses with trustworthy counterparts and turn enquiries into commercial transactions.","Kufanya fursa ziwe rahisi kutambua, kuunganisha biashara na wahusika wa kuaminika na kubadili maombi kuwa miamala ya biashara.")}</p></article><article class="detail-feature"><h3>${t("Our vision","Dira yetu")}</h3><p>${t("Build a global network where individuals and businesses of every size can discover demand, reach markets, find suppliers and access relevant services from Tanzania and beyond.","Kujenga mtandao wa kimataifa ambapo watu binafsi na biashara za ukubwa wote wanaweza kutambua mahitaji, kufikia masoko, kupata wasambazaji na huduma husika kutoka Tanzania na kwingineko.")}</p></article><article class="detail-feature"><h3>${t("Our commercial objective","Lengo letu la kibiashara")}</h3><p>${t("Enable practical pathways from the discovery of an opportunity to connections, commercial agreement and responsible access to specialist providers.","Kuwezesha njia za vitendo kutoka utambuzi wa fursa hadi mahusiano, makubaliano ya biashara na upatikanaji wa watoa huduma maalumu.")}</p></article></div><aside class="detail-aside"><img src="${asset("people")}" alt="Tanzanian business professionals"><div class="detail-aside-inner"><h3>DaKa Fursa.</h3><p>${t("DaKa means “Catch” in Kiswahili. The brand reflects our belief in making commercial opportunities accessible and connecting ambition with the means to pursue it.","DaKa maana yake ni kunasa kwa Kiswahili. Chapa yetu inaakisi imani ya kufanya fursa za biashara zifikike na kuunganisha matarajio na njia za kuyafuatilia.")}</p></div></aside></div></section>
 <section class="section-tight path-section"><div class="wrap"><div class="eyebrow">${t("What we stand for","Misingi yetu")}</div><h2>${t("Our values.","Maadili yetu.")}</h2><div class="value-grid">${[
  [["Trust","Uaminifu"],["Build relationships through responsible and reliable commercial practices.","Jenga mahusiano kwa vitendo vya biashara vinavyoaminika."]],
  [["Transparency","Uwazi"],["Make obligations, information and the next responsible party clear.","Fanya majukumu, taarifa na wahusika wanaowajibika viwe wazi."]],
  [["Inclusion","Ujumuishaji"],["Create accessible pathways for businesses of different sizes.","Unda njia zinazofikika kwa biashara za ukubwa tofauti."]],
  [["Accountability","Uwajibikaji"],["Respect the roles and responsibilities of each participant.","Heshimu majukumu ya kila mshiriki."]],
  [["Ethical trade","Biashara yenye maadili"],["Promote responsible commercial relationships and conduct.","Endeleza mahusiano na mwenendo wa biashara unaowajibika."]]
 ].map(v=>`<div class="value-card"><h3>${tr(v[0])}</h3><p>${tr(v[1])}</p></div>`).join("")}</div></div></section>
 <section class="section"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("Brand and operating model","Chapa na mfumo wa uendeshaji")}</div><h2>${t("A shared identity. Distinct responsibilities.","Utambulisho wa pamoja. Majukumu tofauti.")}</h2></div></div><div class="solution-grid"><article class="solution-card"><div class="solution-icon">DAKA WORLD</div><h3>${t("Commercial ecosystem","Mfumo wa biashara")}</h3><p>${t("DaKa World leads the commercial opportunity ecosystem, with DaKa Fursa as its customer facing invitation to catch opportunities.","DaKa World inaongoza mfumo wa fursa za biashara, huku DaKa Fursa ikiwa mwaliko kwa wateja kunasa fursa.")}</p><a class="text-link" href="#opportunities">${t("Explore opportunities","Chunguza fursa")}</a></article><article class="solution-card"><div class="solution-icon">DAKA TECHNOLOGIES LIMITED</div><h3>${t("Independent technology provider","Mtoa huduma huru wa teknolojia")}</h3><p>${t("A separate operating company that develops and delivers technology solutions for DaKa World and other clients.","Kampuni tofauti inayotengeneza na kutoa suluhisho za teknolojia kwa DaKa World na wateja wengine.")}</p><a class="text-link" href="#technology">${t("Explore technology","Chunguza teknolojia")}</a></article></div></div></section>`;
}
function renderContact(){
 main.innerHTML=`${pageHero(t("Let’s connect.","Tuungane."),t("Tell us what you are looking to achieve and explore the appropriate DaKa pathway.","Tueleze unachotaka kufikia na chunguza njia inayofaa ya DaKa."),"people",t("Prepare enquiry","Andaa ombi"),"General")}
 <section class="section"><div class="wrap contact-grid"><div><div class="eyebrow">${t("Our starting point","Mwanzo wetu")}</div><h2>Dar es Salaam, Tanzania.</h2><p style="margin-top:20px">${t("For procurement, international trade, bond interests, financing, technology and institutional partnerships, start by preparing your area of interest.","Kwa ununuzi, biashara ya kimataifa, hatifungani, ufadhili, teknolojia na ushirikiano wa taasisi, anza kwa kuandaa eneo la nia yako.")}</p><p class="notice">${t("Send an enquiry with your contact details so the DaKa team can review your request and follow up.","Tuma ombi pamoja na taarifa zako za mawasiliano ili timu ya DaKa ipitie na kukufuatilia.")}</p></div><div class="contact-card"><h3>${t("Tell us about your opportunity.","Tueleze kuhusu fursa yako.")}</h3><p>${t("Use the enquiry builder to create a structured, downloadable brief for your preferred service.","Tumia zana ya kuandaa ombi kuunda maelezo yaliyoandaliwa na yanayoweza kupakuliwa kwa huduma unayopendelea.")}</p>${enqBtn(t("Build an enquiry","Andaa ombi"),"General")}</div></div></section>`;
}
function renderCareers(){
 main.innerHTML=`${pageHero(t("Build the future with DaKa.","Jenga mustakabali na DaKa."),t("We aspire to bring together talent in commerce, finance, technology and operations.","Tunatamani kuunganisha vipaji katika biashara, fedha, teknolojia na uendeshaji."),"people")}
 <section class="section"><div class="wrap simple-page"><h2>${t("Careers at DaKa","Ajira katika DaKa")}</h2><p>${t("We are interested in people who are curious, ethical and committed to building solutions that unlock opportunity.","Tunavutiwa na watu wadadisi, wenye maadili na waliojitolea kujenga suluhisho zinazofungua fursa.")}</p><div class="notice">${t("No vacancies have been confirmed for this design preview. Future roles will be published when approved.","Hakuna nafasi za ajira zilizothibitishwa katika toleo hili. Nafasi zitatangazwa baada ya kuidhinishwa.")}</div>${button(t("Back to DaKa World","Rudi DaKa World"),"#home","btn-outline")}</div></section>`;
}
function renderPolicy(key){
 const priv=key==="privacy";
 main.innerHTML=`${pageHero(priv?t("Privacy principles","Kanuni za Faragha"):t("Operating principles","Kanuni za Uendeshaji"),t("Draft principles for the proposed DaKa World platform.","Kanuni za rasimu kwa mfumo unaopendekezwa wa DaKa World."))}
 <section class="section"><div class="wrap simple-page"><div class="notice">${t("These are design stage principles, not an approved legal policy or user agreement. Formal policies must be reviewed and approved before public launch.","Hizi ni kanuni za hatua ya muundo, si sera ya kisheria au makubaliano yaliyoidhinishwa. Sera rasmi lazima zipitiwe na kuidhinishwa kabla ya uzinduzi.")}</div>${priv?`<h2>${t("Information and consent","Taarifa na ridhaa")}</h2><p>${t("The proposed platform should collect only appropriate information for its purpose, identify who handles an enquiry and seek consent before sharing confidential bond indications with relevant intermediaries.","Mfumo unaopendekezwa unapaswa kukusanya taarifa zinazofaa tu, kutambua mhusika wa ombi na kuomba ridhaa kabla ya kushiriki taarifa za faragha za hatifungani.")}</p><h2>${t("This design preview","Toleo hili la muundo")}</h2><p>${t("Enquiries submitted through the form are stored by DaKa World for review and follow-up. The language preference is saved on your device.","Maombi yanayotumwa kupitia fomu yanahifadhiwa na DaKa World kwa ajili ya kupitia na kufuatilia. Chaguo la lugha huhifadhiwa kwenye kifaa chako.")}</p>`:`<h2>${t("Roles and responsibilities","Majukumu na wajibu")}</h2><p>${t("DaKa World is designed for commercial discovery and introductions. Buyers and suppliers remain responsible for their agreements. Financing providers independently assess applications and make credit decisions.","DaKa World imeundwa kwa utambuzi na utambulisho wa biashara. Wanunuzi na wasambazaji wanawajibika kwa makubaliano yao. Watoa ufadhili hutathmini maombi na kufanya maamuzi ya mikopo kwa kujitegemea.")}</p><h2>${t("Bond interests and settlement","Nia za hatifungani na malipo")}</h2><p>${t("Bond indications of interest are nonbinding. Execution, custody and settlement must be handled by appropriately authorised providers. No customer funds are held in this design preview.","Nia za hatifungani si ahadi ya kisheria. Utekelezaji, utunzaji na malipo hufanywa na watoa huduma walioidhinishwa. Fedha za wateja hazishikiliwi katika toleo hili.")}</p><h2>${t("Service availability","Upatikanaji wa huduma")}</h2><p>${t("Service activation, formal rules, pricing, payment and delivery arrangements are subject to operational, contractual and regulatory review.","Uzinduzi, kanuni rasmi, bei, malipo na uwasilishaji vinategemea ukaguzi wa kiutendaji, kimkataba na kisheria.")}</p>`}</div></section>`;
}
function openEnquiry(key){
 if(databaseEnabled()){databaseEnquiry(dialogue, key || "General enquiry");return;}
 enquiryService=key||"General";
 const opts=[["General",t("General opportunity","Fursa ya jumla")],...Object.keys(serviceData).map(k=>[k,label(k)])];
 dialogue.innerHTML=`<div class="dialog-header"><div><h2 id="enquiry-title">${t("Prepare your DaKa enquiry","Andaa ombi lako la DaKa")}</h2><p>${t("Start with the opportunity that matters to you.","Anza na fursa inayokuhusu.")}</p></div><button type="button" class="close-dialog" aria-label="${t("Close","Funga")}">×</button></div><div class="dialog-body"><div class="notice">${t("Design preview: this creates a private brief on your device. Nothing is submitted to DaKa World.","Toleo la muundo: hili linaunda maelezo ya faragha kwenye kifaa chako. Hakuna kinachotumwa kwa DaKa World.")}</div><form id="enquiry-form"><div class="form-row"><div class="field"><label for="service">${t("Service","Huduma")}</label><select id="service" name="service">${opts.map(([k,v])=>`<option value="${k}" ${k===enquiryService?"selected":""}>${v}</option>`).join("")}</select></div><div class="field"><label for="role">${t("Your role","Jukumu lako")}</label><select id="role" name="role" required><option value="">${t("Choose your role","Chagua jukumu lako")}</option>${[["Buyer","Mnunuzi"],["Supplier","Msambazaji"],["Investor","Mwekezaji"],["Institution or financier","Taasisi au mfadhili"],["Other","Nyingine"]].map(v=>`<option>${tr(v)}</option>`).join("")}</select></div></div><div class="field"><label for="organisation">${t("Organisation (optional)","Shirika (si lazima)")}</label><input id="organisation" name="organisation" maxlength="120" placeholder="${t("Business or organisation name","Jina la biashara au shirika")}"></div><div class="field"><label for="country">${t("Market or location","Soko au eneo")}</label><input id="country" name="country" maxlength="100" placeholder="${t("e.g. Tanzania","mf. Tanzania")}" required></div><div class="field"><label for="need">${t("Describe your opportunity","Eleza fursa yako")}</label><textarea id="need" name="need" required maxlength="1500" placeholder="${t("What are you looking to achieve? Do not include confidential financial or personal information.","Unataka kufikia nini? Usijumuishe taarifa za siri za fedha au za binafsi.")}"></textarea></div><button class="btn btn-primary" style="width:100%" type="submit">${t("Create enquiry brief","Unda maelezo ya ombi")}</button></form><div id="enquiry-result"></div></div>`;
 if(!dialogue.open)dialogue.showModal();
 dialogue.querySelector(".close-dialog").addEventListener("click",()=>dialogue.close());
 $("#enquiry-form").addEventListener("submit",e=>{
  e.preventDefault();
  const fd=new FormData(e.currentTarget);
  const selected=String(fd.get("service"));
  const service=selected==="General"?t("General opportunity","Fursa ya jumla"):label(selected);
  const brief=`DaKa World | DaKa Fursa. Catch Opportunities.\n${t("ENQUIRY BRIEF","MAELEZO YA OMBI")}\n\n${t("Service","Huduma")}: ${service}\n${t("Role","Jukumu")}: ${fd.get("role")}\n${t("Organisation","Shirika")}: ${fd.get("organisation")||t("Not specified","Halijatajwa")}\n${t("Location","Eneo")}: ${fd.get("country")}\n\n${t("Opportunity","Fursa")}:\n${fd.get("need")}\n\n${t("Prepared locally in the DaKa World website design preview. This is not a submitted enquiry or binding transaction.","Imeandaliwa katika toleo la muundo wa tovuti ya DaKa World. Si ombi lililotumwa wala muamala unaofunga kisheria.")}`;
  $("#enquiry-result").innerHTML=`<div class="brief-result" id="brief-content"></div><div class="dialog-buttons"><button class="btn btn-primary" id="download-brief" type="button">${t("Download brief","Pakua maelezo")}</button><button class="btn btn-outline" id="copy-brief" type="button">${t("Copy brief","Nakili maelezo")}</button></div><div class="dialog-buttons"><button class="btn btn-outline" id="save-brief" type="button">${t("Save to this browser's admin preview","Hifadhi kwenye onyesho la msimamizi la kivinjari hiki")}</button></div><div class="status" role="status" id="brief-status"></div>`;
  $("#brief-content").textContent=brief;
  const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8, "0")).join("");
  const enquiry = { id, service, brief, status: "new", createdAt: new Date().toISOString() };
  $("#save-brief").addEventListener("click", event => {
   try {
    previewRepository.saveEnquiry(enquiry);
    event.currentTarget.disabled = true;
    $("#brief-status").textContent = t("Saved to this browser's admin preview.", "Imehifadhiwa kwenye onyesho la msimamizi la kivinjari hiki.");
   } catch {
    $("#brief-status").textContent = t("Browser storage is unavailable. You can still copy or download the brief.", "Hifadhi ya kivinjari haipatikani. Unaweza kunakili au kupakua maelezo.");
   }
  });
  $("#download-brief").addEventListener("click",()=>{const u=URL.createObjectURL(new Blob([brief],{type:"text/plain;charset=utf-8"}));let a=document.createElement("a");a.href=u;a.download="DaKa_World_Enquiry.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$("#brief-status").textContent=t("Your local brief is ready.","Maelezo yako yako tayari.")});
  $("#copy-brief").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(brief);$("#brief-status").textContent=t("Brief copied.","Maelezo yamenakiliwa.")}catch{const sel=window.getSelection();const r=document.createRange();r.selectNodeContents($("#brief-content"));sel.removeAllRanges();sel.addRange(r);$("#brief-status").textContent=t("Brief selected. Copy it using your keyboard.","Maelezo yamechaguliwa. Nakili kwa kutumia kibodi.")}});
  $("#enquiry-result").scrollIntoView({behavior:"smooth",block:"nearest"});
 });
}
function renderAll(scroll=true){
 const raw = location.hash.substring(1) || location.pathname.replace(/^\/+|\/+$/g, "") || "home";
 const homeAnchor=["opportunities","pathways","solutions","financial-hub","main-content"].includes(raw);
 route=homeAnchor?"home":raw;
 if(!["home","about","marketplace","local","contact","careers","privacy","terms",...Object.keys(serviceData)].includes(route))route="home";
 document.documentElement.lang=language;
 renderHeader();renderFooter();
 if(route==="home")renderHome();
 else if(serviceData[route])renderService(route);
 else if(route==="marketplace")renderMarketplace();
 else if(route==="local")renderLocalMarketplace();
 else if(route==="about")renderAbout();
 else if(route==="contact")renderContact();
 else if(route==="careers")renderCareers();
 else if(route==="privacy"||route==="terms")renderPolicy(route);
 const liveRoute = {
  contact: ["/contact", t("Open the contact form", "Fungua fomu ya mawasiliano")],
  careers: ["/careers", t("View current openings", "Tazama nafasi za sasa")],
  finance: ["/financial-hub", t("Open the Financial Hub", "Fungua Kitovu cha Fedha")],
 };
 if (liveRoute[route]) {
  const [href, text] = liveRoute[route];
  main.querySelector(".page-hero .wrap")?.insertAdjacentHTML("beforeend", `<div class="live-page-link">${button(text, href, "btn-glass")}</div>`);
 }
 document.title=(route==="home"?t("Catch Opportunities","Nasa Fursa"):serviceData[route]?label(route):({about:t("About DaKa","Kuhusu DaKa"),marketplace:t("Digital Marketplace","Soko la Kidijitali"),local:localLabel(),contact:t("Contact","Mawasiliano"),careers:t("Careers","Ajira"),privacy:t("Privacy principles","Kanuni za Faragha"),terms:t("Operating principles","Kanuni za Uendeshaji")})[route])+" | DaKa World";
 if(scroll){if(homeAnchor&&raw!=="main-content"){requestAnimationFrame(()=>document.getElementById(raw)?.scrollIntoView({behavior:"smooth",block:"start"}));}else{window.scrollTo({top:0,behavior:"instant"})}}
}
document.addEventListener("click",e=>{
 if(handleLocalClick(e))return;
 const enquiry=e.target.closest("[data-enquiry]");if(enquiry){openEnquiry(enquiry.dataset.enquiry);return}
 const r=e.target.closest("[data-role]");if(r){selectedRole=r.dataset.role;renderRole();return}
 const f=e.target.closest("[data-filter]");if(f){marketCategory=f.dataset.filter;renderExamples();return}
 const a=e.target.closest("a[href^='#']");if(a&&a.getAttribute("href")!=="#main-content"){closeMenus();if(a.hash===location.hash){e.preventDefault();renderAll(true)}}
 if(!e.target.closest(".nav-dropdown"))document.querySelectorAll(".nav-dropdown.open").forEach(d=>{d.classList.remove("open");d.querySelector("button").setAttribute("aria-expanded","false")});
});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&!dialogue.open)closeMenus();
 const tab=e.target.closest(".role-tab");
 if(tab&&["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){
  e.preventDefault();const keys=Object.keys(roles);let i=keys.indexOf(selectedRole);
  if(e.key==="Home")i=0;else if(e.key==="End")i=keys.length-1;else i=(i+(e.key==="ArrowRight"?1:-1)+keys.length)%keys.length;
  selectedRole=keys[i];renderRole();document.querySelector(`[data-role="${selectedRole}"]`).focus();
 }
});
window.addEventListener("hashchange",()=>{if(location.hash==="#main-content"){main.focus();return}renderAll(true)});
/* Local discovery marketplace: guest browsing and device-only listing previews. */
const localLabel=()=>t("Local Marketplace","Soko la Karibu");
const localTypes={sale:["For sale","Inauzwa"],rent:["For rent","Inapangishwa"],wanted:["Looking for","Natafuta"],service:["Services","Huduma"]};
const localCategories={property:["Property, plots & rentals","Majengo, viwanja na upangishaji"],livestock:["Agriculture & livestock","Kilimo na mifugo"],fashion:["Clothing & fashion","Nguo na mitindo"],home:["Home & living","Nyumbani na maisha"],electronics:["Electronics","Vifaa vya kielektroniki"],transport:["Vehicles & transport","Magari na usafiri"],services:["Local services","Huduma za karibu"],other:["Other goods & services","Bidhaa na huduma nyingine"]};
const localSamples=[
 {id:"h1",type:"sale",category:"property",title:["Family home for sale","Nyumba ya familia inauzwa"],area:"Mbezi Beach, Dar es Salaam",desc:["Spacious family house with four bedrooms, parking and a private garden. Arrange a viewing and discuss the asking price with the owner.","Nyumba yenye vyumba vinne, maegesho na bustani binafsi. Panga kutembelea na kujadili bei na mmiliki."],image:"local-house"},
 {id:"a1",type:"rent",category:"property",title:["Modern apartment to rent","Fleti ya kisasa inapangishwa"],area:"Mikocheni, Dar es Salaam",desc:["Two bedroom apartment with a bright living area. Rental terms and availability can be discussed directly.","Fleti ya vyumba viwili yenye sebule nzuri. Masharti ya upangishaji na upatikanaji yanaweza kujadiliwa moja kwa moja."],image:"local-apartment"},
 {id:"c1",type:"sale",category:"livestock",title:["Fresh local chickens","Kuku wa kienyeji"],area:"Kibaha, Pwani",desc:["Local poultry available for households, caterers and restaurants. Enquire about quantities, availability and collection.","Kuku wanapatikana kwa kaya, wapishi na migahawa. Uliza kuhusu kiasi, upatikanaji na uchukuaji."],image:"local-chickens"},
 {id:"f1",type:"sale",category:"fashion",title:["Clothing and African prints","Nguo na vitambaa vya Kiafrika"],area:"Kariakoo, Dar es Salaam",desc:["Everyday clothing and colourful fabrics from a local seller. Discover available styles and discuss the price.","Nguo za kila siku na vitambaa vya rangi kutoka kwa muuzaji wa karibu. Chunguza mitindo na jadili bei."],image:"local-clothes"},
 {id:"w1",type:"wanted",category:"property",title:["Looking for an apartment","Natafuta fleti"],area:"Sinza or Mikocheni, Dar es Salaam",desc:["Seeking a two bedroom apartment in or around Sinza or Mikocheni. A secure compound and access to public transport are preferred. Owners and agents may respond.","Natafuta fleti ya vyumba viwili Sinza au Mikocheni. Eneo salama na usafiri wa umma vinapendelewa. Wamiliki na mawakala wanaweza kujibu."]},
 {id:"w2",type:"wanted",category:"livestock",title:["Chickens needed for catering","Kuku wanahitajika kwa upishi"],area:"Kinondoni, Dar es Salaam",desc:["Caterer seeking a local poultry supplier for an upcoming event. Looking to discuss quantity, delivery and availability.","Mpishi anatafuta msambazaji wa kuku kwa tukio lijalo. Kiasi, uwasilishaji na upatikanaji vitajadiliwa."]},
 {id:"w3",type:"wanted",category:"services",title:["Looking for a nearby veterinarian","Natafuta daktari wa mifugo wa karibu"],area:"Mbezi or Tegeta, Dar es Salaam",desc:["Seeking a veterinary professional who offers animal consultations within the vicinity. Please indicate location and availability.","Natafuta mtaalamu wa mifugo anayetoa huduma katika eneo hili. Taja eneo na upatikanaji."]},
 {id:"s1",type:"service",category:"services",title:["Home and office cleaning","Usafi wa nyumbani na ofisini"],area:"Dar es Salaam",desc:["A local cleaning service for homes, apartments and offices. Discuss the scope of work and arrange a suitable time.","Huduma ya usafi kwa nyumba, fleti na ofisi. Jadili kazi zinazohitajika na panga muda unaofaa."]},
 {id:"p1",type:"sale",category:"property",title:["Residential plot","Kiwanja cha makazi"],area:"Kigamboni, Dar es Salaam",desc:["Residential land offered for sale. Ask about size, access, title documents and viewing arrangements. Price can be negotiated.","Kiwanja cha makazi kinauzwa. Uliza ukubwa, njia, hati na utaratibu wa kutembelea. Bei inaweza kujadiliwa."]},
 {id:"e1",type:"sale",category:"electronics",title:["Preowned refrigerator","Jokofu lililotumika"],area:"Ilala, Dar es Salaam",desc:["Household refrigerator offered for sale. Ask for condition, dimensions and collection arrangements.","Jokofu la nyumbani linauzwa. Uliza hali, vipimo na utaratibu wa kuchukua."]},
 {id:"v1",type:"service",category:"services",title:["Mobile veterinary services","Huduma za mifugo zinazotembea"],area:"Tegeta, Dar es Salaam",desc:["Illustrative service provider offering animal care consultations and visits within the surrounding area. Confirm qualifications and availability.","Mfano wa mtoa huduma za mashauriano na ziara za mifugo katika maeneo ya karibu. Hakiki sifa na upatikanaji."]},
 {id:"t1",type:"wanted",category:"transport",title:["Seeking local delivery transport","Natafuta usafiri wa kusafirisha bidhaa"],area:"Temeke, Dar es Salaam",desc:["Looking for a local transporter for small deliveries within the city. Discuss capacity, timing and costs.","Natafuta msafirishaji wa mizigo midogo ndani ya jiji. Jadili uwezo, muda na gharama."]}
];
function readLocalPosts(){return previewRepository.listings().filter(x=>localTypes[x.type]&&localCategories[x.category]&&typeof x.title==="string"&&typeof x.area==="string"&&typeof x.desc==="string")}
let localPosts=readLocalPosts(),localQuery="",localArea="",localCategory="all",localType="all",localMessage="";
const localText=x=>Array.isArray(x)?tr(x):String(x||"");
const localAll=()=>databaseEnabled()?localPosts:[...localPosts.filter(post=>post.status!=="hidden"),...localSamples];
const isPreview=x=>x.id.startsWith("user-");
const localPhoto=x=>x.published && /^\/uploads\/listings\/[a-f0-9]+\.(jpg|jpeg|png|webp)$/.test(x.photo)?x.photo:x.image?asset(x.image):typeof x.photo==="string"&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.photo)?x.photo:"";
const localPrice=x=>x.price!==undefined&&x.price!==null&&x.price!==""?("TZS "+Number(x.price).toLocaleString(language==="sw"?"sw-TZ":"en-TZ")):t("Price on enquiry","Bei kwa mazungumzo");
const localCategoryName=x=>tr(localCategories[x.category]);
function localCard(x){
 const photo=localPhoto(x),preview=isPreview(x);
 return `<article class="local-card"><div class="local-cover ${photo?"has-photo":"local-no-photo"}">${photo?`<img src="${esc(photo)}" loading="lazy" alt="${esc(localText(x.title))}">`:`<div class="local-cover-copy"><span>${x.type==="wanted"?t("Demand","Mahitaji"):t("Local opportunity","Fursa ya karibu")}</span><h3>${esc(localCategoryName(x))}</h3></div>`}<span class="local-type ${x.type}">${tr(localTypes[x.type])}</span></div><div class="local-card-body"><div class="local-meta"><span>${esc(localCategoryName(x))}</span><span>${x.published?t("Published","Imechapishwa"):preview?t("Your preview","Mfano wako"):t("Example","Mfano")}</span></div><h3>${esc(localText(x.title))}</h3><p class="local-location"><span aria-hidden="true">⌖</span> ${esc(x.area)}</p><p class="local-description">${esc(localText(x.desc))}</p><div class="local-card-bottom"><strong>${x.type==="wanted"&&(x.price===null||x.price===undefined||x.price==="")?t("Budget not disclosed","Bajeti haijatajwa"):localPrice(x)}</strong><button class="text-link" type="button" data-local-detail="${esc(x.id)}">${t("View details","Ona maelezo")} <span aria-hidden="true">→</span></button></div></div></article>`;
}
function renderLocalCards(){
 if(databaseEnabled()){
  document.querySelectorAll("[data-local-type]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.localType===localType)));
  void databaseListings({query:localQuery,area:localArea,category:localCategory,type:localType,render:localCard,onRecords:records=>{localPosts=records}});
  return;
 }

 const found=localAll().filter(x=>{
  const words=[localText(x.title),localText(x.desc),localCategoryName(x),x.area,...(Array.isArray(x.title)?x.title:[]),...(Array.isArray(x.desc)?x.desc:[])].join(" ").toLowerCase();
  return (localType==="all"||x.type===localType)&&(localCategory==="all"||x.category===localCategory)&&localQuery.toLowerCase().trim().split(/\s+/).every(v=>words.includes(v))&&x.area.toLowerCase().includes(localArea.toLowerCase().trim())
 });
 $("#local-count").textContent=t(found.length+" opportunities found", "Fursa "+found.length+" zimepatikana");
 document.querySelectorAll("[data-local-type]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.localType===localType)));
 $("#local-grid").innerHTML=found.length?found.map(localCard).join(""):`<div class="local-empty"><h3>${t("Nothing matches this search yet.","Hakuna matokeo yanayolingana bado.")}</h3><p>${t("Try another area or category, or post what you are looking for.","Jaribu eneo au kundi jingine, au chapisha unachotafuta.")}</p><button class="btn btn-primary" data-local-post="wanted">${t("Post what you need","Chapisha unachohitaji")}</button></div>`;
}
function localPostButton(type,text,cls="btn-primary"){return `<button type="button" class="btn ${cls}" data-local-post="${type}">${text}</button>`}
function renderLocalMarketplace(){
 main.innerHTML=`<section class="local-hero"><div class="wrap local-hero-inner"><div><div class="crumb"><a href="#home">${t("Home","Mwanzo")}</a><span class="breadcrumb-dot"></span><span>${localLabel()}</span></div><div class="eyebrow white">${t("Discover. Connect. Trade locally.","Gundua. Ungana. Fanya biashara karibu.")}</div><h1>${t("Your world of","Dunia yako ya")} <span>${t("local opportunity.","fursa za karibu.")}</span></h1><p>${t("Find a home, source chickens for an event, discover a nearby specialist, sell something you own or advertise your services. Whatever you are looking for, start here.","Tafuta nyumba, kuku kwa ajili ya tukio, mtaalamu wa karibu, uza unachomiliki au tangaza huduma zako. Chochote unachotafuta, anza hapa.")}</p><div class="hero-buttons">${localPostButton("sale",t("Post an opportunity","Chapisha fursa"),"btn-mint")}<button class="btn btn-glass" data-local-browse>${t("Browse the marketplace","Chunguza soko")}</button></div><div class="local-guest"><span>✓</span> ${t("Explore freely. No account required to browse.","Chunguza kwa uhuru. Hakuna akaunti inayohitajika kuvinjari.")}</div></div><div class="local-hero-mosaic"><img src="${asset("local-house")}" alt="${t("Illustrative local home","Mfano wa nyumba")}"><img src="${asset("local-chickens")}" alt="${t("Illustrative local chickens","Mfano wa kuku")}"><img src="${asset("local-clothes")}" alt="${t("Illustrative local clothing and fabric","Mfano wa mavazi na vitambaa")}"><img src="${asset("local-apartment")}" alt="${t("Illustrative apartment","Mfano wa fleti")}"></div></div></section>
 <section class="local-intents"><div class="wrap local-intent-grid">
 ${[["browse",t("Just exploring","Ninachunguza"),t("Discover what is available near you","Gundua kinachopatikana karibu nawe")],["sale",t("I want to sell or rent out","Ninataka kuuza au kupangisha"),t("List a product, property or other item","Orodhesha bidhaa, jengo au kitu kingine")],["wanted",t("I am looking for something","Ninatafuta kitu"),t("Post your need and let suppliers find you","Chapisha hitaji lako ili wauzaji wakupate")],["service",t("I offer a service","Ninatoa huduma"),t("Promote your skills and reach local customers","Tangaza ujuzi na ufikie wateja wa karibu")]].map(([type,title,d])=>`<button class="local-intent" ${type==="browse"?"data-local-browse":`data-local-post="${type}"`}><strong>${title}</strong><span>${d}</span><span class="intent-arrow" aria-hidden="true">→</span></button>`).join("")}
 </div></section>
 <section class="section local-discover" id="local-discover"><div class="wrap"><div class="heading-row"><div><div class="eyebrow">${t("Offers and requests","Ofa na mahitaji")}</div><h2>${t("Discover what is near you.","Gundua kilicho karibu nawe.")}</h2></div><p>${t("You do not need to be a business or have a formal procurement request. Anyone can explore local goods, property, services, and opportunities.","Huhitaji kuwa biashara au kuwa na ombi rasmi la ununuzi. Kila mtu anaweza kuchunguza bidhaa, majengo, huduma na fursa za karibu.")}</p></div>
 <div class="local-search"><div class="field"><label for="local-search">${t("What are you looking for?","Unatafuta nini?")}</label><input id="local-search" value="${esc(localQuery)}" placeholder="${t("e.g. apartment, chickens, clothes, vet","mf. fleti, kuku, nguo, daktari wa mifugo")}"></div><div class="field"><label for="local-area">${t("Location or vicinity","Eneo au mtaa")}</label><input id="local-area" value="${esc(localArea)}" placeholder="${t("e.g. Kinondoni, Mbezi","mf. Kinondoni, Mbezi")}"></div><div class="field"><label for="local-category">${t("Category","Kundi")}</label><select id="local-category"><option value="all">${t("All categories","Makundi yote")}</option>${Object.entries(localCategories).map(([k,v])=>`<option value="${k}" ${k===localCategory?"selected":""}>${tr(v)}</option>`).join("")}</select></div><button type="button" class="btn btn-primary" data-local-search>${t("Search","Tafuta")}</button></div>
 <div class="local-toolbar"><div class="filterbar" aria-label="${t("Filter local opportunities","Chuja fursa za karibu")}"><button type="button" data-local-type="all">${t("All listings","Orodha zote")}</button>${Object.entries(localTypes).map(([k,v])=>`<button type="button" data-local-type="${k}">${tr(v)}</button>`).join("")}</div><button type="button" class="text-link" data-local-clear>${t("Clear filters","Ondoa vichujio")}</button></div>
 <div class="local-results"><p id="local-count" aria-live="polite"></p><p>${t("Illustrative listings and your private preview posts","Mifano ya matangazo na machapisho yako ya majaribio")}</p></div><p class="status" id="local-status" role="status">${esc(localMessage)}</p><div class="local-grid" id="local-grid"></div>
 <div class="local-bottom"><div><h3>${t("Can't find what you need?","Hupati unachohitaji?")}</h3><p>${t("Post a request. Describe what you need, where you need it and your budget if you wish. Let the right people discover you.","Chapisha ombi. Eleza hitaji, eneo na bajeti ukitaka. Ruhusu watu wanaofaa wakugundue.")}</p></div>${localPostButton("wanted",t("Post what you need","Chapisha unachohitaji"),"btn-mint")}</div>
 <div class="local-assurance"><div><strong>${t("Browse without registering","Vinjari bila kujisajili")}</strong><p>${t("Search, filter and open listing details as a guest.","Tafuta, chuja na fungua maelezo kama mgeni.")}</p></div><div><strong>${t("Your price, your choice","Bei yako, uamuzi wako")}</strong><p>${t("List an asking price, or leave it open for discussion.","Weka bei au iache kwa mazungumzo.")}</p></div><div><strong>${t("Register when ready to connect","Jisajili ukiwa tayari kuungana")}</strong><p>${t("The planned marketplace requires an account when you wish to contact a counterpart or proceed with a transaction.","Soko linalopangwa litahitaji akaunti unapotaka kuwasiliana na mhusika au kuendelea na muamala.")}</p></div></div>
 <p class="local-footnote">${databaseEnabled()?t("Listings are reviewed before publication. Verify details before agreeing terms.","Matangazo hupitiwa kabla ya kuchapishwa. Hakiki taarifa kabla ya kukubaliana."):t("Design preview. Listings remain on this device.","Toleo la muundo. Matangazo yanabaki kwenye kifaa hiki.")}</p>
 </div></section>`;
 ["local-search","local-area","local-category"].forEach(id=>$("#"+id).addEventListener(id==="local-category"?"change":"input",()=>{localQuery=$("#local-search").value;localArea=$("#local-area").value;localCategory=$("#local-category").value;renderLocalCards()}));renderLocalCards();
}
function showLocalDialog(title,subtitle,body){
 dialogue.innerHTML=`<div class="dialog-header"><div><h2 id="enquiry-title">${title}</h2><p>${subtitle}</p></div><button type="button" class="close-dialog" aria-label="${t("Close","Funga")}">×</button></div><div class="dialog-body">${body}</div>`;
 if(!dialogue.open)dialogue.showModal();dialogue.querySelector(".close-dialog").addEventListener("click",()=>dialogue.close());dialogue.scrollTop=0;
}
function openLocalPost(type="sale"){
 if(databaseEnabled()){location.href="/workspace#my-listings";return;}
 showLocalDialog(t("Post an opportunity","Chapisha fursa"),t("What do you offer or need?","Unatoa au unahitaji nini?"),`<div class="notice">${t("Create a listing preview without an account. Your listing is saved on this device only, not published. Do not include personal contact details or exact private addresses.","Unda mfano wa tangazo bila akaunti. Tangazo linahifadhiwa kwenye kifaa hiki pekee, halichapishwi. Usijumuishe mawasiliano binafsi au anwani binafsi kamili.")}</div><form id="local-post-form">
 <div class="form-row"><div class="field"><label for="lp-type">${t("Listing type","Aina ya tangazo")}</label><select id="lp-type" name="type">${Object.entries(localTypes).map(([k,v])=>`<option value="${k}" ${k===type?"selected":""}>${tr(v)}</option>`).join("")}</select></div><div class="field"><label for="lp-cat">${t("Category","Kundi")}</label><select name="category" id="lp-cat" required><option value="">${t("Choose category","Chagua kundi")}</option>${Object.entries(localCategories).map(([k,v])=>`<option value="${k}">${tr(v)}</option>`).join("")}</select></div></div>
 <div class="field"><label for="lp-title">${t("Listing title","Kichwa cha tangazo")}</label><input id="lp-title" name="title" required maxlength="100" placeholder="${t("e.g. Three bedroom house for sale","mf. Nyumba ya vyumba vitatu inauzwa")}"></div><div class="field"><label for="lp-area">${t("Location or vicinity","Eneo au mtaa")}</label><input id="lp-area" name="area" required maxlength="100" placeholder="${t("e.g. Mikocheni, Dar es Salaam","mf. Mikocheni, Dar es Salaam")}"></div>
 <div class="field"><label for="lp-price" id="lp-price-label">${type==="wanted"?t("Indicative budget (TZS, optional)","Bajeti (TZS, si lazima)"):t("Asking price (TZS, optional)","Bei (TZS, si lazima)")}</label><input type="number" id="lp-price" name="price" min="0" max="999999999999999" step="1" placeholder="${t("Leave blank to discuss","Acha wazi kwa mazungumzo")}"></div>
 <div class="field"><label for="lp-desc">${t("Description and details","Maelezo")}</label><textarea id="lp-desc" name="desc" maxlength="1200" required placeholder="${t("Describe condition, features, quantity, preferred area, availability or any relevant details.","Eleza hali, sifa, kiasi, eneo unalopendelea, upatikanaji au taarifa nyingine.")}"></textarea></div><div class="field"><label for="lp-photo">${t("Add a photo (optional, up to 1 MB)","Ongeza picha (si lazima, hadi MB 1)")}</label><input id="lp-photo" type="file" accept="image/jpeg,image/png,image/webp"></div>
 <button class="btn btn-primary" style="width:100%" type="submit">${t("Save listing preview","Hifadhi mfano wa tangazo")}</button><p class="status" id="lp-status" role="status"></p></form>`);
 $("#lp-type").addEventListener("change",()=>$("#lp-price-label").textContent=$("#lp-type").value==="wanted"?t("Indicative budget (TZS, optional)","Bajeti (TZS, si lazima)"):t("Asking price (TZS, optional)","Bei (TZS, si lazima)"));
 $("#local-post-form").addEventListener("submit",async e=>{
  e.preventDefault();const form=e.currentTarget,fd=new FormData(form),photoFile=$("#lp-photo").files[0],submit=form.querySelector("[type=submit]");submit.disabled=true;
  try{
    let photo="";if(photoFile){if(photoFile.size>1048576||!["image/jpeg","image/png","image/webp"].includes(photoFile.type))throw Error(t("Choose a JPG, PNG or WebP photo no larger than 1 MB.","Chagua picha ya JPG, PNG au WebP isiyozidi MB 1."));photo=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=reject;r.readAsDataURL(photoFile)})}
    const post={id:"user-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),type:fd.get("type"),category:fd.get("category"),title:String(fd.get("title")).trim(),area:String(fd.get("area")).trim(),desc:String(fd.get("desc")).trim(),price:fd.get("price")===""?null:Number(fd.get("price")),photo};
    if(!post.title||!post.area||!post.desc)throw Error(t("Complete the title, location and description.","Jaza kichwa, eneo na maelezo."));
    localPosts.unshift(post);try{previewRepository.saveListing(post);localMessage=t("Your listing preview was saved on this device. It is not public.","Mfano wa tangazo umehifadhiwa kwenye kifaa hiki. Si wa umma.")}catch{localMessage=t("Your listing is visible in this session only; device storage is unavailable.","Tangazo linaonekana katika kipindi hiki pekee; hifadhi haipatikani.")}
    localQuery="";localArea="";localCategory="all";localType="all";dialogue.close();if(route!=="local"){location.hash="local"}else{renderLocalMarketplace();$("#local-discover").scrollIntoView({behavior:"smooth"})}
  }catch(err){$("#lp-status").textContent=err.message||t("Photo could not be read.","Picha haikusomeka.");submit.disabled=false}
 });
}
function openLocalDetails(id){
 const x=localAll().find(p=>p.id===id);if(!x)return;
 const photo=localPhoto(x),preview=isPreview(x);
 showLocalDialog(esc(localText(x.title)),esc(x.area),`${photo?`<img class="local-detail-photo" src="${esc(photo)}" alt="${esc(localText(x.title))}">`:""}<div class="local-detail-meta"><span class="local-type ${x.type}">${tr(localTypes[x.type])}</span><span>${esc(localCategoryName(x))}</span></div><h3 class="local-detail-price">${x.type==="wanted"&&(x.price===null||x.price===undefined||x.price==="")?t("Budget not disclosed","Bajeti haijatajwa"):localPrice(x)}</h3><p class="local-detail-description">${esc(localText(x.desc))}</p><div class="notice">${x.published?t("Send an enquiry about this listing. DaKa will review your request.","Tuma ombi kuhusu tangazo hili. DaKa itapitia ombi lako."):preview?t("This is your private listing preview. No one else can see it.","Huu ni mfano wako wa faragha. Hakuna mtu mwingine anayeuona."):t("Illustrative listing. This is not an active offer or request. In the live marketplace, guests can view details and register only when ready to connect.","Mfano wa tangazo. Si ofa au ombi halisi. Katika soko halisi, wageni wanaweza kuona maelezo na kujisajili wakitaka kuungana.")}</div><div class="dialog-buttons">${preview?`<button class="btn btn-outline" data-local-delete="${esc(id)}">${t("Remove preview","Ondoa mfano")}</button>`:`<button class="btn btn-primary" data-local-connect="${esc(id)}">${x.published?t("Send enquiry","Tuma ombi"):t("Register to connect","Jisajili ili kuungana")}</button>`}<button class="btn btn-outline" data-local-close>${t("Continue browsing","Endelea kuvinjari")}</button></div>`);
}
function openLocalConnect(id){
 if(databaseEnabled()){const listing=localAll().find(p=>p.id===id);if(listing)databaseEnquiry(dialogue,listing.title,id);return;}
 const x=localAll().find(p=>p.id===id);if(!x)return;
 showLocalDialog(t("Ready to connect?","Uko tayari kuungana?"),esc(localText(x.title)),`<h3>${t("Discovery is open to everyone.","Ugunduzi uko wazi kwa kila mtu.")}</h3><p style="margin:12px 0 20px">${t("When you decide to buy, rent, respond to a request or contact a service provider, the live DaKa marketplace will ask you to create an account or sign in. That is the point at which a connection becomes a transaction opportunity.","Unapoamua kununua, kukodisha, kujibu ombi au kuwasiliana na mtoa huduma, soko halisi la DaKa litakuomba kuunda akaunti au kuingia. Hapo muunganisho unakuwa fursa ya muamala.")}</p><div class="notice">${t("Live registration and messaging are not connected to this design preview. No account is created and no message is sent.","Usajili na ujumbe halisi haujaunganishwa na toleo hili. Hakuna akaunti inayoundwa wala ujumbe unaotumwa.")}</div><div class="dialog-buttons"><button type="button" class="btn btn-primary" data-local-close>${t("Continue browsing","Endelea kuvinjari")}</button></div>`);
}
function handleLocalClick(e){
 const b=e.target.closest("[data-local-post],[data-local-browse],[data-local-type],[data-local-detail],[data-local-connect],[data-local-close],[data-local-delete],[data-local-search],[data-local-clear]");if(!b)return false;
 const d=b.dataset;
 if(d.localPost!==undefined)openLocalPost(d.localPost);
 else if(d.localBrowse!==undefined)$("#local-discover")?.scrollIntoView({behavior:"smooth"});
 else if(d.localType!==undefined){localType=d.localType;renderLocalCards()}
 else if(d.localDetail!==undefined)openLocalDetails(d.localDetail);
 else if(d.localConnect!==undefined)openLocalConnect(d.localConnect);
 else if(d.localClose!==undefined)dialogue.close();
 else if(d.localDelete!==undefined){
  const status = $("#local-status");
  try {
   previewRepository.removeListing(d.localDelete);
   localPosts = localPosts.filter(post => post.id !== d.localDelete);
   dialogue.close();
   renderLocalCards();
   status.textContent = t("Preview removed.", "Mfano umeondolewa.");
  } catch {
   dialogue.close();
   status.textContent = t("Could not remove the preview from browser storage.", "Imeshindikana kuondoa mfano kwenye hifadhi ya kivinjari.");
  }
 }
 else if(d.localSearch!==undefined){renderLocalCards();$("#local-count")?.scrollIntoView({behavior:"smooth",block:"center"})}
 else if(d.localClear!==undefined){localQuery="";localArea="";localCategory="all";localType="all";renderLocalMarketplace()}
 return true;
}

window.addEventListener("storage", event => {
 if (event.key === "daka-local-listings-v3" || event.key === null) {
  localPosts = readLocalPosts();
  if (route === "local") renderLocalCards();
 }
});
export function mountPublic() {
 main = $("#main-content");
 dialogue = $("#enquiry-dialog");
 renderAll(Boolean(location.hash));
}

