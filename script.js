/* =====================================================================
   DATA  (edit the text / numbers here to tune the game)
   ===================================================================== */
const ADMIN_PIN = '2468';          // change before the event
const HINT_COST = 15;             // AI advisor hint
const TOTAL_BUDGET = 130;         // raised: first solution + sabotage response + final investments
const GAME_MINUTES = 15;

const IND = [
  {id:'fin',   label:'Financial Health',       icon:'💰'},
  {id:'cust',  label:'Customer Satisfaction',  icon:'😊'},
  {id:'ops',   label:'Operational Efficiency', icon:'⚙️'},
  {id:'rel',   label:'AI Reliability',         icon:'🤖'},
  {id:'trust', label:'Customer Trust',         icon:'🤝'}
];

const CATS = [
  {id:'tech',  icon:'🧠', name:'AI Technology',      desc:'Better models, data pipelines and tooling', fx:{rel:.9, ops:.5, fin:.15}},
  {id:'ret',   icon:'🎁', name:'Customer Retention', desc:'Offers, support and win-back campaigns',    fx:{cust:.8, trust:.4, fin:.25}},
  {id:'train', icon:'🎓', name:'Employee Training',  desc:'Upskilling staff to work with the AI',      fx:{ops:.7, rel:.25, trust:.15}},
  {id:'sec',   icon:'🛡️', name:'Data Security',      desc:'Privacy, governance and data quality',      fx:{trust:.8, rel:.3, fin:.1}}
];

const SAB = [
  {id:'cut',    code:'BUDGET', icon:'💸', title:'BUDGET CUT',          fx:{fin:-6},                    budget:-10,
   ideal:{tech:.30, ret:.25, train:.25, sec:.20}, targets:['fin','ops'],
   effectsText:'Your remaining budget is reduced by 10 credits.',
   responses:[
    {id:'A', name:'Freeze hiring and renegotiate vendor contracts', cost:15, fit:10,
     desc:'Trim running costs quickly while protecting the core AI work.',
     pros:['Saves money quickly','Protects the most important AI work','Keeps the staff you already have'],
     cons:['Slows down new projects','Vendors may refuse to renegotiate','Team morale may dip'],
     fx:{fin:6, ops:3},
     why:'Cutting costs protects the core AI work while you stay lean.'},
    {id:'B', name:'Pause the AI programme until funding returns', cost:10, fit:3,
     desc:'Stop all AI spending and wait for the budget to recover.',
     pros:['Stops cash burn immediately','Cheapest response','Buys time to rethink'],
     cons:['Existing problems keep growing','Customers see no improvement','Restarting later costs time'],
     fx:{fin:3, ops:-6, rel:-4}},
    {id:'C', name:'Run an emergency fundraising roadshow', cost:30, fit:6,
     desc:'Pitch to investors to win back lost funding.',
     pros:['Could bring in fresh money','Shows confidence to the market','Builds investor relationships'],
     cons:['Costs time and money upfront','Success is not guaranteed','Distracts the leadership team'],
     fx:{fin:5, trust:2, ops:-3}}
   ]},
  {id:'rival',  code:'RIVAL',  icon:'🏁', title:'COMPETITOR ATTACK!',  fx:{cust:-12, trust:-6, fin:-4}, budget:0,
   ideal:{tech:.30, ret:.40, train:.15, sec:.15}, targets:['cust','trust'],
   effectsText:'Customers are switching to a faster competitor.',
   responses:[
    {id:'A', name:'Launch a loyalty and win-back offer', cost:20, fit:10,
     desc:'Reward loyal customers and invite lapsed ones back.',
     pros:['Quickly rewards loyal customers','Customers notice it within days','Wins some lost users back'],
     cons:['Discounts reduce profit','Competitors can copy it','Does not close the speed gap by itself'],
     fx:{cust:10, trust:4, fin:-2},
     why:'A win-back offer keeps loyal customers without a price war.'},
    {id:'B', name:'Rush-build the rival\'s features', cost:30, fit:3,
     desc:'Copy the competitor\'s headline features as fast as possible.',
     pros:['Closes the feature gap','Shows the market you can react','Reuses your existing technology'],
     cons:['Expensive and rushed','You stay one step behind','Quality risks from a quick build'],
     fx:{cust:4, rel:-4, fin:-3, ops:-3}},
    {id:'C', name:'Cut prices to beat the competitor', cost:15, fit:6,
     desc:'Undercut the rival to keep customers from leaving.',
     pros:['Instant appeal to shoppers','Cheap to start','Simple to communicate'],
     cons:['Squeezes your margins','May start a price war','Attracts bargain-hunters who leave later'],
     fx:{cust:7, fin:-6, trust:-2}}
   ]},
  {id:'revolt', code:'REVOLT', icon:'📣', title:'CUSTOMER REVOLT',     fx:{cust:-15, trust:-12},       budget:0,
   ideal:{tech:.15, ret:.35, train:.20, sec:.30}, targets:['cust','trust'],
   effectsText:'Angry customers are going public. Trust is collapsing.',
   responses:[
    {id:'A', name:'Public apology plus a fast-track support team', cost:25, fit:10,
     desc:'Say sorry openly and fix individual complaints quickly.',
     pros:['Shows customers you are listening','Solves individual complaints fast','Rebuilds trust in the open'],
     cons:['Admits fault publicly','Needs extra support staff','Slow to calm every critic'],
     fx:{cust:9, trust:9, fin:-2},
     why:'Customers want to be heard first, and fast support rebuilds trust.'},
    {id:'B', name:'Run a big PR and advertising campaign', cost:30, fit:3,
     desc:'Flood media and social channels with a positive message.',
     pros:['Reaches many people quickly','Can change the media story','Gets a positive message out'],
     cons:['May look like ignoring complaints','Costly','Does not fix the real issues'],
     fx:{cust:3, trust:2, fin:-3}},
    {id:'C', name:'Offer refunds or credits to everyone affected', cost:20, fit:6,
     desc:'Compensate every affected customer straight away.',
     pros:['Calms angry customers fast','Clear and fair gesture','Easy to set up'],
     cons:['Costs money per customer','Does not solve the cause','Some customers may still leave'],
     fx:{cust:7, trust:3, fin:-4}}
   ]},
  {id:'breach', code:'BREACH', icon:'🔓', title:'DATA DISASTER',       fx:{trust:-15, rel:-10, fin:-5}, budget:0,
   ideal:{tech:.30, ret:.10, train:.15, sec:.45}, targets:['trust','rel'],
   effectsText:'Sensitive data has been exposed.',
   responses:[
    {id:'A', name:'Run a security audit, fix the leak and notify customers', cost:30, fit:10,
     desc:'Find the cause, close it and tell affected customers openly.',
     pros:['Fixes the cause of the leak','Meets your legal duties','Shows honesty to customers'],
     cons:['Expensive','The bad news becomes public','Takes several weeks'],
     fx:{trust:8, rel:7, fin:-2},
     why:'Fixing the leak and telling customers is honest, legal and rebuilds trust.'},
    {id:'B', name:'Quietly patch it and monitor closely', cost:15, fit:3,
     desc:'Close the gap internally without announcing anything.',
     pros:['Cheap and quick','Avoids public panic','Limits disruption to the business'],
     cons:['Customers are not told','Legal and reputation risk if it comes out','Hidden problems may remain'],
     fx:{rel:4, trust:-4}},
    {id:'C', name:'Hire an outside cybersecurity firm on retainer', cost:25, fit:6,
     desc:'Bring in specialists to defend your systems long term.',
     pros:['Expert help straight away','Ongoing protection','Frees up your own team'],
     cons:['Ongoing fees','Outsiders need time to learn your systems','Customers are still not informed'],
     fx:{rel:6, trust:3, fin:-3}}
   ]},
  {id:'rebel',  code:'REBEL',  icon:'✋', title:'EMPLOYEE RESISTANCE', fx:{ops:-14, rel:-6},           budget:0,
   ideal:{tech:.25, ret:.10, train:.45, sec:.20}, targets:['ops','rel'],
   effectsText:'Staff are refusing to use the AI system.',
   responses:[
    {id:'A', name:'Hold workshops and make staff co-designers', cost:20, fit:10,
     desc:'Involve employees in shaping how the AI is used.',
     pros:['Staff feel heard and involved','Builds lasting skills','Reveals real problems'],
     cons:['Takes time away from work','Results are gradual','Needs strong facilitators'],
     fx:{ops:10, rel:4, trust:2},
     why:'People resist what is imposed on them, and involving them builds buy-in.'},
    {id:'B', name:'Make AI use mandatory with performance targets', cost:10, fit:3,
     desc:'Require everyone to use the system and track usage.',
     pros:['Fast and clear','Cheap','Usage numbers rise quickly'],
     cons:['Can cause resentment','Staff may game the numbers','Problems get hidden'],
     fx:{ops:3, rel:-2, trust:-3}},
    {id:'C', name:'Hire external consultants to run the rollout', cost:30, fit:6,
     desc:'Bring in change-management experts to lead adoption.',
     pros:['Experienced change experts','Takes pressure off managers','Brings best practice'],
     cons:['Expensive','Staff may see outsiders as a threat','Knowledge leaves with the consultants'],
     fx:{ops:6, rel:2, fin:-3}}
   ]}
];

/* Why the strongest first solution was strongest (shown on the final analysis) */
const WHY = {
  quickbite:'The model was outdated and missing weather and event data, so upgrading it fixes the cause.',
  stylesphere:'The AI learned from messy, click-only data, so cleaning the data fixes the cause.',
  finedge:'A too-strict threshold with no feedback loop caused the false alarms, and human review fixes both cheaply.',
  mediconnect:'The appointment assistant relies on outdated clinic information and does not learn from staff corrections, so refreshing the data and feedback process addresses the root cause.',
  autofab:'The maintenance model was trained on old machine data and receives inconsistent sensor readings, so improving sensor quality and retraining is the most direct fix.',
  greengrid:'The forecasting model is missing timely weather and renewable-generation data, so integrating reliable live data addresses the main source of forecast error.',
  cargoflow:'The route optimiser lacks current traffic, road-closure and delivery-window information, so improving its live data inputs is the most direct solution.',
  learnloop:'The learning recommender relies too heavily on test scores and incomplete activity data, so improving the learning signals and incorporating educator feedback addresses the root cause.'
};

/* Every option now has exactly 3 benefits and 3 drawbacks so none looks like an obvious winner.
   `fit` (hidden from players) is still what decides the marks. */
const COMP = {
  quickbite: {
    key:'QUICKBITE', alt:'QB', icon:'🍔', name:'QuickBite', industry:'Food delivery',
    tagline:'Our AI demand-prediction system is failing.',
    background:'QuickBite connects 1,200 restaurants with hungry customers across five cities. Its AI demand-prediction system tells each partner kitchen how much food to prepare for the next few hours.',
    crisis:'Demand forecasts are badly wrong. Kitchens either over-prepare or run out of food, orders arrive late and customers are leaving.',
    symptoms:['Food wastage is up 31% in two months','Average delivery delay has grown from 8 to 19 minutes','Refund requests are doubling every month','Kitchen managers no longer trust the forecasts'],
    start:{fin:35, cust:38, ops:32, rel:30, trust:50},
    clues:[
      {id:'q1', text:'Forecast errors spike on festival days and rainy evenings', rel:true},
      {id:'q4', text:'The app store rating is 4.1 stars', rel:false},
      {id:'q2', text:'The model was last retrained 14 months ago', rel:true},
      {id:'q5', text:'The marketing team posted 20% fewer reels last month', rel:false},
      {id:'q3', text:'The model receives no weather, event or holiday data', rel:true},
      {id:'q6', text:'Office rent was renegotiated in January', rel:false}
    ],
    roots:[
      {id:'r1', text:'There are not enough delivery riders at peak hours', score:5},
      {id:'r2', text:'An outdated model fed with limited data (no events, weather or fresh sales trends)', score:12},
      {id:'r3', text:'Customers have simply lost interest in ordering online', score:0},
      {id:'r4', text:'Restaurants are cooking too slowly', score:0}
    ],
    options:[
      {id:'A', name:'Upgrade the existing AI system', cost:50, fit:20,
       desc:'Retrain the current model and feed it weather, event and holiday data.',
       pros:['Builds on a system your teams already know','Adds the missing data the forecasts need','No big migration project to manage'],
       cons:['Uses half of your budget','Gains appear gradually over several weeks','The old model design may still cap accuracy'],
       fx:{rel:25, ops:12, cust:6, fin:4}},
      {id:'B', name:'Hire human supervisors to monitor predictions', cost:30, fit:13,
       desc:'A team of analysts reviews and corrects forecasts before kitchens act on them.',
       pros:['Cheapest option, leaving the most credits spare','Starts working within days','Experienced people catch unusual days'],
       cons:['Salaries keep costing money every month','Hard to review forecasts for 1,200 kitchens','The forecasting model itself stays as it is'],
       fx:{ops:15, rel:6, cust:8, fin:3}},
      {id:'C', name:'Replace the AI system completely', cost:70, fit:8,
       desc:'Buy and integrate a new forecasting platform from a specialist vendor.',
       pros:['Modern tools with weather and event feeds built in','Vendor support and performance guarantees','A clean start with no old errors'],
       cons:['Most expensive, leaving the fewest credits','Months of setup and migration risk','Every team must learn a new system'],
       fx:{rel:18, ops:-6, cust:-4, fin:2}}
    ],
    stories:{
      cut:'Investors freeze part of QuickBite\'s funding after a poor quarter. You must do more with less.',
      rival:'A rival food-delivery app launches a faster AI-powered service. Your customers are starting to switch.',
      revolt:'Viral posts show customers throwing away cold, late meals. #QuickBiteFail is trending.',
      breach:'A database of customer addresses and order histories was exposed overnight.',
      rebel:'Kitchen managers refuse to follow the new forecasts and keep cooking by gut feeling.'
    }
  },

  stylesphere: {
    key:'STYLESPHERE', alt:'SS', icon:'👗', name:'StyleSphere', industry:'Online fashion retail',
    tagline:'Our AI recommendations are not increasing sales.',
    background:'StyleSphere is an online fashion store with 40,000 products. Its "You May Also Like" AI engine is supposed to lift sales by showing shoppers items they will love.',
    crisis:'Despite heavy investment, recommendations are not turning into purchases, and returns keep climbing.',
    symptoms:['Recommendation click-through is fine but conversion is only 0.8%','Return rate is up 22%','Shoppers are being shown out-of-stock items','Average basket size has been flat for three quarters'],
    start:{fin:40, cust:35, ops:45, rel:30, trust:48},
    clues:[
      {id:'s1', text:'The homepage banner colour was changed in March', rel:false},
      {id:'s2', text:'Recommendations often show out-of-stock or wrong-size items', rel:true},
      {id:'s3', text:'The model learns only from clicks; purchases and returns are ignored', rel:true},
      {id:'s4', text:'The delivery partner was changed last quarter', rel:false},
      {id:'s5', text:'Product tags and categories are inconsistent across the catalogue', rel:true},
      {id:'s6', text:'Customer support hours were cut on weekends', rel:false}
    ],
    roots:[
      {id:'r1', text:'Prices are higher than competitors', score:5},
      {id:'r2', text:'Shoppers dislike personalised experiences', score:0},
      {id:'r3', text:'The AI learns from incomplete, messy data (clicks only, inconsistent catalogue)', score:12},
      {id:'r4', text:'Fashion trends changed overnight', score:0}
    ],
    options:[
      {id:'A', name:'Clean and enrich product data, then retrain the model', cost:40, fit:20,
       desc:'Standardise tags, add stock, size and purchase data, then retrain the engine.',
       pros:['Gives the AI stock, size and purchase signals','Moderate cost','Better data also improves search and filters'],
       cons:['Needs weeks of manual clean-up','Benefits arrive gradually','The engine still has to be retrained afterwards'],
       fx:{rel:22, cust:10, fin:6, ops:4}},
      {id:'B', name:'Hire human stylists to hand-pick recommendations', cost:30, fit:11,
       desc:'A styling team curates picks for shoppers.',
       pros:['Expert taste on your hero products','Quick to launch','Shoppers feel a personal touch'],
       cons:['Cannot cover 40,000 products','Recurring salary costs','The AI engine itself is left unchanged'],
       fx:{cust:9, ops:-3, rel:3, fin:-2}},
      {id:'C', name:'Replace with a third-party recommendation engine', cost:60, fit:13,
       desc:'Switch to an off-the-shelf vendor platform.',
       pros:['Proven vendor technology','Quick feature gains','Ready-made analytics dashboards'],
       cons:['High cost','Still depends on your own catalogue data','Vendor lock-in'],
       fx:{rel:16, cust:6, ops:-5, fin:2}}
    ],
    stories:{
      cut:'The board slashes the digital budget after a weak festive season.',
      rival:'A rival fashion marketplace launches a viral AI stylist app and shoppers are flocking to it.',
      revolt:'Shoppers say the recommendations feel creepy and irrelevant. Returns and complaints are skyrocketing.',
      breach:'Wishlists and purchase histories leak after a misconfigured storage bucket.',
      rebel:'Merchandising staff resist AI picks and keep overriding them by hand.'
    }
  },

  finedge: {
    key:'FINEDGE', alt:'FE', icon:'🏦', name:'FinEdge', industry:'Digital banking',
    tagline:'Our fraud AI keeps blocking genuine payments.',
    background:'FinEdge is a digital bank with two million customers. Its AI fraud-detection system scans every transaction in milliseconds and blocks anything that looks suspicious.',
    crisis:'The AI is blocking thousands of genuine payments, and customers wait hours to get their own money unblocked.',
    symptoms:['1 in 12 flagged transactions is actually genuine','Support calls have tripled','Account closures are rising','Real fraud still slips through occasionally'],
    start:{fin:42, cust:30, ops:40, rel:35, trust:38},
    clues:[
      {id:'f1', text:'The mobile app crashed twice last month', rel:false},
      {id:'f2', text:'The fraud threshold was set very low after an incident last year', rel:true},
      {id:'f3', text:'Branch staff attrition is 8%', rel:false},
      {id:'f4', text:'Wrongly flagged payments are never fed back into the model', rel:true},
      {id:'f5', text:'Most false alarms come from travel and festival-season spending', rel:true},
      {id:'f6', text:'Interest rates rose recently', rel:false}
    ],
    roots:[
      {id:'r1', text:'Customers keep forgetting their passwords', score:0},
      {id:'r2', text:'A too-strict threshold and no feedback loop from wrongly flagged payments', score:12},
      {id:'r3', text:'Banking regulations changed this month', score:0},
      {id:'r4', text:'Fraudsters have become more sophisticated', score:5}
    ],
    options:[
      {id:'A', name:'Retune thresholds and retrain the model', cost:50, fit:18,
       desc:'Adjust sensitivity and retrain on reviewed cases.',
       pros:['Directly lowers false alarms','Improves accuracy in the long run','Keeps adaptive fraud detection'],
       cons:['Expensive','Real fraud could slip through while tuning','Customers still wait until it is ready'],
       fx:{rel:22, cust:8, trust:5, ops:5, fin:3}},
      {id:'B', name:'Add human review of borderline flags, with a feedback loop', cost:30, fit:20,
       desc:'Reviewers clear doubtful cases quickly and their decisions retrain the AI.',
       pros:['Cheap and quick to start','Customers are unblocked faster','Reviewed cases teach the model'],
       cons:['Needs trained reviewers','Slower than full automation','Review queues can build up at peak times'],
       fx:{cust:12, trust:10, rel:8, ops:-2, fin:3}},
      {id:'C', name:'Replace the AI with fixed, stricter rules', cost:40, fit:5,
       desc:'Switch to a simple rules-based fraud filter.',
       pros:['Simple to explain to regulators','Cheap to run','Predictable, consistent behaviour'],
       cons:['Cannot adapt to new fraud patterns','Likely to raise more false alarms','Fraudsters can learn the rules'],
       fx:{cust:-10, trust:-8, rel:-5, ops:3, fin:1}}
    ],
    stories:{
      cut:'A regulator\'s fine forces emergency cost-cutting across the bank.',
      rival:'A fintech rival advertises "zero wrongly blocked payments" and is poaching your customers.',
      revolt:'Customers whose cards were blocked abroad go public on social media. Some are closing accounts.',
      breach:'A fraud ring exploits a gap in your data pipeline and a batch of account data is exposed.',
      rebel:'Fraud analysts distrust the AI alerts and start closing flags without reviewing them.'
    }
  },

  mediconnect: {
    key:'MEDICONNECT', alt:'MC', icon:'🏥', name:'MediConnect', industry:'Healthcare technology',
    tagline:'Our AI patient-support system is directing people to the wrong appointments.',
    background:'MediConnect operates a network of clinics. Its AI assistant helps patients find suitable appointments, answer basic service questions and identify the right department.',
    crisis:'Patients are being directed to unsuitable appointments, waiting times are increasing and clinic staff spend too much time correcting the assistant.',
    symptoms:['Appointment cancellations have increased by 25%','Patients are repeatedly transferred between departments','Staff spend more time correcting AI-generated suggestions','Patient satisfaction has fallen'],
    start:{fin:42,cust:34,ops:38,rel:32,trust:36},
    clues:[
      {id:'m1',text:'The assistant uses an outdated list of clinic services and appointment types',rel:true},
      {id:'m2',text:'Staff corrections are not fed back into the system',rel:true},
      {id:'m3',text:'Several departments have incomplete service information',rel:true},
      {id:'m4',text:'The clinic recently changed its waiting-room furniture',rel:false},
      {id:'m5',text:'The cafeteria introduced a new menu',rel:false},
      {id:'m6',text:'The company updated its social-media logo',rel:false}
    ],
    roots:[
      {id:'r1',text:'Patients are booking too late in the day',score:0},
      {id:'r2',text:'The assistant uses outdated clinic information and lacks a staff-feedback loop',score:12},
      {id:'r3',text:'The clinics need a larger advertising campaign',score:0},
      {id:'r4',text:'The appointment system has too many colour choices',score:5}
    ],
    options:[
      {id:'A',name:'Refresh clinic data and retrain the assistant',cost:45,fit:20,
       desc:'Update appointment types, department information and staff corrections, then retrain and test the assistant.',
       pros:['Addresses the information patients actually need','Creates a feedback loop with clinic staff','Can improve several clinics consistently'],
       cons:['Requires careful data validation','Benefits take time to appear','Staff must maintain the information'],
       fx:{rel:20,ops:12,cust:9,trust:8,fin:2}},
      {id:'B',name:'Add human appointment coordinators',cost:30,fit:13,
       desc:'Have trained staff review uncertain recommendations and help patients book correctly.',
       pros:['Adds a human check quickly','Can help complex cases','Builds confidence while the system is improved'],
       cons:['Creates recurring staffing costs','Does not repair the underlying information','May increase queues at busy times'],
       fx:{cust:10,trust:8,ops:5,fin:-2}},
      {id:'C',name:'Replace the assistant with a new vendor platform',cost:65,fit:9,
       desc:'Purchase a new patient-support platform with appointment-management features.',
       pros:['Provides a fresh platform','May include useful clinic integrations','Vendor support is available'],
       cons:['High implementation cost','Clinic data still needs cleaning','Staff must learn a new system'],
       fx:{rel:14,cust:3,ops:-4,fin:-3}}
    ],
    stories:{
      cut:'The hospital board freezes part of the digital transformation budget.',
      rival:'A nearby clinic network launches a simpler and more reliable online booking service.',
      revolt:'Patients publicly complain that the assistant keeps sending them to the wrong department.',
      breach:'A security review finds that some patient appointment information was exposed to unauthorised users.',
      rebel:'Reception teams stop trusting the assistant and begin ignoring its suggestions.'
    }
  },

  autofab: {
    key:'AUTOFAB', alt:'AF', icon:'🏭', name:'AutoFab', industry:'Manufacturing',
    tagline:'Our predictive-maintenance AI is failing to prevent machine downtime.',
    background:'AutoFab runs a manufacturing facility with connected production equipment. Its AI analyses machine sensor readings and maintenance history to estimate when equipment needs attention.',
    crisis:'Machines are still failing unexpectedly. Production schedules are disrupted, maintenance costs are rising and managers are questioning the value of the AI system.',
    symptoms:['Unexpected machine downtime has increased','Production targets are frequently missed','Maintenance teams receive too many incorrect alerts','Spare-parts spending is rising'],
    start:{fin:38,cust:45,ops:30,rel:28,trust:42},
    clues:[
      {id:'a1',text:'Several machine sensors produce inconsistent readings',rel:true},
      {id:'a2',text:'The model was trained mostly on data from older machines',rel:true},
      {id:'a3',text:'Maintenance records are incomplete or recorded in different formats',rel:true},
      {id:'a4',text:'The factory changed its staff uniform supplier',rel:false},
      {id:'a5',text:'The office reception area was renovated',rel:false},
      {id:'a6',text:'The company published a new recruitment brochure',rel:false}
    ],
    roots:[
      {id:'r1',text:'The factory needs to hire more sales representatives',score:0},
      {id:'r2',text:'Machine sensors and maintenance records are inconsistent, while the model uses outdated machine data',score:12},
      {id:'r3',text:'The production line is running too many shifts',score:5},
      {id:'r4',text:'Customers are ordering too many customised products',score:0}
    ],
    options:[
      {id:'A',name:'Improve sensor quality and retrain the model',cost:50,fit:20,
       desc:'Validate sensor readings, standardise maintenance records and retrain the model on current equipment data.',
       pros:['Targets the underlying data-quality issue','Makes alerts more relevant to current machines','Builds a stronger long-term maintenance process'],
       cons:['Sensor upgrades require installation time','Data clean-up takes staff effort','Accuracy gains need monitoring'],
       fx:{rel:22,ops:15,fin:5,trust:4}},
      {id:'B',name:'Increase scheduled manual inspections',cost:30,fit:13,
       desc:'Use experienced technicians to inspect high-priority machines more frequently.',
       pros:['Can reduce immediate surprises','Uses existing maintenance knowledge','Does not require a large AI project'],
       cons:['Adds workload for technicians','May inspect healthy machines unnecessarily','Does not improve the model'],
       fx:{ops:10,trust:4,fin:-1,rel:2}},
      {id:'C',name:'Replace the predictive-maintenance platform',cost:70,fit:8,
       desc:'Buy a new platform with updated analytics and equipment-monitoring features.',
       pros:['Modern platform and vendor support','May offer better monitoring tools','Creates an opportunity to redesign workflows'],
       cons:['Consumes a large part of the budget','Old or poor sensor data can still cause errors','Migration may disrupt operations'],
       fx:{rel:15,ops:2,fin:-4,trust:2}}
    ],
    stories:{
      cut:'A delayed customer contract forces AutoFab to reduce its maintenance budget.',
      rival:'A competing manufacturer announces shorter production lead times.',
      revolt:'Major customers complain about repeated delivery delays caused by production stoppages.',
      breach:'A faulty data export corrupts a batch of equipment sensor records.',
      rebel:'Technicians say the AI alerts are unreliable and stop checking them.'
    }
  },

  greengrid: {
    key:'GREENGRID', alt:'GG', icon:'⚡', name:'GreenGrid', industry:'Energy and utilities',
    tagline:'Our AI electricity-demand forecasts are creating supply imbalances.',
    background:'GreenGrid coordinates electricity distribution across a region with a growing mix of solar and wind generation. Its AI forecasts demand and renewable output to help operators plan supply.',
    crisis:'Forecasts are frequently inaccurate. At some times GreenGrid has more renewable energy than expected; at other times it struggles to plan for peak demand.',
    symptoms:['Peak-hour demand forecasts are often inaccurate','Renewable energy is sometimes underused','Operators make frequent last-minute adjustments','Balancing and operating costs are increasing'],
    start:{fin:36,cust:40,ops:34,rel:29,trust:44},
    clues:[
      {id:'g1',text:'Weather information is missing from some forecast runs',rel:true},
      {id:'g2',text:'The model does not account well for seasonal demand changes',rel:true},
      {id:'g3',text:'Renewable-generation readings arrive late from several sites',rel:true},
      {id:'g4',text:'The company changed its office furniture',rel:false},
      {id:'g5',text:'The public website received a new colour scheme',rel:false},
      {id:'g6',text:'The human-resources team changed its meeting schedule',rel:false}
    ],
    roots:[
      {id:'r1',text:'Customers are using too many mobile devices',score:0},
      {id:'r2',text:'The forecasting model receives incomplete and delayed weather and generation data',score:12},
      {id:'r3',text:'The company needs to advertise renewable energy more often',score:0},
      {id:'r4',text:'The region has too many customer-support offices',score:5}
    ],
    options:[
      {id:'A',name:'Integrate live weather and generation data',cost:50,fit:20,
       desc:'Connect reliable weather and renewable-output feeds, validate incoming data and retrain the forecasting model.',
       pros:['Addresses missing and delayed inputs','Improves planning across changing conditions','Can support better use of renewable supply'],
       cons:['Reliable data feeds may cost more','Integration needs careful testing','Forecasts still contain uncertainty'],
       fx:{rel:22,ops:14,fin:5,trust:5}},
      {id:'B',name:'Add human grid analysts to adjust forecasts',cost:30,fit:13,
       desc:'Have experienced operators review forecasts and make manual adjustments during unusual conditions.',
       pros:['Adds human judgement to unusual situations','Can be introduced quickly','Supports operators while data is improved'],
       cons:['Requires ongoing staffing','Manual review may not scale','Does not fix missing data'],
       fx:{ops:9,rel:4,trust:4,fin:-1}},
      {id:'C',name:'Purchase a new energy forecasting platform',cost:70,fit:9,
       desc:'Replace the current forecasting software with a vendor platform designed for energy operators.',
       pros:['New forecasting tools','Vendor integration support','Opportunity to modernise the workflow'],
       cons:['High upfront cost','New platform still needs accurate inputs','Migration creates operational complexity'],
       fx:{rel:14,ops:2,fin:-4,trust:2}}
    ],
    stories:{
      cut:'A funding review reduces the money available for the forecasting programme.',
      rival:'A competing energy provider announces a more accurate demand-planning service.',
      revolt:'Business customers complain about unreliable service during high-demand periods.',
      breach:'A key weather and generation data feed becomes unavailable after a system incident.',
      rebel:'Grid operators refuse to rely on forecasts they believe are inconsistent.'
    }
  },

  cargoflow: {
    key:'CARGOFLOW', alt:'CF', icon:'🚚', name:'CargoFlow', industry:'Logistics and transportation',
    tagline:'Our AI route optimiser is making deliveries less efficient.',
    background:'CargoFlow manages a fleet of delivery vehicles across several cities. Its AI plans routes to reduce travel time, fuel use and missed delivery windows.',
    crisis:'Drivers are receiving inefficient routes, deliveries are late and fuel costs are increasing. Some drivers have started ignoring the recommendations.',
    symptoms:['Average delivery time has increased','Fuel consumption is rising','Drivers frequently override suggested routes','Customer complaints about late deliveries are increasing'],
    start:{fin:37,cust:36,ops:31,rel:34,trust:40},
    clues:[
      {id:'c1',text:'The optimiser does not receive live traffic information',rel:true},
      {id:'c2',text:'Road-closure data is not updated regularly',rel:true},
      {id:'c3',text:'Delivery time windows are missing from some route records',rel:true},
      {id:'c4',text:'The warehouse recently repainted its loading bays',rel:false},
      {id:'c5',text:'The company changed its social-media schedule',rel:false},
      {id:'c6',text:'The office cafeteria introduced a new payment app',rel:false}
    ],
    roots:[
      {id:'r1',text:'Drivers need a new uniform and vehicle branding',score:0},
      {id:'r2',text:'The route optimiser relies on outdated traffic and road data and misses delivery constraints',score:12},
      {id:'r3',text:'The company has too many warehouse posters',score:0},
      {id:'r4',text:'Fuel prices alone explain the longer delivery times',score:5}
    ],
    options:[
      {id:'A',name:'Integrate live traffic and delivery data',cost:45,fit:20,
       desc:'Connect live traffic, road-closure and delivery-window information to the existing route optimiser.',
       pros:['Targets the missing route information','Improves route relevance in changing conditions','Builds on the existing fleet system'],
       cons:['Live data services may add recurring costs','Integration needs testing across cities','Drivers need clear guidance on route changes'],
       fx:{rel:20,ops:16,cust:8,fin:5}},
      {id:'B',name:'Create a human route-planning review team',cost:30,fit:13,
       desc:'Let experienced dispatchers review unusual routes and correct the most problematic recommendations.',
       pros:['Uses local road knowledge','Can address urgent delivery issues','Provides feedback about bad routes'],
       cons:['Manual review takes time','May not scale across the whole fleet','The underlying data gaps remain'],
       fx:{ops:10,cust:6,trust:3,fin:-1}},
      {id:'C',name:'Replace the route optimiser with a new platform',cost:65,fit:9,
       desc:'Purchase a new route-planning platform with fleet-management integrations.',
       pros:['Modern route-planning features','Vendor support','Potentially easier fleet-wide reporting'],
       cons:['High implementation cost','New software still needs accurate data','Drivers and dispatchers need training'],
       fx:{rel:14,ops:3,cust:2,fin:-3}}
    ],
    stories:{
      cut:'A major client reduces its contract, forcing CargoFlow to cut operating costs.',
      rival:'A competitor offers guaranteed next-day delivery in the same cities.',
      revolt:'Customers post complaints after several deliveries miss their promised windows.',
      breach:'The live location-data service becomes unreliable following a provider outage.',
      rebel:'Drivers stop following the AI routes because they believe local road conditions are being ignored.'
    }
  },

  learnloop: {
    key:'LEARNLOOP', alt:'LL', icon:'🎓', name:'LearnLoop', industry:'Education technology',
    tagline:'Our AI learning assistant is misunderstanding students’ learning needs.',
    background:'LearnLoop is an online learning platform. Its AI analyses student progress and recommends lessons, practice activities and learning paths.',
    crisis:'Some students are given content that is too advanced, while others repeatedly receive material they have already mastered. Teachers are spending time correcting the recommendations.',
    symptoms:['Course completion rates are falling','Students spend longer searching for suitable lessons','Teachers frequently override AI recommendations','Student and parent satisfaction is declining'],
    start:{fin:43,cust:35,ops:40,rel:31,trust:39},
    clues:[
      {id:'l1',text:'The model relies heavily on test scores and ignores learning progress over time',rel:true},
      {id:'l2',text:'Some student activity records are missing',rel:true},
      {id:'l3',text:'Teacher corrections are not included in model updates',rel:true},
      {id:'l4',text:'The platform recently changed its colour theme',rel:false},
      {id:'l5',text:'The company hired a new graphic designer',rel:false},
      {id:'l6',text:'The office moved to another floor',rel:false}
    ],
    roots:[
      {id:'r1',text:'Students need more promotional notifications',score:0},
      {id:'r2',text:'The recommendation model uses incomplete learning data and does not incorporate teacher feedback',score:12},
      {id:'r3',text:'The platform needs a more colourful interface',score:0},
      {id:'r4',text:'Students are not interested in online learning',score:5}
    ],
    options:[
      {id:'A',name:'Improve learning data and retrain recommendations',cost:45,fit:20,
       desc:'Use learning progress, practice history and educator feedback to improve the recommendation model.',
       pros:['Uses a broader picture of student progress','Adds educator feedback to the process','Can make recommendations more relevant'],
       cons:['Requires careful handling of student data','Teachers need time to provide feedback','Improvements need evaluation over time'],
       fx:{rel:20,cust:10,ops:8,trust:7,fin:3}},
      {id:'B',name:'Have teachers review learning recommendations',cost:30,fit:13,
       desc:'Give teachers tools to review and adjust recommendations for students who need extra support.',
       pros:['Keeps educators involved','Can correct unsuitable recommendations quickly','Builds trust in the platform'],
       cons:['Adds work for teachers','May not scale to every student','Does not improve the model by itself'],
       fx:{cust:8,trust:8,ops:4,rel:2,fin:-1}},
      {id:'C',name:'Purchase a new adaptive-learning platform',cost:65,fit:9,
       desc:'Replace the recommendation engine with a third-party adaptive-learning product.',
       pros:['New learning analytics features','Vendor support and documentation','Opportunity to redesign the learning experience'],
       cons:['High upfront cost','Student data still needs quality controls','Teachers and students need onboarding'],
       fx:{rel:14,cust:4,ops:-2,fin:-3,trust:2}}
    ],
    stories:{
      cut:'A school-network contract is delayed, reducing LearnLoop’s development budget.',
      rival:'A competing learning platform launches a popular personalised study assistant.',
      revolt:'Parents complain that the platform keeps recommending unsuitable lessons.',
      breach:'A review finds that student learning records were accessible to an unintended audience.',
      rebel:'Teachers refuse to use the recommendations until they can review and correct them.'
    }
  }
};

/* Boardroom reasons: teams TAP their best reasons. Each reason is checked against what they
   actually decided (t = test). A reason only earns marks if it is true for their own choices. */
/* The two AI risks that genuinely matter for each company (checked against the team's 'risk' reasons) */
const RISKS = {
  quickbite:  ['k3','k4'],   // forecasts used blindly + outdated data
  stylesphere:['k2','k4'],   // personal shopping data + messy data
  finedge:    ['k1','k3'],   // unfair blocking + no human checks
  mediconnect:['k2','k3'],   // patient information + human oversight
  autofab:    ['k3','k4'],   // human checks + sensor/data quality
  greengrid:  ['k3','k4'],   // operator oversight + data quality
  cargoflow:  ['k3','k4'],   // human route checks + live data quality
  learnloop:  ['k1','k2']    // unfair recommendations + student data privacy
};
const REASONS = [
  {id:'why', label:'Why did you choose your first solution?', pick:2, opts:[
    {id:'w1', text:'It tackles the root cause I found',         t:X=>X.optBest},
    {id:'w4', text:'It was the cheapest option',                t:X=>false},
    {id:'w2', text:'Its benefits outweigh its drawbacks here',  t:X=>X.optRatio>=.6},
    {id:'w5', text:'It sounded the most high-tech',             t:X=>false},
    {id:'w3', text:'Good value for the credits it costs',       t:X=>X.ceA>=.7}]},
  {id:'adapt', label:'How did you handle the sabotage?', pick:2, opts:[
    {id:'a4', text:'I stuck to my original plan',               t:X=>false},
    {id:'a1', text:'My response fixed what the crisis damaged', t:X=>X.respBest},
    {id:'a5', text:'I picked the quickest-looking response',    t:X=>false},
    {id:'a2', text:'I put credits where the crisis hurt most',  t:X=>X.sim>=.7},
    {id:'a3', text:'I put nearly all my credits to work',       t:X=>X.spent>0&&X.unspent<=5}]},
  {id:'risk', label:'Which TWO AI risks matter most for your company?', pick:2, opts:[
    {id:'k1', text:'Unfair or biased AI decisions',             t:X=>RISKS[X.cid].includes('k1')},
    {id:'k5', text:'Competitors copying our features',          t:X=>RISKS[X.cid].includes('k5')},
    {id:'k2', text:'Customer privacy and data security',        t:X=>RISKS[X.cid].includes('k2')},
    {id:'k3', text:'Relying on AI with no human checks',        t:X=>RISKS[X.cid].includes('k3')},
    {id:'k4', text:'Poor or outdated data feeding the AI',      t:X=>RISKS[X.cid].includes('k4')}]}
];
function shuf(a,seed){
  let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;
  const r=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
  const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
  return b;
}
const AVATARS=['🚀','🦄','🐙','🔥','🧠','🦊','🤖','👑'];
const TIPS={
  1:'Pick the clues that explain <b>why</b> the AI is failing.',
  2:'Match the fix to your <b>diagnosis</b>, not the price tag.',
  3:'Fix the <b>cause</b> of the crisis, not just the symptom.',
  4:'Spread your credits, then pick reasons that match your choices.',
  5:'Present from the <b>Pitch board</b>, then check your <b>Final analysis</b>.'
};

/* ---------- team roles: 4 players, 4 roles, each leads one step ---------- */
const ROLES=[
  {id:'bi',   icon:'🔎', name:'Business & Customer Analyst', short:'BI Analyst',      color:'#3dd5ff', step:1, crit:'understand', when:'Leads Step 1 · Crisis analysis',   tagline:'Finds the story hidden in the data.'},
  {id:'strat',icon:'🧭', name:'AI Solutions & Data Analyst',       short:'AI Strategist',   color:'#ffd23f', step:2, crit:'solution',   when:'Leads Step 2 · Decision centre',   tagline:'Picks the AI fix that fits the problem.'},
  {id:'risk', icon:'🛡️', name:'Risk & Implementation Strategist',  short:'Risk Manager',    color:'#ff3d81', step:3, crit:'risk',       when:'Leads Step 3 · Sabotage response', tagline:'Spots dangers and leads when crisis strikes.'},
  {id:'fin',  icon:'💰', name:'Finance & Business Value Analyst',      short:'Finance Analyst', color:'#1ee3a3', step:4, crit:'finance',    when:'Leads Step 4 · Investment centre', tagline:'Makes every credit count.'}
];
const OWNER={why:'strat', adapt:'fin', risk:'risk'};   // who presents each "reasons" question
const LEAD_ASK={
  1:'Walk the team through the data room and call the root cause.',
  2:'Present the option you recommend, and explain why.',
  3:'Lead the response: pick the fix that tackles the cause of the crisis.',
  4:'Set the budget split and keep every credit working.'};
const CHECKS={   // what the OTHER three roles ask at each step
  1:{strat:'Which clues point to something AI can actually fix?', fin:'Which problem is costing the company the most?', risk:'What happens if we blame the wrong cause?'},
  2:{bi:'Does this fix match the clues we found?', fin:'Is it worth the credits, and what is left after?', risk:'What is the biggest drawback, and can we live with it?'},
  3:{bi:'Which health bars did this crisis hit hardest?', strat:'Does the response also protect our AI fix?', fin:'Can we afford it and still invest later?'},
  4:{bi:'Which health bar is still the weakest?', strat:'Is enough going into AI Technology?', risk:'Are security and training covered?'}};
const roleOf=id=>ROLES.find(r=>r.id===id);

/* ---------- role characters (original SVG art, works offline) ----------
   Want real photos instead? Put images in an "img" folder and fill in the paths below.
   If a file is missing the drawn character is shown automatically. */
const ROLE_IMG={bi:'', strat:'', risk:'', fin:''};   // e.g. bi:'img/bi.png'
const SKILLS={
  bi:   [['Data digging',5],['Curiosity',4],['Storytelling',3]],
  strat:[['AI know-how',5],['Creativity',4],['Planning',4]],
  risk: [['Foresight',5],['Ethics',5],['Calm under fire',4]],
  fin:  [['Number sense',5],['Budgeting',5],['Negotiation',3]]};
const AVK='#1d1646';
const avBody=c=>`<path d="M10 100 C12 74 30 68 50 68 C70 68 88 74 90 100Z" fill="${c}" stroke="${AVK}" stroke-width="3"/><path d="M42 69 L50 80 L58 69" fill="#fff" stroke="${AVK}" stroke-width="2.5" stroke-linejoin="round"/>`;
const avFace=k=>`<rect x="43" y="58" width="14" height="14" rx="4" fill="${k}" stroke="${AVK}" stroke-width="3"/>
<circle cx="31" cy="46" r="4.5" fill="${k}" stroke="${AVK}" stroke-width="2.5"/><circle cx="69" cy="46" r="4.5" fill="${k}" stroke="${AVK}" stroke-width="2.5"/>
<ellipse cx="50" cy="44" rx="19" ry="21" fill="${k}" stroke="${AVK}" stroke-width="3"/>
<circle cx="43" cy="46" r="2.4" fill="${AVK}"/><circle cx="57" cy="46" r="2.4" fill="${AVK}"/>
<circle cx="37.5" cy="52" r="3" fill="#ff8aa8" opacity=".55"/><circle cx="62.5" cy="52" r="3" fill="#ff8aa8" opacity=".55"/>
<path d="M43 53 Q50 60 57 53" fill="none" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/>`;
const avCap=c=>`<path d="M31 42 C28 22 42 15 52 17 C66 17 73 28 69 42 C64 33 57 29 50 30 C42 30 35 34 31 42Z" fill="${c}" stroke="${AVK}" stroke-width="3" stroke-linejoin="round"/>`;
const AVD={
  bi:{skin:'#f2c29b',shirt:'#3dd5ff',
    back:`<g fill="#fff" stroke="${AVK}" stroke-width="2.5"><rect x="9" y="34" width="8" height="12" rx="1"/><rect x="20" y="22" width="8" height="24" rx="1"/></g><path d="M8 52 H30" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/>`,
    hairFront:avCap('#3b2a20'),
    front:`<g fill="#fff" fill-opacity=".45" stroke="${AVK}" stroke-width="2.5"><circle cx="43" cy="46" r="7"/><circle cx="57" cy="46" r="7"/></g><path d="M48 45 Q50 43 52 45" fill="none" stroke="${AVK}" stroke-width="2.5"/>
      <circle cx="76" cy="73" r="9" fill="#fff" fill-opacity=".65" stroke="${AVK}" stroke-width="3"/><path d="M82.5 79.5 L90 87" stroke="${AVK}" stroke-width="5" stroke-linecap="round"/><path d="M72 70 Q74 67 78 68" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`},
  strat:{skin:'#c98e63',shirt:'#ffd23f',
    back:`<path d="M9 20 H19 V31 H28" fill="none" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="9" cy="20" r="3" fill="#fff" stroke="${AVK}" stroke-width="2"/><circle cx="28" cy="31" r="3" fill="#fff" stroke="${AVK}" stroke-width="2"/>
      <g class="bulb"><circle cx="83" cy="22" r="10" fill="#fff3a0" stroke="${AVK}" stroke-width="3"/><rect x="78" y="31" width="10" height="6" rx="2" fill="#d7d7ec" stroke="${AVK}" stroke-width="2.5"/><path d="M78 25 l2.5 -6 l2.5 6 l2.5 -6 l2.5 6" fill="none" stroke="${AVK}" stroke-width="2" stroke-linejoin="round"/></g>
      <path d="M83 6 v-2 M96 22 h2 M70 22 h-2 M93 12 l2 -2" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/>`,
    hairBack:`<g fill="#2b1b17" stroke="${AVK}" stroke-width="2.5"><circle cx="34" cy="32" r="9"/><circle cx="44" cy="24" r="9"/><circle cx="56" cy="24" r="9"/><circle cx="66" cy="32" r="9"/></g>`,
    front:`<path d="M30 44 C28 26 72 26 70 44" fill="none" stroke="${AVK}" stroke-width="3"/><rect x="25" y="42" width="8" height="12" rx="3.5" fill="#fff" stroke="${AVK}" stroke-width="2.5"/><rect x="67" y="42" width="8" height="12" rx="3.5" fill="#fff" stroke="${AVK}" stroke-width="2.5"/><path d="M29 54 Q32 63 42 61" fill="none" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/>`},
  risk:{skin:'#8d5a3b',shirt:'#ff3d81',
    back:`<path d="M19 12 L32 36 H6Z" fill="#ffd23f" stroke="${AVK}" stroke-width="3" stroke-linejoin="round"/><path d="M19 21 v8" stroke="${AVK}" stroke-width="3" stroke-linecap="round"/><circle cx="19" cy="32.5" r="1.7" fill="${AVK}"/>`,
    hairFront:`<path d="M30 36 C30 13 70 13 70 36Z" fill="#ffd23f" stroke="${AVK}" stroke-width="3" stroke-linejoin="round"/><rect x="46.5" y="17" width="7" height="18" fill="#fff" stroke="${AVK}" stroke-width="2.5"/><rect x="25" y="34" width="50" height="7" rx="3.5" fill="#ffc400" stroke="${AVK}" stroke-width="3"/>`,
    front:`<path d="M12 64 H36 V80 C36 90 24 96 24 96 C24 96 12 90 12 80Z" fill="#fff" stroke="${AVK}" stroke-width="3" stroke-linejoin="round"/><path d="M18 78 l5 5 l9 -10" fill="none" stroke="#ff3d81" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`},
  fin:{skin:'#f6d1b5',shirt:'#1ee3a3',
    back:`<path d="M8 38 L16 30 L22 34 L30 20" fill="none" stroke="${AVK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 20 H30 V27" fill="none" stroke="${AVK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    hairBack:`<path d="M66 32 C86 30 88 54 74 64 C79 52 73 44 66 40Z" fill="#a5471f" stroke="${AVK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    hairFront:avCap('#a5471f'),
    front:`<circle cx="78" cy="74" r="11" fill="#ffd23f" stroke="${AVK}" stroke-width="3"/><circle cx="78" cy="74" r="7" fill="none" stroke="#d99a00" stroke-width="2"/><text x="78" y="79" text-anchor="middle" font-size="13" font-weight="900" fill="${AVK}" font-family="'Lilita One',Arial,sans-serif">$</text><path d="M91 56 v8 M87 60 h8" stroke="${AVK}" stroke-width="2.5" stroke-linecap="round"/>`}
};
let _av=0;
function roleAvatar(id,size){
  if(S&&S.avs) return face(S.avs[id],size);
  const r=roleOf(id), a=AVD[id], k='avc'+(++_av);
  const svg=`<svg class="av" viewBox="0 0 100 100" role="img" aria-label="${esc(r.name)}"><defs><clipPath id="${k}"><rect x="2" y="2" width="96" height="96" rx="24"/></clipPath></defs>
    <rect x="2" y="2" width="96" height="96" rx="24" fill="${r.color}"/>
    <g clip-path="url(#${k})"><circle cx="50" cy="38" r="36" fill="#fff" opacity=".3"/>${a.back||''}${avBody(a.shirt)}${a.hairBack||''}${avFace(a.skin)}${a.hairFront||''}${a.front||''}</g>
    <rect x="2" y="2" width="96" height="96" rx="24" fill="none" stroke="${AVK}" stroke-width="3.5"/></svg>`;
  const img=ROLE_IMG[id]?`<img class="av photo" src="${esc(ROLE_IMG[id])}" alt="" onerror="this.remove()">`:'';
  return `<span class="avw" style="--s:${size}px">${svg}${img}</span>`;
}
const pname=id=>(S&&S.roles&&S.roles[id])||roleOf(id).short;
const who=id=>S&&S.roles?`<em class="who" style="--rc:${roleOf(id).color}">${roleOf(id).icon} ${esc(pname(id))}</em>`:'';
function rosterText(P){return P&&P.roles?ROLES.map(r=>P.roles[r.id]).filter((v,i,a)=>a.indexOf(v)===i).join(', '):''}

/* =====================================================================
   ENGINE  (pure logic: simulation + automatic scoring)
   ===================================================================== */
const clamp = (x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const r1 = x=>Math.round(x*10)/10;
const sumObj = o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0);
const effCredits = c=>Math.min(c,20)+0.5*Math.max(0,c-20);

function applyFx(ind,fx){const o={...ind};for(const k in fx) o[k]=clamp(o[k]+fx[k]);return o}
function optOf(P){return COMP[P.companyId].options.find(o=>o.id===P.opt)}
function sabOf(P){return SAB.find(s=>s.id===P.sab)}
function respOf(P){const s=sabOf(P);return s?s.responses.find(x=>x.id===P.resp):undefined}
const hintCost=P=>P&&P.hint?HINT_COST:0;
function availBudget(P){const o=optOf(P), s=sabOf(P), r=respOf(P);return TOTAL_BUDGET-hintCost(P)-(o?o.cost:0)+(s?s.budget:0)-(r?r.cost:0)}
function simulate(P){
  const co=COMP[P.companyId];
  const snaps={start:{...co.start}};
  let cur={...co.start};
  const o=optOf(P);
  if(o){cur=applyFx(cur,o.fx);snaps.afterOpt={...cur};}
  const s=sabOf(P);
  if(s){cur=applyFx(cur,s.fx);snaps.afterSab={...cur};}
  const rp=respOf(P);
  if(rp){cur=applyFx(cur,rp.fx);snaps.afterResp={...cur};}
  if(P.alloc){
    const fx={};
    CATS.forEach(c=>{const e=0.8*effCredits(P.alloc[c.id]||0);for(const k in c.fx) fx[k]=(fx[k]||0)+e*c.fx[k]});
    cur=applyFx(cur,fx);snaps.final={...cur};
  }
  return snaps;
}
const avgInd=ind=>IND.reduce((a,i)=>a+ind[i.id],0)/IND.length;

function evaluate(P){
  const co=COMP[P.companyId];
  const opt=optOf(P), sab=sabOf(P), rsp=respOf(P);
  const snaps=simulate(P);
  const final=snaps.final||snaps.afterResp||snaps.afterSab||snaps.start;

  const root=co.roots.find(r=>r.id===(P.diag&&P.diag.root));
  const relClues=((P.diag&&P.diag.clues)||[]).filter(id=>{const c=co.clues.find(c=>c.id===id);return c&&c.rel}).length;
  const understand=(root?root.score:0)+8*Math.min(relClues,3)/3;

  const solution=opt?opt.fit:0;

  const alloc=P.alloc||{};
  const spent=CATS.reduce((a,c)=>a+(alloc[c.id]||0),0);
  const unspent=Math.max(0,availBudget(P)-spent);
  const use=spent===0?0:(unspent<=5?7:Math.max(0,7-0.5*(unspent-5)));
  const bestRatio=Math.max(...co.options.map(o=>o.fit/o.cost));
  const bestRatio2=sab?Math.max(...sab.responses.map(x=>x.fit/x.cost)):1;
  const ceA=opt?Math.min(1,(opt.fit/opt.cost)/bestRatio):0;
  const ceB=rsp?Math.min(1,(rsp.fit/rsp.cost)/bestRatio2):0;
  const ce=6*(0.6*ceA+0.4*ceB);
  const maxShare=spent?Math.max(...CATS.map(c=>(alloc[c.id]||0)/spent)):1;
  const div=spent?7*(1-Math.max(0,maxShare-0.5)/0.5):0;
  const finance=use+ce+div;

  let sim=0;
  if(spent&&sab) sim=1-0.5*CATS.reduce((a,c)=>a+Math.abs((alloc[c.id]||0)/spent-sab.ideal[c.id]),0);
  const rec=sab?sab.targets.reduce((a,t)=>a+final[t],0)/sab.targets.length/100:0;
  const risk=(rsp?rsp.fit:0)+6*sim+4*rec;   // response 10 + allocation fit 6 + recovery 4

  // Strategy & reasoning (20): 6 tapped reasons checked against real decisions (6 x 2.5 = 15) + company health (5)
  const rs=P.reasons||{};
  const bOptX=Math.max(...co.options.map(x=>x.fit));
  const X={cid:P.companyId, optBest:!!opt&&opt.fit>=bOptX, optRatio:opt?opt.fit/bOptX:0, ceA,
           respBest:!!(sab&&rsp)&&rsp.fit>=Math.max(...sab.responses.map(x=>x.fit)), sim, spent, unspent};
  const noteTotal=REASONS.reduce((a,q)=>a+(rs[q.id]||[]).slice(0,q.pick).reduce((b,id)=>{const op=q.opts.find(o=>o.id===id);return b+(op&&op.t(X)?2.5:0)},0),0);
  const overall=avgInd(final);
  const auto=noteTotal+5*overall/100;
  const strategy=auto;

  const parts={understand:r1(understand),solution:r1(solution),finance:r1(finance),risk:r1(risk),strategy:r1(strategy)};
  const total=r1(sumObj(parts));
  const time=(P.finishedAt&&P.startedAt)?P.finishedAt-P.startedAt:Infinity;
  return {parts,total,overall:r1(overall),auto:r1(auto),spent,unspent,time,final,snaps,d:{relClues,use,div,maxShare,sim,rec,noteTotal,ceA,ceB,X}};
}
const CRITERIA=[
  {id:'understand',label:'Understanding the problem'},
  {id:'solution',  label:'Choosing the AI solution'},
  {id:'finance',   label:'Financial decisions'},
  {id:'risk',      label:'Handling risks & sabotage'},
  {id:'strategy',  label:'Strategy & reasoning'}
];

const CODE_KEYS=['team','companyId','diag','opt','sab','resp','alloc','reasons','roles','startedAt','finishedAt','hint'];
function encodeResult(S){
  const p={};CODE_KEYS.forEach(k=>p[k]=S[k]);
  return btoa(unescape(encodeURIComponent(JSON.stringify(p))));
}
function decodeResult(str){
  const p=JSON.parse(decodeURIComponent(escape(atob(String(str).trim().replace(/\s+/g,'')))));
  if(!COMP[p.companyId]) throw new Error('Unknown company');
  if(!optOf(p)||!sabOf(p)||!respOf(p)) throw new Error('Incomplete result');
  if(!p.alloc||CATS.some(c=>typeof p.alloc[c.id]!=='number')) throw new Error('Bad allocation');
  const out={};CODE_KEYS.forEach(k=>out[k]=p[k]);
  return out;
}
function rankResults(list){
  return list.map(r=>({r,ev:evaluate(r.p)}))
    .sort((a,b)=>b.ev.total-a.ev.total||b.ev.overall-a.ev.overall||a.ev.time-b.ev.time);
}

/* ===== UI ===== */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=$('#app');
const STEP_NAMES=['🏢 Company','🔎 Analysis','🧭 Decision','🚨 Sabotage','💼 Investment','📊 Results'];
const KEY_STATE='abs_state_v1', KEY_RES='abs_results_v1';

let S=null;
let adminOK=sessionStorage.getItem('abs_admin')==='1';
let showWinner=false;

function load(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return def}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function save(){store(KEY_STATE,S)}
function loadResults(){return load(KEY_RES,[])}
function saveResults(l){store(KEY_RES,l)}
function addResult(p,replace=true){
  const list=loadResults();
  const key=p.team.trim().toLowerCase()+'|'+p.companyId;
  const i=list.findIndex(x=>x.key===key);
  const item={key,p};
  if(i>=0&&replace) list[i]=item; else if(i<0) list.push(item);
  saveResults(list);
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function copyText(txt){
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>toast('Copied!'),()=>fallbackCopy(txt))}
  else fallbackCopy(txt);
}
function fallbackCopy(txt){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast('Copied!')}catch(e){toast('Select and copy manually')}t.remove()}
function confetti(){sfx('win');
  const cols=['#ffc83d','#ff5a5f','#25b99a','#4cc9f0','#7b4bff'];
  const box=document.createElement('div');box.className='confetti';
  for(let i=0;i<60;i++){const e=document.createElement('i');
    e.style.cssText=`left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*1.2}s;animation-duration:${2.2+Math.random()*2}s`;
    box.appendChild(e)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),5000);
}

let muted=localStorage.getItem('abs_mute')==='1',AC=null;
function sfx(t){
  if(muted)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    const T0=AC.currentTime;
    const tone=(f,d,type='sine',v=.05,at=T0)=>{const o=AC.createOscillator(),g=AC.createGain();
      o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.001,at+d);
      o.connect(g);g.connect(AC.destination);o.start(at);o.stop(at+d+.02)};
    const seq=(notes,type,v)=>{let at=T0;notes.forEach(([f,d])=>{tone(f,d,type,v,at);at+=d})};
    switch(t){
      case 'tap':tone(1568,.12,'sine',.035);tone(2352,.07,'sine',.015);break;           // soft metal tick
      case 'ting':tone(1320,.55,'sine',.06);tone(1976,.4,'sine',.03);tone(3300,.22,'sine',.012);break; // bell
      case 'ok':seq([[523,.08],[784,.14]],'triangle',.05);break;
      case 'coin':tone(988,.07,'square',.025);tone(1319,.28,'square',.025,T0+.07);break;
      case 'chime':seq([[784,.22],[988,.22],[1175,.4]],'triangle',.045);break;           // two-minute warning
      case 'hint':seq([[660,.1],[880,.1],[1320,.3]],'sine',.05);break;
      case 'alarm':seq([[880,.2],[440,.2],[880,.2],[440,.2]],'sawtooth',.05);break;
      case 'win':seq([[523,.1],[659,.1],[784,.1],[1047,.35]],'triangle',.05);break;
      case 'whoosh':{
        const len=AC.sampleRate*.35,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);
        for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
        const n=AC.createBufferSource();n.buffer=buf;
        const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=2;
        f.frequency.setValueAtTime(400,T0);f.frequency.exponentialRampToValueAtTime(2600,T0+.3);
        const g=AC.createGain();g.gain.value=.05;n.connect(f);f.connect(g);g.connect(AC.destination);n.start(T0);break}
    }
  }catch(e){}
}
document.addEventListener('click',e=>{
  if(e.target.closest('#mute')){muted=!muted;localStorage.setItem('abs_mute',muted?'1':'0');if(S)renderHeader();return}
  if(e.target.closest('.btn.primary'))sfx('ting');
  else if(e.target.closest('.btn,.opt,.pick,.rchip,.tab,.avatars label'))sfx('tap');
});
function alertFlash(s){
  const o=document.createElement('div');o.className='alert-ov';
  o.innerHTML=`<small>⚠ INCOMING CRISIS ⚠</small><div class="a-icon">${s.icon}</div><h1>${esc(s.title)}</h1>`;
  document.body.appendChild(o);document.body.classList.add('shake');sfx('alarm');
  setTimeout(()=>document.body.classList.remove('shake'),700);
  setTimeout(()=>o.remove(),2400);
}
function bars(cur,prev){
  return IND.map(i=>{
    const v=Math.round(cur[i.id]);
    const d=prev?Math.round(cur[i.id]-prev[i.id]):0;
    const cls=v<40?'low':v<65?'mid':'high';
    return `<div class="ind"><div class="row"><span>${i.icon} ${i.label}</span><span>${v}/100${d?` <span class="delta ${d>0?'up':'down'}">(${d>0?'+':''}${d})</span>`:''}</span></div>
      <div class="bar"><i class="${cls}" style="--w:${v}%"></i></div></div>`;
  }).join('');
}
function fxChips(fx){
  return Object.keys(fx).map(k=>{const i=IND.find(x=>x.id===k);const v=fx[k];return `<span>${i.icon} ${i.label} ${v>0?'+':''}${v}</span>`}).join('');
}
const comp=()=>COMP[S.companyId];
function moodOf(a){
  return a>=65?['🤩','The board is thrilled']:a>=52?['🙂','The board is optimistic']:a>=40?['😐','The board is unsure']:a>=30?['😟','The board is worried']:['😡','The board is furious'];
}

/* ---------- header, stepper, timer ---------- */
function fmtTime(ms){const s=Math.floor(Math.abs(ms)/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function budgetChip(){
  if(S.stage<=2) return (TOTAL_BUDGET-hintCost(S))+' credits';
  if(S.stage===3) return (TOTAL_BUDGET-hintCost(S)-optOf(S).cost+(S.sab?sabOf(S).budget:0))+' credits';
  if(S.stage===4) return availBudget(S)+' credits';
  const sp=CATS.reduce((a,c)=>a+S.alloc[c.id],0);
  return 'Spent '+sp+' / '+availBudget(S);
}
function renderHeader(){
  const h=$('#hdr');
  if(!S){h.innerHTML='';$('#steps').innerHTML='';return}
  h.innerHTML=`<span class="chip">${comp().icon} ${esc(comp().name)}</span>
    <span class="chip">${teamFaces()} ${esc(S.team)}</span>
    <span class="chip budget">💰 ${budgetChip()}</span>
    <span class="chip timer" id="timer">⏱ --:--</span>
    <button type="button" class="chip sound" id="mute" aria-label="Toggle sound">${muted?'🔇':'🔊'}</button>`;
  $('#steps').innerHTML=STEP_NAMES.map((n,i)=>`<div class="step ${i<S.stage?'done':i===S.stage?'now':''}">${n}</div>`).join('');
  tick();
}
let hurryWarned=false;
function tick(){
  const el=$('#timer');
  if(!el||!S){document.body.classList.remove('hurry');return}
  const end=S.finishedAt||Date.now();
  const left=GAME_MINUTES*60000-(end-S.startedAt);
  el.textContent='⏱ '+(left>=0?fmtTime(left)+' left':'+'+fmtTime(left)+' over');
  el.classList.toggle('late',left<180000);
  // last two minutes: the screen edge glows rose and a soft chime plays once
  const hurry=!S.finishedAt&&left<120000;
  document.body.classList.toggle('hurry',hurry);
  el.classList.toggle('hurry',hurry);
  if(hurry&&!hurryWarned){hurryWarned=true;sfx('chime')}
  if(left>=120000)hurryWarned=false;
}
setInterval(tick,1000);

/* ---------- case file: the team's decisions, visible on every stage ---------- */
function renderCase(){
  const el=$('#case');
  if(!S||S.stage<1){el.innerHTML='';return}
  const co=comp(), o=S.opt?optOf(S):null, s=S.sab?sabOf(S):null, rp=S.resp?respOf(S):null;
  const diag=S.diag?co.roots.find(r=>r.id===S.diag.root).text:null;
  const slot=(label,val,ph,hot)=>`<div class="cf-slot ${val?(hot?'hot':''):'empty'}"><small>${label}</small><b>${val?esc(val):ph}</b></div>`;
  el.innerHTML=`<details class="casefile" open><summary><span>📁 Your case file: ${co.icon} ${esc(co.name)}</span><i>tap to hide or show</i></summary>
    <div class="cf-grid">
      ${slot('🔥 The problem',co.tagline,'')}
      ${slot('🔎 Your diagnosis',diag,'🔒 Not locked in yet')}
      ${slot('🧭 Your first solution',o?`Option ${o.id}: ${o.name} (${o.cost} credits)`:'','🔒 Not chosen yet')}
      ${slot('🚨 Sabotage',s?`${s.icon} ${s.title}`:'','🔒 Not revealed yet',true)}
      ${slot('🛟 Your response',rp?`${rp.name} (${rp.cost} credits)`:'','🔒 Not chosen yet')}
    </div>${teamStrip()}</details>`;
}

/* ---------- roles in the UI ---------- */
function addRoleCall(){
  if(!S||!S.roles||!CHECKS[S.stage]) return;
  if(S.stage===3&&!S.sab) return;
  const r=ROLES.find(x=>x.step===S.stage);
  const others=ROLES.filter(x=>x.id!==r.id&&CHECKS[S.stage][x.id]);
  main.insertAdjacentHTML('afterbegin',`<section class="rolecall" style="--rc:${r.color}">
    <div class="rc-head"><div class="rc-ico">${roleAvatar(r.id,76)}</div><div><small>⭐ ${esc(r.name)} leads this step</small><h3>${esc(pname(r.id))}</h3></div></div>
    <p class="rc-ask">${LEAD_ASK[S.stage]}</p>
    <div class="rc-grid">${others.map(o=>`<div class="rc-chk" style="--rc:${o.color}"><b>${roleAvatar(o.id,28)} ${esc(pname(o.id))} asks</b>${CHECKS[S.stage][o.id]}</div>`).join('')}</div>
    <label class="pick signoff"><input type="checkbox" id="signoff"><i class="tick"></i><span><b>${esc(pname(r.id))}</b> signs off on this decision</span></label>
  </section>`);
}
function signOK(){
  const c=$('#signoff');
  if(!c||c.checked) return true;
  const rc=c.closest('.rolecall');rc.classList.remove('nudge');void rc.offsetWidth;rc.classList.add('nudge');
  toast('Ask '+pname(ROLES.find(r=>r.step===S.stage).id)+' to sign off first');
  return false;
}
function pitchOrder(){
  if(!S.roles) return '';
  const parts=[['bi','Problem & diagnosis'],['strat','Solution'],['risk','Sabotage & response'],['fin','Investment']];
  return `<div class="pitch-order"><b>🎤 Pitch order (about 15 seconds each):</b>${parts.map(([id,t],i)=>`<span class="po" style="--rc:${roleOf(id).color}">${i+1}. ${roleAvatar(id,26)} ${esc(pname(id))} · ${t}</span>`).join('')}</div>`;
}
function roleReportHTML(ev){
  if(!S.roles) return '';
  const fb={bi:['Spotted the real root cause and ignored the distractions.','Cross-check every clue: does it explain why the AI fails?'],
    strat:['Picked the AI fix that matches the cause.','Match the fix to the root cause, not the price tag.'],
    risk:['Chose a response that fit the crisis.','Respond to the cause of the crisis, not just the symptom.'],
    fin:['Kept the credits working and the budget balanced.','Spend every credit and spread it across several areas.']};
  const rows=ROLES.map(r=>({r,v:ev.parts[r.crit]})), top=Math.max(...rows.map(x=>x.v)), uniqueTop=rows.filter(x=>x.v===top).length===1;
  return `<section class="card"><h3>🏅 Team report</h3>
    <p class="muted">Each player is scored on the step they led.</p>
    ${rows.map(({r,v})=>{const vd=verdictOf(v,20);return `<div class="rr" style="--rc:${r.color}">
      <div class="rr-ico">${roleAvatar(r.id,56)}</div>
      <div><b>${esc(pname(r.id))}</b> <small>${r.name}</small>${uniqueTop&&v===top?' <span class="mvp">⭐ Top contributor</span>':''}
        <div class="rr-fb">${vd[2]==='good'?fb[r.id][0]:fb[r.id][1]}</div></div>
      <div class="rr-sc"><b>${v}</b>/20 <span class="vchip ${vd[2]}">${vd[0]} ${vd[1]}</span></div></div>`}).join('')}
    <div class="rr" style="--rc:#a46bff"><div class="rr-ico">🤝</div>
      <div><b>Whole team</b> <small>Strategy &amp; reasoning</small><div class="rr-fb">Your tapped reasons, checked against your real decisions.</div></div>
      <div class="rr-sc"><b>${ev.parts.strategy}</b>/20</div></div>
  </section>`;
}

/* ---------- mentor tip ---------- */
function addTip(){
  if(!S||!TIPS[S.stage]) return;
  if(S.stage===3&&!S.sab) return;
  main.insertAdjacentHTML('afterbegin',`<div class="tip"><div class="mascot">🦉</div><div class="bubble"><b>Prof. Pivot says:</b> ${TIPS[S.stage]}</div></div>`);
}

/* ---------- routing ---------- */
function go(stage){sfx('whoosh');sfx('ok');S.stage=stage;save();render();window.scrollTo(0,0)}
function render(){
  document.body.dataset.company = S && COMP[S.companyId] ? S.companyId : 'welcome';
  clearInterval(boardTimer);
  document.body.classList.remove('on-title');
  if(location.hash==='#board'){document.body.dataset.company='board';renderHeaderBoard();$('#case').innerHTML='';viewBoard();liveUI();return}
  if(location.hash==='#admin'){document.body.dataset.company='admin';renderHeaderAdmin();$('#case').innerHTML='';viewAdmin();liveUI();return}
  renderHeader();renderCase();
  if(!S) return viewSetup();
  [viewDashboard,viewAnalysis,viewDecision,viewSabotage,viewInvestment,viewResults][S.stage]();
  addRoleCall();addTip();liveUI();
}
function renderHeaderAdmin(){$('#hdr').innerHTML='<span class="chip">🛠 Volunteer panel</span><a class="chip sound back" href="#" id="backGame">← Back to my game</a>';$('#steps').innerHTML=''}
window.addEventListener('hashchange',render);

/* ---------- 0. setup ---------- */
let splashDone=false;
function viewSplash(){
  document.body.classList.add('on-title');
  const rib=`<svg viewBox="0 0 120 340" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#cfc6f3"/><stop offset=".55" stop-color="#8b82d4"/><stop offset=".72" stop-color="#f1ecff"/><stop offset="1" stop-color="#e0cdf6"/></linearGradient></defs>
    <path d="M0 0C70 30 22 90 78 140S38 240 98 300" fill="none" stroke="url(#rg)" stroke-width="13" stroke-linecap="round"/>
    <path d="M6 -4C76 28 28 90 84 140S44 240 104 298" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/></svg>`;
  const steps=[['i','Get the crisis','Find the root cause'],['ii','Think with AI','Pick a fix, spend credits'],['iii','Make your moves','Survive the sabotage'],['iv','Pitch your plan','Invest, present, score']];
  main.innerHTML=`<section class="tp" id="tp">
    <div class="tp-bg" aria-hidden="true"><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>
      <div class="rib tl">${rib}</div><div class="rib tr">${rib}</div><div class="rib bl">${rib}</div><div class="rib br">${rib}</div></div>
    <div class="tp-in">
      <div class="tp-kick"><i></i><span>Enter the world of AI business strategy</span><i></i></div>
      <div class="tp-titlebox">
        <svg class="tp-ring" viewBox="0 0 700 300" aria-hidden="true"><defs><linearGradient id="rn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9acf0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#c9b8f5"/></linearGradient></defs>
          <ellipse cx="350" cy="150" rx="338" ry="104" fill="none" stroke="url(#rn)" stroke-width="2.5" stroke-linecap="round" pathLength="100" stroke-dasharray="82 18" transform="rotate(-5 350 150)"/></svg>
        <h1 class="tp-title" aria-label="Byte the Code"><span class="t1">Byte</span><span class="t2">the Code</span></h1>
      </div>
      <p class="tp-sub"><i>✦</i> Save the Company <i>✦</i></p>
      <p class="tp-lede">An AI Business Strategist uses the power of AI to analyse data, identify opportunities and build smart strategies for business growth.</p>
      <p class="tp-words">Think <i>✦</i> Analyse <i>✦</i> Strategise <i>✦</i> Innovate</p>
      <div class="tp-steps">${steps.map(([n,t,d])=>`<div><b>${n}</b><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
      <p class="tp-facts">${GAME_MINUTES} minutes <i>·</i> ${TOTAL_BUDGET} credits <i>·</i> 1 to 4 players <i>·</i> 9 badges to earn <i>·</i> one advisor hint for ${HINT_COST} credits</p>
      <button class="tp-start" id="spStart" type="button"><span>Begin the mission</span><em>→</em></button>
      <small class="tp-foot">Press Enter <i>·</i> <a href="#admin">Volunteer panel</a> <i>·</i> <a href="#board">Live board</a></small>
    </div>
  </section>`;
  const go1=()=>{
    document.removeEventListener('keydown',window.__spk);
    const t=$('#tp');if(!t||t.classList.contains('boot'))return;
    splashDone=true;sfx('whoosh');sfx('ok');t.classList.add('boot');
    setTimeout(()=>{document.body.classList.remove('on-title');render();window.scrollTo(0,0)},600);
  };
  document.removeEventListener('keydown',window.__spk);
  window.__spk=e=>{if(e.key==='Enter'&&!document.querySelector('.ov')&&location.hash===''){e.preventDefault();go1()}};
  document.addEventListener('keydown',window.__spk);
  $('#spStart').onclick=go1;$('#spStart').focus({preventScroll:true});
  $('#tp').querySelectorAll('.tp-foot a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('on-title')));
}
function viewSetup(){
  const pre=new URLSearchParams(location.search).get('company')||'';
  if(!splashDone)return viewSplash();
  main.innerHTML=`
  <section class="card dark setup-hero">
    <span class="eyebrow">Step 0 · Register</span>
    <h2 class="title-pop">Build your team</h2>
    <p class="muted">Pick a name, choose your players and avatars, then enter the company key from your volunteer.</p>
  </section>
  <section class="card">
    <h3>Register your team</h3>
    <label class="field">Team name<input type="text" id="tn" maxlength="30" placeholder="e.g. The Strategists"></label>
    <label class="field">Choose your team size<select id="ts"><option value="1">1 player</option><option value="2">2 players</option><option value="3">3 players</option><option value="4" selected>4 players</option></select></label>
    <div class="field"><div class="fh"><span>👥 Your players <small class="muted">(tap a picture to choose your avatar)</small></span><button type="button" class="btn small ghost" id="shuf">🎲 Shuffle roles</button></div><div class="roster" id="roster"></div></div>
    <label class="field">Company key<span class="hint">Your volunteer will give you this.</span>
      <input type="text" id="ck" maxlength="20" value="${esc(pre)}" placeholder="e.g. QUICKBITE"></label>
    <div id="err" class="banner warn" style="display:none"></div>
    <div class="actions"><button class="btn ghost" id="backTitle" type="button">← Title screen</button><button class="btn primary" id="go">Start the simulation →</button></div>
  </section>`;
  $('#backTitle').onclick=()=>{splashDone=false;render()};
  setupTeam();
}

/* ---------- 1. company dashboard ---------- */
function introPopup(co){
  const ov=document.createElement('div');ov.className='intro-ov';
  const start=co.start, avg=Math.round(IND.reduce((a,i)=>a+start[i.id],0)/IND.length);
  ov.innerHTML=`<div class="intro-rays" aria-hidden="true"></div>
    <div class="intro-card" role="dialog" aria-modal="true" aria-label="New client: ${esc(co.name)}">
      <div class="intro-tape">🚨 NEW CLIENT · CODE RED 🚨</div>
      <div class="intro-stamp">S.O.S.</div>
      <div class="intro-icon">${co.icon}</div><br>
      <span class="eyebrow">${esc(co.industry)}</span>
      <h1 class="intro-name">${esc(co.name).split('').map((c,i)=>`<span style="animation-delay:${.45+i*.06}s">${c}</span>`).join('')}</h1>
      <p class="intro-tag">“${esc(co.tagline)}”</p>
      <div class="intro-meter"><small>Company health</small><div class="im-bar"><i style="--w:${avg}%"></i></div><b>${avg}/100 · CRITICAL</b></div>
      <p class="intro-ask">${teamFaces()} <b>${esc(S.team)}</b>, you are their last hope.</p>
      <button class="btn primary intro-go" id="introGo">Accept the mission ✊</button>
    </div>`;
  document.body.appendChild(ov);sfx('alarm');
  const close=()=>{if(ov.classList.contains('out'))return;ov.classList.add('out');sfx('ok');S.introSeen=true;save();setTimeout(()=>ov.remove(),450)};
  $('#introGo').onclick=close;
  $('#introGo').focus();
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});
}
function viewDashboard(){
  const co=comp();
  const rot=[-3,2,-1.5,3,-2,1.5];
  main.innerHTML=`
  <section class="card dark co-hero">
    <div class="co-rays" aria-hidden="true"></div>
    <div class="co-ticket">CASE #${String(Math.abs([...co.name].reduce((a,c)=>a*31+c.charCodeAt(0),7))%9000+1000)}</div>
    <div class="hero-icon co-icon">${co.icon}</div>
    <span class="eyebrow">${esc(co.industry)}</span>
    <h2 class="title-pop co-name">${esc(co.name)}</h2>
    <p class="co-tag">${esc(co.tagline)}</p>
    <div class="co-badges"><span>💰 ${TOTAL_BUDGET} credits</span><span>⏱ ${GAME_MINUTES} minutes</span><span>${teamFaces()} ${esc(S.team)}</span></div>
  </section>
  <section class="card crisis-card">
    <span class="crisis-label">🔥 BREAKING</span>
    <h3>What is going wrong</h3><p class="crisis-text">${esc(co.crisis)}</p>
    <div class="sticky-row">${co.symptoms.map((s,i)=>`<div class="sticky" style="--r:${rot[i%6]}deg;animation-delay:${.15+i*.12}s">📌 ${esc(s)}</div>`).join('')}</div>
    <details class="notes"><summary>🏢 About ${esc(co.name)}</summary><p>${esc(co.background)}</p></details>
  </section>
  <section class="card">
    <h3>📈 Company performance <small class="muted">(it needs you!)</small></h3>
    ${bars(co.start)}
  </section>
  ${teamCardHTML()}
  <div class="actions"><button class="btn primary" id="next">Begin crisis analysis →</button></div>`;
  $('#next').onclick=()=>go(1);
  if(!S.introSeen) introPopup(co);
}

/* ---------- 2. crisis analysis ---------- */
function viewAnalysis(){
  const co=comp();
  const picked=new Set();let root=null;
  main.innerHTML=`
  <section class="card">
    <span class="eyebrow">Step 1 · Crisis analysis</span>
    <h2>What is really going wrong at ${esc(co.name)}?</h2>
    <h3>Symptoms</h3>
    <ul class="clues">${co.symptoms.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  </section>
  <section class="card">
    <h3>🗂 Data room: pick the <u>3 clues</u> that point to the root cause</h3>
    <p class="muted">Some facts are relevant, some are distractions. Selected: <b id="cnt">0</b> / 3</p>
    <div class="stack">${co.clues.map(c=>`
      <label class="pick">
        <input type="checkbox" data-clue="${c.id}" ><i class="tick"></i><span>${esc(c.text)}</span></label>`).join('')}</div>
  </section>
  <section class="card">
    <h3>🔎 Your diagnosis: what is the root cause?</h3>
    <div class="stack">${co.roots.map(r=>`
      <label class="pick">
        <input type="radio" name="root" value="${r.id}" ><i class="tick"></i><span>${esc(r.text)}</span></label>`).join('')}</div>
    <div class="actions"><button class="btn primary" id="sub" disabled>Lock in diagnosis →</button></div>
  </section>`;
  const boxes=$$('input[data-clue]'), sub=$('#sub');
  function refresh(){
    $('#cnt').textContent=picked.size;
    boxes.forEach(b=>b.disabled=!b.checked&&picked.size>=3);
    sub.disabled=!(picked.size===3&&root);
  }
  boxes.forEach(b=>b.onchange=()=>{b.checked?picked.add(b.dataset.clue):picked.delete(b.dataset.clue);refresh()});
  $$('input[name=root]').forEach(r=>r.onchange=()=>{root=r.value;refresh()});
  sub.onclick=async ()=>{
    if(!signOK())return;
    if(!await owlAsk('Lock in your diagnosis? You cannot change it later.'))return;
    S.diag={clues:[...picked],root};go(2);
  };
}

/* ---------- 3. decision centre ---------- */
function viewDecision(){
  const co=comp();
  let sel=null;
  const notes=S.diag.clues.map(id=>co.clues.find(c=>c.id===id).text);
  main.innerHTML=`
  <section class="card">
    <span class="eyebrow">Step 2 · Decision centre</span>
    <h2>Choose your first solution</h2>
    <p class="muted">Budget: <b>${TOTAL_BUDGET} credits</b>. Keep some for later.</p>
    <details class="notes"><summary>Your clues</summary>
      <p><b>Clues you picked:</b> ${notes.map(esc).join(' · ')}</p></details>
  </section>
  ${hintBar(2)}
  <div class="stack">${co.options.map(optCard).join('')}</div>
  <section class="card" style="margin-top:22px">
    <p id="prev" class="muted">Select an option to see your budget afterwards.</p>
    <div class="actions"><button class="btn primary" id="sub" disabled>Submit decision →</button></div>
  </section>`;
  hintBind(2,co.options);
  $$('.opt[data-id]').forEach(b=>b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}});
  $$('.opt[data-id]').forEach(b=>b.onclick=()=>{
    sel=co.options.find(o=>o.id===b.dataset.id);
    $$('.opt[data-id]').forEach(x=>x.classList.toggle('selected',x===b));
    const B0=TOTAL_BUDGET-hintCost(S);
    $('#prev').innerHTML=`${B0} − ${sel.cost} = <b>${B0-sel.cost} credits</b> remaining`;
    $('#sub').disabled=false;
  });
  $('#sub').onclick=async ()=>{
    if(!signOK())return;
    if(!await owlAsk(`Submit Option ${sel.id}: ${sel.name}? This costs ${sel.cost} credits and cannot be undone.`))return;
    S.opt=sel.id;go(3);
  };
}

/* ---------- 4. sabotage ---------- */
function viewSabotage(){
  const co=comp();
  if(!S.sab){
    main.innerHTML=`
    <section class="card">
      <div class="locked-panel">
        <div class="big">🔒</div>
        <h2>Waiting for the sabotage card…</h2>
        <p class="muted">Your decision is recorded in the case file above. A volunteer will hand you a sabotage card. Type the code printed on it below.</p>
        <label class="field" style="max-width:320px;margin:18px auto 0">Sabotage code
          <input type="text" id="code" maxlength="12" placeholder="CODE" style="text-align:center;font-size:1.3rem;letter-spacing:.2em;text-transform:uppercase"></label>
        <div id="err" class="banner warn" style="display:none;max-width:320px;margin:0 auto 14px">Code not recognised. Check the card again.</div>
        <button class="btn primary" id="unlock">Reveal sabotage 💥</button>
      </div>
    </section>
    <details class="card notes"><summary>Volunteer options</summary>
      <label class="field" style="margin-top:10px">Volunteer PIN<input type="password" id="pin"></label>
      <label class="field">Assign sabotage
        <select id="vs">${SAB.map(s=>`<option value="${s.id}">${esc(s.title)}</option>`).join('')}<option value="random">Random</option></select></label>
      <button class="btn dark small" id="vgo">Reveal</button>
    </details>`;
    const reveal=id=>{S.sab=id;save();sealReveal(SAB.find(x=>x.id===id),()=>{render();window.scrollTo(0,0)})};
    $('#unlock').onclick=()=>{
      const c=$('#code').value.trim().toUpperCase();
      const s=SAB.find(x=>x.code===c);
      if(s)reveal(s.id);else $('#err').style.display='block';
    };
    $('#vgo').onclick=()=>{
      if($('#pin').value.trim()!==ADMIN_PIN){toast('Wrong PIN');return}
      let v=$('#vs').value;if(v==='random')v=SAB[Math.floor(Math.random()*SAB.length)].id;
      reveal(v);
    };
    return;
  }
  const s=sabOf(S);
  const snaps=simulate(S);
  const base=TOTAL_BUDGET-hintCost(S)-optOf(S).cost+s.budget;
  let sel=null;
  main.innerHTML=`
  <div class="sab-card">
    <span class="eyebrow">Unexpected crisis</span><br>
    <div class="hero-icon">${s.icon}</div>
    <h2>${s.title}</h2>
    <p>${esc(co.stories[s.id])}</p>
    <p><b>What will you do?</b></p>
    <div class="fx">${fxChips(s.fx)}${s.budget?`<span>💸 Budget ${s.budget} credits</span>`:''}</div>
  </div>
  <div class="grid two">
    <section class="card"><h3>Company performance now</h3>${bars(snaps.afterSab,snaps.afterOpt)}
      <p class="muted">Bracketed numbers show the change from the sabotage.</p></section>
    <section class="card"><h3>💰 Budget</h3>
      <p>Start <b>${TOTAL_BUDGET}</b> · First solution <b>−${optOf(S).cost}</b>${S.hint?` · Advisor <b>−${HINT_COST}</b>`:''}</p>
      ${s.budget?`<p>Sabotage penalty: <b class="delta down">${s.budget}</b></p>`:''}
      <p style="font-size:1.4rem">Available now: <b>${base} credits</b></p>
      <p class="muted">${esc(s.effectsText)}</p></section>
  </div>
  <section class="card">
    <span class="eyebrow">Step 3 · Sabotage response</span>
    <h2>How will you respond?</h2>
    <p class="muted">Pick one. What is left goes into your final investments.</p>
  </section>
  ${hintBar(3)}
  <div class="stack">${s.responses.map(optCard).join('')}</div>
  <section class="card" style="margin-top:22px">
    <p id="prev" class="muted">Select a response to see your budget afterwards.</p>
    <div class="actions"><button class="btn primary" id="sub" disabled>Submit response →</button></div>
  </section>`;
  hintBind(3,s.responses);
  $$('.opt[data-id]').forEach(b=>b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}});
  $$('.opt[data-id]').forEach(b=>b.onclick=()=>{
    sel=s.responses.find(o=>o.id===b.dataset.id);
    $$('.opt[data-id]').forEach(x=>x.classList.toggle('selected',x===b));
    $('#prev').innerHTML=`${base} − ${sel.cost} = <b>${base-sel.cost} credits</b> left to invest`;
    $('#sub').disabled=false;
  });
  $('#sub').onclick=async ()=>{
    if(!signOK())return;
    if(!await owlAsk(`Submit response ${sel.id}: ${sel.name}? This costs ${sel.cost} credits and cannot be undone.`))return;
    S.resp=sel.id;go(4);
  };
}
function optCard(o){
  return `<div class="opt" role="button" tabindex="0" data-id="${o.id}">
      <span class="cost">${o.cost} credits</span>
      <div><span class="tag">${o.id}</span><b>${esc(o.name)}</b></div>
      <p>${esc(o.desc)}</p>
      <details class="pc" onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"><summary>👍👎 See pros &amp; cons</summary>
        <div class="grid two">
          <div><b class="pro-h">👍 Benefits</b><ul class="tight pros">${o.pros.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
          <div><b class="con-h">👎 Drawbacks</b><ul class="tight cons">${o.cons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
        </div></details>
    </div>`;
}

/* ---------- 5. investment centre ---------- */
function viewInvestment(){
  const avail=availBudget(S);
  const need=REASONS.reduce((a,q)=>a+q.pick,0);
  main.innerHTML=`
  <section class="card">
    <span class="eyebrow">Step 4 · Investment centre</span>
    <h2>Invest your remaining ${avail} credits</h2>
    <p class="muted">Unspent credits earn nothing, and one big bet gives smaller returns.</p>
    ${CATS.map(c=>`
      <div class="alloc-row">
        <div class="name"><b>${c.icon} ${c.name}</b><small>${c.desc}</small></div>
        <input type="range" min="0" max="${avail}" step="1" value="${S.alloc[c.id]}" data-cat="${c.id}" aria-label="${c.name}">
        <div class="val" id="v-${c.id}">${S.alloc[c.id]}</div>
      </div>`).join('')}
    <div class="summary-bar"><span>🪙 Total allocated <b id="tot">0</b> / ${avail}</span><span id="rem">Remaining: ${avail}</span></div>
  </section>
  <div class="grid two">
    <section class="card"><h3>📈 Projected company health</h3>
      <div class="mood"><span class="face" id="face">😐</span><span id="moodtxt"></span></div>
      <div id="proj"></div></section>
    <section class="card"><h3>🎯 Your boardroom reasons</h3>
      <p class="muted">Tap your best reasons. The simulator checks them against what you actually decided.</p>
      ${REASONS.map(q=>`<div class="rq"><b>${q.label}</b> <small>(pick ${q.pick})</small> ${who(OWNER[q.id])}
        <div class="chipset">${shuf(q.opts,S.team+q.id).map(o=>`<button type="button" class="rchip ${(S.reasons[q.id]||[]).includes(o.id)?'on':''}" data-q="${q.id}" data-o="${o.id}">${esc(o.text)}</button>`).join('')}</div></div>`).join('')}
      <p class="muted" id="rcount"></p>
    </section>
  </div>
  <div class="actions"><button class="btn primary" id="sub">Submit final strategy →</button></div>`;

  function upd(){
    const tot=CATS.reduce((a,c)=>a+S.alloc[c.id],0);
    CATS.forEach(c=>$('#v-'+c.id).textContent=S.alloc[c.id]);
    $('#tot').textContent=tot;
    $('#rem').textContent='Remaining: '+(avail-tot);
    $('#rem').classList.toggle('over',avail-tot<0);
    const snaps=simulate(S);
    $('#proj').innerHTML=bars(snaps.final,snaps.afterResp);
    const m=moodOf(avgInd(snaps.final));
    $('#face').textContent=m[0];$('#moodtxt').textContent=m[1];
    const n=REASONS.reduce((a,q)=>a+(S.reasons[q.id]||[]).length,0);
    $('#rcount').textContent=`Reasons picked: ${n} / ${need}`;
    $('#sub').disabled=!(tot>0&&n===need);
  }
  $$('input[data-cat]').forEach(inp=>inp.addEventListener('input',()=>{
    const id=inp.dataset.cat;
    const others=CATS.reduce((a,c)=>a+(c.id===id?0:S.alloc[c.id]),0);
    let v=+inp.value;
    if(v>avail-others){v=avail-others;inp.value=v}
    S.alloc[id]=v;save();upd();
  }));
  $$('.rchip').forEach(b=>b.onclick=()=>{
    const q=REASONS.find(x=>x.id===b.dataset.q), id=b.dataset.o;
    let a=S.reasons[q.id]||[];
    a=a.includes(id)?a.filter(x=>x!==id):[...a,id].slice(-q.pick);
    S.reasons[q.id]=a;save();
    $$('.rchip[data-q='+q.id+']').forEach(c=>c.classList.toggle('on',a.includes(c.dataset.o)));
    upd();
  });
  $('#sub').onclick=async ()=>{
    if(!signOK())return;
    if(!await owlAsk('Submit your final strategy? You cannot change it afterwards.'))return;
    S.finishedAt=Date.now();
    addResult(Object.fromEntries(CODE_KEYS.map(k=>[k,S[k]])));
    go(5);
  };
  upd();
}

/* ---------- 6. results ---------- */
function headline(name,a){
  return a>=65?`${name} stages stunning comeback`:a>=52?`${name} survives the storm, challenges remain`:a>=40?`${name} limps on as investors watch nervously`:`${name} on the brink as crisis deepens`;
}
function rankTitle(a){return a>=65?'🏆 Crisis Commander':a>=52?'🛡 Steady Strategist':a>=40?'🧗 Comeback Climber':'🔥 Learning the Hard Way'}

/* ---- helpers for the final analysis ---- */
let resView='pitch', confettiShown=false;
const gradeOf=t=>t>=85?'A+':t>=75?'A':t>=65?'B':t>=55?'C':t>=45?'D':'E';
const verdictOf=(v,max)=>{const p=v/max;return p>=.8?['🌟','Excellent','good']:p>=.6?['👍','Good','good']:p>=.4?['🤔','Okay','mid']:['⚠️','Needs work','bad']};
const choiceVerdict=(v,best)=>v>=best?['✅','Best choice','good']:v/best>=.6?['🟡','Reasonable','mid']:['⚠️','Weak fit','bad'];
const bestOf=a=>a.reduce((x,y)=>y.fit>x.fit?y:x);
const sabLabel=s=>s.title.toLowerCase().replace('!','');
const indLabels=ids=>ids.map(t=>IND.find(i=>i.id===t).label).join(' and ');

function reasonChecks(P){
  const X=evaluate(P).d.X, rs=P.reasons||{};
  return REASONS.flatMap(q=>(rs[q.id]||[]).slice(0,q.pick).map(id=>{const o=q.opts.find(z=>z.id===id);return {q,o,ok:!!o&&o.t(X)}}));
}
function analyse(P){
  const co=COMP[P.companyId], ev=evaluate(P), d=ev.d, o=optOf(P), s=sabOf(P), r=respOf(P);
  const root=co.roots.find(x=>x.id===P.diag.root);
  const bRoot=bestOf(co.roots.map(x=>({...x,fit:x.score})));
  const bOpt=bestOf(co.options), bRes=bestOf(s.responses), lbl=sabLabel(s);
  const right=[], better=[];

  if(root.score===12) right.push(`You found the true root cause: ${root.text}.`);
  else better.push(`Your diagnosis ("${root.text}") ${root.score>0?'was only partly right':'missed the mark'}. The real cause: ${bRoot.text}.`);

  const bad=P.diag.clues.map(id=>co.clues.find(c=>c.id===id)).filter(c=>!c.rel);
  if(d.relClues===3) right.push('You picked all 3 relevant clues and saw through the distractions.');
  else better.push(`You picked ${d.relClues} of 3 relevant clues. Distractions you chose: ${bad.map(c=>'"'+c.text+'"').join(', ')}.`);

  if(o.fit>=bOpt.fit) right.push(`Option ${o.id} was the strongest first solution. ${WHY[P.companyId]}`);
  else better.push(`Option ${o.id} was not the strongest fit. The best was Option ${bOpt.id}: ${bOpt.name}. ${WHY[P.companyId]}`);

  if(r.fit>=bRes.fit) right.push(`"${r.name}" was the best response to a ${lbl}. ${bRes.why}`);
  else better.push(`"${r.name}" was not the best response to a ${lbl}. The strongest was "${bRes.name}". ${bRes.why}`);

  const spent=ev.spent; let gap=null;
  if(spent) CATS.forEach(c=>{const df=P.alloc[c.id]/spent-s.ideal[c.id];if(!gap||Math.abs(df)>Math.abs(gap.df))gap={c,df}});
  if(d.sim>=.8) right.push(`Your final investment mix matched what a ${lbl} demands.`);
  else if(gap) better.push(`Your investment mix drifted from what a ${lbl} demands. Biggest gap: ${gap.c.name} (you put ${Math.round(P.alloc[gap.c.id]/spent*100)}% against a suggested ${Math.round(s.ideal[gap.c.id]*100)}%).`);

  if(ev.unspent<=5) right.push('You put almost every credit to work.');
  else better.push(`${ev.unspent} credits sat unspent. Unspent credits earn nothing.`);

  if(d.maxShare>.5) better.push('More than half your credits went into one area, which gives diminishing returns. Spreading them out would have helped.');
  else right.push('You spread your credits across several areas instead of betting on one.');

  const a0=avgInd(ev.snaps.start), a1=avgInd(ev.final);
  if(a1>a0) right.push(`Overall company health rose from ${Math.round(a0)} to ${Math.round(a1)}.`);
  else better.push(`Overall company health ended at ${Math.round(a1)}, from a start of ${Math.round(a0)}. The company is not yet out of the woods.`);

  const names=indLabels(s.targets);
  if(d.rec>=.5) right.push(`${names} were hit hardest by the ${lbl} and you brought them back to ${Math.round(d.rec*100)}/100.`);
  else better.push(`${names} were hit hardest by the ${lbl} and are still weak at ${Math.round(d.rec*100)}/100.`);

  const held=reasonChecks(P).filter(x=>x.ok).length;
  if(held>=5) right.push(`${held} of your 6 reasons were backed by what you actually decided.`);
  else better.push(`Only ${held} of your 6 reasons held up. Good reasoning has to match your real decisions.`);

  return {right,better,bOpt,bRes,bRoot,root,gap};
}

function radarSVG(vals,labels){
  const cx=150,cy=140,R=90,n=vals.length;
  const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
  const ring=k=>vals.map((_,i)=>pt(i,R*k).join(',')).join(' ');
  const poly=vals.map((v,i)=>pt(i,R*Math.max(.05,v)).join(',')).join(' ');
  return `<svg viewBox="0 0 300 290" class="chart" role="img" aria-label="Strategist skills radar">
    ${[.25,.5,.75,1].map(k=>`<polygon points="${ring(k)}" fill="none" stroke="#cfc8ee" stroke-width="1.5"/>`).join('')}
    ${vals.map((_,i)=>{const [x,y]=pt(i,R);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#cfc8ee"/>`}).join('')}
    <polygon points="${poly}" fill="rgba(123,75,255,.35)" stroke="#1d1646" stroke-width="3" stroke-linejoin="round"/>
    ${vals.map((v,i)=>{const [x,y]=pt(i,R*Math.max(.05,v));return `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffc83d" stroke="#1d1646" stroke-width="2"/>`}).join('')}
    ${labels.map((l,i)=>{const [x,y]=pt(i,R+24);return `<text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#1d1646">${l}</text>`}).join('')}
  </svg>`;
}
function journeySVG(pts){
  const W=560,H=240,L=38,Rm=24,T=28,B=44;
  const x=i=>L+i*(W-L-Rm)/(pts.length-1), y=v=>T+(100-v)*(H-T-B)/100;
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Company health journey">
    ${[0,25,50,75,100].map(g=>`<line x1="${L}" x2="${W-Rm}" y1="${y(g)}" y2="${y(g)}" stroke="#e6e0fa" stroke-width="1.5"/><text x="${L-8}" y="${y(g)+4}" text-anchor="end" font-size="11" fill="#5f5a80">${g}</text>`).join('')}
    <polyline points="${pts.map((p,i)=>x(i)+','+y(p.v)).join(' ')}" fill="none" stroke="#1d1646" stroke-width="4" stroke-linejoin="round"/>
    ${pts.map((p,i)=>{const up=i===0||p.v>=pts[i-1].v;return `<circle cx="${x(i)}" cy="${y(p.v)}" r="8" fill="${i===0?'#4cc9f0':up?'#25b99a':'#ff5a5f'}" stroke="#1d1646" stroke-width="3"/>
      <text x="${x(i)}" y="${y(p.v)-14}" text-anchor="middle" font-size="12" font-weight="800" fill="#1d1646">${Math.round(p.v)}</text>
      <text x="${x(i)}" y="${H-16}" text-anchor="middle" font-size="12" font-weight="700" fill="#1d1646">${p.label}</text>`}).join('')}
  </svg>`;
}

/* ---- pitch board (no timer) ---- */
function pitchHTML(){
  const co=comp(), o=optOf(S), s=sabOf(S), r=respOf(S);
  const diag=co.roots.find(x=>x.id===S.diag.root).text;
  return `<div class="banner">✅ Strategy submitted. Present from this board, then check your final analysis.</div>
  ${pitchOrder()}
  <section class="pitchboard">
    <div class="pb-top"><div class="hero-icon">${co.icon}</div><div><small>${teamFaces()} ${esc(S.team)} presenting for</small><h2>${esc(co.name)}</h2></div></div>
    <div class="grid two">
      <div class="pb"><small>🔥 The problem ${who('bi')}</small>${esc(co.tagline)}</div>
      <div class="pb"><small>🔎 Our diagnosis ${who('bi')}</small>${esc(diag)}</div>
      <div class="pb"><small>🧭 First solution ${who('strat')}</small>Option ${o.id}: ${esc(o.name)} (${o.cost} credits)</div>
      <div class="pb"><small>🚨 Sabotage and our response ${who('risk')}</small>${s.icon} ${s.title}<br>🛟 ${esc(r.name)} (${r.cost} credits)</div>
    </div>
    <div class="pb" style="margin-top:20px"><small>💼 Final investment ${who('fin')}</small>
      <div class="chips">${CATS.map(c=>`<span>${c.icon} ${c.name} <b>${S.alloc[c.id]}</b></span>`).join('')}</div></div>
    <div class="grid two" style="margin-top:20px">${REASONS.map(q=>`<div class="pb"><small>${q.label} ${who(OWNER[q.id])}</small><ul>${(S.reasons[q.id]||[]).map(id=>`<li>${esc(q.opts.find(o=>o.id===id).text)}</li>`).join('')}</ul></div>`).join('')}</div>
  </section>
  <div class="actions"><button class="btn primary" id="toAnalysis">See my final analysis 📊</button></div>`;
}

/* ---- final analysis ---- */
function capList(items,cls){
  const li=x=>`<li>${esc(x)}</li>`;
  return `<ul class="tight ${cls}">${items.slice(0,2).map(li).join('')}</ul>`+
    (items.length>2?`<details class="notes"><summary>Show ${items.length-2} more</summary><ul class="tight ${cls}">${items.slice(2).map(li).join('')}</ul></details>`:'');
}
function analysisHTML(){
  const co=comp(), ev=evaluate(S), sn=ev.snaps, s=sabOf(S), o=optOf(S), r=respOf(S);
  const A=analyse(S), a0=avgInd(sn.start), a1=avgInd(ev.final), m=moodOf(a1);
  const pts=[{label:'Start',v:a0},{label:'Solution',v:avgInd(sn.afterOpt)},{label:'Sabotage',v:avgInd(sn.afterSab)},{label:'Response',v:avgInd(sn.afterResp)},{label:'Final',v:a1}];
  const crit=CRITERIA.map(c=>({...c,v:ev.parts[c.id]}));
  const rad=radarSVG(crit.map(c=>c.v/20),['Problem','Solution','Finance','Risk','Strategy']);
  const deltas=IND.map(i=>({i,d:ev.final[i.id]-sn.start[i.id]})).sort((x,y)=>y.d-x.d);
  const gain=deltas[0], loss=deltas[deltas.length-1];
  const sugg=CATS.map(c=>`${c.icon} ${c.name} ${Math.round(s.ideal[c.id]*100)}%`).join(' · ');
  const chip=v=>`<span class="vchip ${v[2]}">${v[0]} ${v[1]}</span>`;
  const steps=[
    {t:'🔎 Diagnosis',pick:A.root.text,v:choiceVerdict(A.root.score,12),best:A.root.score<12?A.bRoot.text:null},
    {t:'🧭 First solution',pick:`Option ${o.id}: ${o.name}`,v:choiceVerdict(o.fit,A.bOpt.fit),best:o.fit<A.bOpt.fit?`Option ${A.bOpt.id}: ${A.bOpt.name}`:null},
    {t:`🛟 Response`,pick:r.name,v:choiceVerdict(r.fit,A.bRes.fit),best:r.fit<A.bRes.fit?A.bRes.name:null},
    {t:'💼 Final investment',pick:CATS.map(c=>`${c.icon} ${S.alloc[c.id]}`).join(' · '),v:verdictOf(ev.d.sim,1),best:ev.d.sim<.8?`A mix like: ${sugg}`:null}
  ];
  const total=ev.spent||1;
  const checks=reasonChecks(S);
  return `
  <section class="an-hero">
    <div class="stamp" aria-label="Grade ${gradeOf(ev.total)}"><span>${gradeOf(ev.total)}</span></div>
    <div class="an-text">
      <span class="eyebrow">Final analysis · ${esc(co.name)} · ${esc(S.team)}</span>
      <h2>${esc(headline(co.name,Math.round(a1)))}</h2>
      <div class="stats">
        <div class="stat"><b>${ev.total}</b><small>Score / 100</small></div>
        <div class="stat"><b>${Math.round(a0)} → ${Math.round(a1)}</b><small>Company health</small></div>
        <div class="stat"><b>${m[0]}</b><small>${m[1]}</small></div>
      </div>
      <span class="badge">${rankTitle(Math.round(a1))}</span>
    </div>
  </section>

  <div class="grid two">
    <section class="card"><h3>📈 Company journey</h3>${journeySVG(pts)}</section>
    <section class="card"><h3>🕸 Strategist skills</h3>${rad}</section>
  </div>

  <section class="card"><h3>🧾 Scorecard</h3>
    ${crit.map(c=>{const v=verdictOf(c.v,20);return `<div class="scrow"><div class="sc-l">${c.label}</div>
      <div class="bar"><i class="${v[2]==='good'?'high':v[2]==='mid'?'mid':'low'}" style="--w:${c.v/20*100}%"></i></div>
      <div class="sc-r"><b>${c.v}</b>/20 ${chip(v)}</div></div>`}).join('')}
    <p class="muted">Strategy &amp; reasoning = your 6 tapped reasons (2.5 each, only if they match your real choices) + up to 5 for company health. Nothing is marked by hand.</p>
  </section>

  ${roleReportHTML(ev)}
  <section class="card"><h3>🗣 Your reasons, checked</h3>
    <p class="muted">A reason only counts if it matches what you actually decided.</p>
    ${REASONS.map(q=>`<div class="rq"><small>${q.label}</small>${checks.filter(c=>c.q===q).map(c=>`<div class="rcheck ${c.ok?'ok':'no'}">${c.ok?'✅':'❌'} ${esc(c.o.text)}</div>`).join('')}${q.id==='risk'&&checks.some(c=>c.q===q&&!c.ok)?`<p class="muted">💡 The risks that mattered for ${esc(co.name)}: ${RISKS[S.companyId].map(id=>esc(q.opts.find(o=>o.id===id).text)).join(' · ')}</p>`:''}</div>`).join('')}
  </section>

  <div class="grid two">
    <section class="card good-card"><h3>✅ What went right</h3>
      ${A.right.length?capList(A.right,'pros'):'<p class="muted">Check the right-hand list for what to learn.</p>'}</section>
    <section class="card bad-card"><h3>🔧 What to improve</h3>
      ${A.better.length?capList(A.better,'cons'):'<p class="muted">Nothing major. A really strong strategy!</p>'}</section>
  </div>

  <details class="card more"><summary>📚 More details: decisions, indicators, investment mix, takeaways</summary>
    ${steps.map((x,i)=>`<div class="rv-step"><span class="n">${i+1}</span><div>
      <div class="rv-t"><b>${x.t}</b> ${chip(x.v)}</div>
      <div>${esc(x.pick)}</div>
      ${x.best?`<div class="rv-best">💡 Stronger: ${esc(x.best)}</div>`:''}</div></div>`).join('')}
    <h3>🏢 Where each area ended up</h3>${bars(ev.final,sn.start)}
    <p class="muted">Biggest gain: <b>${gain.i.icon} ${gain.i.label} (${gain.d>0?'+':''}${Math.round(gain.d)})</b>. Weakest: <b>${loss.i.icon} ${loss.i.label} (${loss.d>0?'+':''}${Math.round(loss.d)})</b>.</p>
    <h3 style="margin-top:20px">🪙 Your investment mix vs. what a ${sabLabel(s)} needed</h3>
    ${CATS.map(c=>{const you=Math.round((S.alloc[c.id]||0)/total*100), sg=Math.round(s.ideal[c.id]*100);
      return `<div class="cmp"><div>${c.icon} ${c.name}</div>
        <div><div class="bar"><i style="--w:${you}%"></i></div><div class="bar sug"><i style="--w:${sg}%"></i></div></div>
        <div class="cmp-n">You ${you}%<br>Suggested ${sg}%</div></div>`}).join('')}
    <h3 style="margin-top:20px">🎓 Takeaways</h3>
    <ul class="tight">
      <li><b>Diagnose first.</b> Fix the root cause, not the loudest symptom.</li>
      <li><b>Match the response</b> to the crisis.</li>
      <li><b>Spend every credit</b> where it moves the numbers.</li>
      <li><b>Watch the risks:</b> privacy, fairness and staff buy-in.</li>
    </ul>
  </details>
  <div class="actions" style="justify-content:flex-start"><button class="btn primary" id="toPitch">← Back to pitch board</button></div>`;
}

function viewResults(){
  const code=encodeResult(S);
  main.innerHTML=`
  <div class="tabs" role="tablist">
    <button class="tab ${resView==='pitch'?'on':''}" data-v="pitch" role="tab">🎤 Pitch board</button>
    <button class="tab ${resView==='analysis'?'on':''}" data-v="analysis" role="tab">📊 Final analysis</button>
  </div>
  ${resView==='pitch'?pitchHTML():analysisHTML()}
  ${badgesHTML(S)}
  <section class="card"><h3>Result code for the volunteer</h3>
    <p class="muted">The volunteer panel uses this to calculate the final score. Your volunteer may already have it if both screens share one laptop.</p>
    <div class="code-box" id="code">${code}</div>
    <div class="actions"><button class="btn ghost" id="cp">Copy code</button><button class="btn ghost" onclick="window.print()">Print</button>
      <button class="btn dark" id="reset">New team</button></div></section>`;
  const sw=v=>{resView=v;render();window.scrollTo(0,0)};
  $$('.tab').forEach(b=>b.onclick=()=>sw(b.dataset.v));
  if($('#toAnalysis')) $('#toAnalysis').onclick=()=>sw('analysis');
  if($('#toPitch')) $('#toPitch').onclick=()=>sw('pitch');
  $('#cp').onclick=()=>copyText(code);
  $('#reset').onclick=async ()=>{
    if(!await owlAsk('Start a new team on this laptop? Make sure the volunteer has your result.'))return;
    localStorage.removeItem(KEY_STATE);S=null;resView='pitch';confettiShown=false;render();
  };
  if(resView==='analysis'&&!confettiShown&&evaluate(S).overall>=45){confettiShown=true;confetti()}
}

/* ---------- volunteer panel ---------- */
function viewAdmin(){
  if(!adminOK){
    main.innerHTML=`<section class="card" style="max-width:420px;margin:30px auto">
      <h2>Volunteer panel</h2><p class="muted">Enter the volunteer PIN.</p>
      <label class="field">PIN<input type="password" id="pin" autocomplete="off"></label>
      <div id="pinerr" class="banner warn" style="display:none">That PIN is not right. Check for extra spaces and try again.</div>
      <div class="actions"><button class="btn ghost" id="back">Back</button><button class="btn primary" id="in">Enter</button></div></section>`;
    $('#in').onclick=()=>{
      if($('#pin').value.trim()===ADMIN_PIN){adminOK=true;sessionStorage.setItem('abs_admin','1');render()}
      else{$('#pinerr').style.display='block';$('#pin').select()}
    };
    $('#pin').onkeydown=e=>{if(e.key==='Enter')$('#in').click()};
    $('#back').onclick=()=>{location.hash=''};
    return;
  }
  const list=loadResults();
  const ranked=rankResults(list);
  main.innerHTML=`
  <section class="card">
    <span class="eyebrow">Leaderboard</span>
    <h2>Automatic scoring</h2>
    ${ranked.length?`<div style="overflow-x:auto"><table class="admin-table">
      <tr><th>#</th><th>Team</th><th>Company</th>${CRITERIA.map(c=>`<th class="num">${c.label}</th>`).join('')}<th class="num">Total</th><th></th></tr>
      ${ranked.map(({r,ev},i)=>`<tr class="${i===0?'rank-1':''}">
        <td>${i+1}</td><td><b>${esc(r.p.team)}</b><br><small>${esc(rosterText(r.p))}</small><br>${badgeIcons(r.p)}</td><td>${esc(COMP[r.p.companyId].name)}</td>
        ${CRITERIA.map(c=>`<td class="num">${ev.parts[c.id]}</td>`).join('')}
        
        <td class="num"><b>${ev.total}</b></td>
        <td><button class="btn ghost small" data-del="${esc(r.key)}">✕</button></td></tr>`).join('')}
    </table></div>
    <p class="muted" style="margin-top:10px">Scores are calculated automatically by the simulator. Ties are broken by overall company health, then by speed.</p>
    <div class="actions"><button class="btn ghost" id="csv">Export CSV</button><a class="btn ghost" href="#board" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">📺 Open live board</a><button class="btn dark" id="win">🏆 Reveal winner</button></div>
    ${showWinner?`<div class="banner" style="font-size:1.2rem;margin-top:14px">🏆 Winner: <b>${esc(ranked[0].r.p.team)}</b> (${esc(COMP[ranked[0].r.p.companyId].name)}) with <b>${ranked[0].ev.total} / 100</b></div>`:''}`
    :'<p class="muted">No results yet. Results appear here automatically when a team submits on this laptop, or paste a result code below.</p>'}
  </section>
  ${ranked.length?`<section class="card"><h3>📝 Team submissions</h3>
    ${ranked.map(({r})=>{const co=COMP[r.p.companyId],o=optOf(r.p),s=sabOf(r.p);
      return `<details class="sub-block"><summary><b>${esc(r.p.team)}</b> · ${esc(co.name)} · Option ${o.id} · ${s.icon} ${s.title}</summary>
      <p><b>Players:</b> ${ROLES.map(x=>x.icon+' '+esc((r.p.roles||{})[x.id]||'-')).join(' · ')}<br><b>Diagnosis:</b> ${esc(co.roots.find(x=>x.id===r.p.diag.root).text)}<br>
      <b>Response:</b> ${esc(respOf(r.p).name)}<br>
      <b>Investment:</b> ${CATS.map(c=>`${c.name} ${r.p.alloc[c.id]}`).join(' · ')}</p>
      ${REASONS.map(q=>`<p><b>${q.label}</b><br>${((r.p.reasons||{})[q.id]||[]).map(id=>esc(q.opts.find(o=>o.id===id).text)).join('<br>')}</p>`).join('')}</details>`}).join('')}</section>`:''}
  <section class="card"><h3>How the score works (100 marks, all automatic)</h3>
    <ul class="tight">
      <li><b>Understanding (20):</b> root cause picked (12) + relevant clues found (8).</li>
      <li><b>AI solution (20):</b> how well the first solution fits that company's real problem.</li>
      <li><b>Financial (20):</b> credits used (7), value for money (6), spread across areas (7).</li>
      <li><b>Risks &amp; sabotage (20):</b> response fit (10), investment mix vs what the crisis needed (6), recovery (4).</li>
      <li><b>Strategy &amp; reasoning (20):</b> 6 tapped reasons, 2.5 each if true for their own choices (15) + company health (5).</li>
    </ul>
    <p class="muted">The spoken pitch is for fun and feedback. It is not marked, because an offline simulator cannot judge speech fairly.</p></section>
  <section class="card"><h3>Add a result code</h3>
    <textarea id="paste" placeholder="Paste the team's result code here"></textarea>
    <div class="actions"><button class="btn primary" id="add">Add to leaderboard</button></div></section>
  <section class="card"><h3>Quick reference</h3>
    <div class="grid two"><div><b>Company keys (give to teams)</b>
      <ul class="tight">${Object.values(COMP).map(c=>`<li>${c.icon} ${esc(c.name)}: <b>${c.key}</b> (or ${c.alt})</li>`).join('')}</ul>
      <p class="muted">You can also open the simulator with <code>?company=quickbite</code> added to the address.</p></div>
    <div><b>Sabotage cards (print these)</b>
      <ul class="tight">${SAB.map(s=>`<li>${s.icon} ${esc(s.title)}: code <b>${s.code}</b></li>`).join('')}</ul></div></div>
    <p class="muted">Volunteer PIN: ${ADMIN_PIN} (edit <code>ADMIN_PIN</code> in script.js). The PIN also lets you reveal a sabotage on a team's screen.</p></section>
  <section class="card"><h3>Housekeeping</h3>
    <div class="actions" style="justify-content:flex-start">
      <button class="btn ghost" id="rs">Reset team session on this laptop</button>
      <button class="btn danger" id="clr">Clear all saved results</button>
      <button class="btn ghost" id="out">Leave panel</button></div></section>`;

  $$('button[data-del]').forEach(b=>b.onclick=async ()=>{
    if(!await owlAsk('Remove this result?'))return;
    saveResults(loadResults().filter(x=>x.key!==b.dataset.del));render();
  });
  if($('#win'))$('#win').onclick=()=>{showWinner=true;render();confetti()};
  if($('#csv'))$('#csv').onclick=()=>{
    const rows=[['Rank','Team','Players','Company',...CRITERIA.map(c=>c.label),'Total','Overall health']];
    ranked.forEach(({r,ev},i)=>rows.push([i+1,r.p.team,rosterText(r.p),COMP[r.p.companyId].name,...CRITERIA.map(c=>ev.parts[c.id]),ev.total,ev.overall]));
    const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='ai-business-sabotage-results.csv';a.click();
  };
  $('#add').onclick=()=>{
    try{addResult(decodeResult($('#paste').value));showWinner=false;toast('Result added');render()}
    catch(e){toast('That code could not be read')}
  };
  $('#rs').onclick=async ()=>{if(await owlAsk('Reset the team session on this laptop?')){localStorage.removeItem(KEY_STATE);S=null;toast('Session reset')}};
  $('#clr').onclick=async ()=>{if(await owlAsk('Delete ALL saved results on this laptop?')){saveResults([]);showWinner=false;render()}};
  $('#out').onclick=()=>{adminOK=false;sessionStorage.removeItem('abs_admin');location.hash=''};
}

/* =====================================================================
   CHROME UPGRADE: advisor hint, sealed sabotage card, health gauge,
   coin wallet, badges, live leaderboard, sparkle trail
   ===================================================================== */

/* ---------- AI advisor hint (one per game, costs HINT_COST credits) ---------- */
function hintBar(stage){
  if(S.hint&&S.hint.stage!==stage) return `<div class="advisor used"><span class="adv-ico">🧠</span><div><b>AI advisor</b><small>Already used on your other decision.</small></div></div>`;
  if(S.hint) return `<div class="advisor used"><span class="adv-ico">🧠</span><div><b>AI advisor says</b><small>The option marked below is the weakest fit. Choose from the others.</small></div></div>`;
  return `<div class="advisor"><span class="adv-ico">🧠</span><div><b>Need a nudge?</b><small>Ask the AI advisor to point out the weakest option here. Costs ${HINT_COST} credits, once per game.</small></div>
    <button type="button" class="btn small" id="hintbtn">Ask advisor (−${HINT_COST})</button></div>`;
}
function hintBind(stage,opts){
  const h=S.hint&&S.hint.stage===stage?S.hint:null;
  if(h){const el=document.querySelector('.opt[data-id="'+h.id+'"]');
    if(el){el.classList.add('advised');el.insertAdjacentHTML('afterbegin','<span class="adv-flag">🧠 Advisor: weakest fit</span>')}}
  const b=$('#hintbtn');if(!b)return;
  b.onclick=async()=>{
    if(!await owlAsk(`Ask the AI advisor? It costs ${HINT_COST} credits and marks the weakest option on this screen. You can only ask once in the whole game.`))return;
    const w=opts.reduce((x,y)=>y.fit<x.fit?y:x);
    S.hint={stage,id:w.id};save();sfx('hint');render();
  };
}

/* ---------- sealed sabotage card ---------- */
function sealReveal(s,done){
  const o=document.createElement('div');o.className='seal-ov';
  o.innerHTML=`<div class="seal-wrap"><small class="seal-top">🔐 CLASSIFIED · FOR YOUR TEAM ONLY</small>
    <button type="button" class="seal-card" id="sealBtn" aria-label="Tap to break the seal">
      <span class="seal-face front"><span class="seal-wax">✦</span><b>SEALED</b><em>Tap to break the seal</em></span>
      <span class="seal-face back"><span class="seal-icon">${s.icon}</span><b>${esc(s.title)}</b><em>Incoming crisis!</em></span>
    </button></div>`;
  document.body.appendChild(o);sfx('ting');
  const btn=o.querySelector('#sealBtn');btn.focus();
  let used=false;
  btn.onclick=()=>{
    if(used)return;used=true;o.classList.add('open');sfx('ting');
    for(let i=0;i<14;i++){const k=document.createElement('i');k.className='seal-spk';k.textContent='✦';
      k.style.cssText=`--a:${i*(360/14)}deg;--d:${110+Math.random()*80}px;animation-delay:${Math.random()*.15}s`;btn.appendChild(k)}
    setTimeout(()=>{sfx('alarm');document.body.classList.add('shake')},450);
    setTimeout(()=>{document.body.classList.remove('shake');o.classList.add('out');setTimeout(()=>{o.remove();done()},350)},2100);
  };
}

/* ---------- health gauge + coin wallet ---------- */
let gaugeVal=null,wPrev=null,wPend=0;
function healthNow(){
  const sn=simulate(S);
  const k=['final','afterResp','afterSab','afterOpt','start'].find(x=>sn[x]);
  return avgInd(sn[k]);
}
function gaugeArc(a,b){ // value range a..b -> svg arc on a half dial
  const pt=v=>{const t=Math.PI*(1-v/100);return [60+48*Math.cos(t),62-48*Math.sin(t)].map(x=>x.toFixed(2))};
  const [x1,y1]=pt(a),[x2,y2]=pt(b);return `M${x1} ${y1} A48 48 0 0 1 ${x2} ${y2}`;
}
function ensureLive(){
  if(!$('#gauge')){
    const g=document.createElement('div');g.id='gauge';g.className='gauge';
    g.innerHTML=`<svg viewBox="0 0 120 76" aria-hidden="true"><defs><linearGradient id="gRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#cfc6f5"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#a99bd8"/></linearGradient></defs>
      <path d="${gaugeArc(0,100)}" fill="none" stroke="url(#gRim)" stroke-width="15" stroke-linecap="round"/>
      <path d="${gaugeArc(0,38)}" fill="none" stroke="#ff8fb3" stroke-width="9"/>
      <path d="${gaugeArc(38,66)}" fill="none" stroke="#ffd36b" stroke-width="9"/>
      <path d="${gaugeArc(66,100)}" fill="none" stroke="#6fe7bf" stroke-width="9"/>
      <g class="g-needle"><path d="M60 62 L57.5 60 L60 22 L62.5 60Z" fill="#1d1646"/><circle cx="60" cy="62" r="6" fill="url(#gRim)" stroke="#1d1646" stroke-width="2"/></g></svg>
      <div class="g-val"><b>--</b><small>COMPANY HEALTH</small></div>`;
    document.body.appendChild(g);
  }
  if(!$('#wallet')){
    const w=document.createElement('div');w.id='wallet';w.className='wallet';
    w.innerHTML='<span class="w-lab">🪙</span><div class="w-coins"></div><span class="w-num"></span>';
    const st=$('#steps');st.parentNode.insertBefore(w,st.nextSibling);
  }
}
function gaugeUpdate(){
  const g=$('#gauge');if(!g)return;
  const v=Math.round(healthNow());
  const needle=g.querySelector('.g-needle');
  needle.style.transform=`rotate(${-90+1.8*v}deg)`;
  const b=g.querySelector('.g-val b');b.textContent=v;
  g.classList.toggle('lo',v<38);g.classList.toggle('hi',v>=66);
  if(gaugeVal!==null&&v!==gaugeVal){const c=v<gaugeVal?'hit':'up';g.classList.remove('hit','up');void g.offsetWidth;g.classList.add(c)}
  gaugeVal=v;
}
function walletUpdate(){
  const w=$('#wallet');if(!w)return;
  let avail=availBudget(S),pend=wPend;
  const spent=CATS.reduce((a,c)=>a+(S.alloc?S.alloc[c.id]||0:0),0);
  if(S.stage===4)pend=spent;
  if(S.stage===5){avail-=spent;pend=0}
  if(avail<0)avail=0;
  const after=Math.max(0,avail-pend),n=Math.max(Math.ceil(TOTAL_BUDGET/10),Math.ceil(avail/10));
  let h='';
  for(let i=0;i<n;i++){
    let cls='gone';
    if(after>=(i+1)*10)cls='full';
    else if(after>i*10)cls='half';
    else if(avail>i*10)cls='ghost';
    if(wPrev!==null&&wPrev>=(i+1)*10&&avail<(i+1)*10)cls='full pop';
    h+=`<i class="coin ${cls}"></i>`;
  }
  w.querySelector('.w-coins').innerHTML=h;
  w.querySelector('.w-num').innerHTML=`<b>${avail}</b> credits`+(pend>0?` <em>→ ${after} after this</em>`:'');
  if(wPrev!==null&&avail<wPrev)sfx('coin');
  wPrev=avail;
}
function liveUI(){
  const hide=!S||location.hash==='#admin'||location.hash==='#board';
  ensureLive();
  $('#gauge').style.display=hide?'none':'';
  $('#wallet').style.display=hide?'none':'';
  if(hide){wPrev=null;gaugeVal=null;return}
  wPend=0;gaugeUpdate();walletUpdate();
}
document.addEventListener('click',e=>{
  const o=e.target.closest('.opt[data-id]');
  if(o&&S&&(S.stage===2||S.stage===3)){wPend=parseInt((o.querySelector('.cost')||{}).textContent)||0;walletUpdate()}
});
document.addEventListener('input',e=>{
  if(S&&S.stage===4&&e.target.matches&&e.target.matches('input[data-cat]')){walletUpdate();gaugeUpdate()}
});

/* ---------- badges (all automatic, from the same scoring) ---------- */
function badgeList(P){
  const ev=evaluate(P),d=ev.d,rsp=respOf(P),q=REASONS.find(x=>x.id==='risk');
  const riskOK=((P.reasons&&P.reasons.risk)||[]).filter(id=>{const o=q.opts.find(x=>x.id===id);return o&&o.t(d.X)}).length;
  const t=ev.time,p=ev.parts;
  return [
    {icon:'🔎',name:'Root Cause Hunter',desc:'Found the real cause of the AI failure',got:p.understand>=17},
    {icon:'💰',name:'Budget Ninja',desc:'Best value for money on both big choices',got:d.ceA>=.8&&d.ceB>=.8},
    {icon:'🛡',name:'Crisis Proof',desc:'Answered the sabotage well and recovered',got:!!rsp&&rsp.fit>=8&&d.rec>=.55},
    {icon:'🧐',name:'Risk Whisperer',desc:'Named both AI risks that really matter',got:riskOK>=2},
    {icon:'🧩',name:'Balanced Portfolio',desc:'No single area got more than 40% of the credits',got:d.maxShare<=.4&&ev.spent>0},
    {icon:'⚡',name:'Speed Demon',desc:'Finished in under 9 minutes',got:isFinite(t)&&t<=9*60000},
    {icon:'🚀',name:'Comeback Kid',desc:'Lifted company health by 20+ points',got:ev.overall-avgInd(ev.snaps.start)>=20},
    {icon:'🤝',name:'Well-Rounded Team',desc:'At least 12/20 in every category',got:Object.values(p).every(v=>v>=12)},
    {icon:'👑',name:'Legend',desc:'Scored 80 or more out of 100',got:ev.total>=80}
  ];
}
function badgeIcons(P){
  try{return badgeList(P).filter(b=>b.got).map(b=>`<span class="bmini" title="${esc(b.name)}">${b.icon}</span>`).join('')}catch(e){return ''}
}
function badgesHTML(P){
  let l;try{l=badgeList(P)}catch(e){return ''}
  const n=l.filter(b=>b.got).length;
  return `<section class="card badges"><h3>🎖 Badges <small>(${n} of ${l.length} earned)</small></h3>
    <div class="badge-grid">${l.map((b,i)=>`<div class="bdg ${b.got?'got':'lock'}" style="--i:${i}"><span class="bi">${b.got?b.icon:'🔒'}</span><b>${b.name}</b><small>${b.desc}</small></div>`).join('')}</div></section>`;
}

/* ---------- live leaderboard for a projector: open the page with #board ---------- */
let boardTimer=null,boardPrev={},boardSig='';
function renderHeaderBoard(){
  $('#hdr').innerHTML='<span class="chip">📺 Live leaderboard</span><a class="chip sound back" href="#" id="backGame">← Back to my game</a><button type="button" class="chip sound" id="fs">⛶ Fullscreen</button>';
  $('#steps').innerHTML='';
  $('#fs').onclick=()=>{const d=document.documentElement;(document.fullscreenElement?document.exitFullscreen():d.requestFullscreen&&d.requestFullscreen())};
}
function viewBoard(){
  main.innerHTML=`<section class="board">
    <div class="board-head"><span class="eyebrow">AI Career Carnival</span><h1 class="board-title">Live Leaderboard</h1><p class="muted">Byte the Code · Save the Company!</p></div>
    <div class="board-list" id="bl"></div>
    <p class="muted board-empty" id="bempty">Waiting for the first team to finish…</p>
    <details class="board-add"><summary>＋ Add a result code</summary><textarea id="bpaste" placeholder="Paste a team's result code here"></textarea>
      <button type="button" class="btn small" id="badd">Add to board</button></details>
  </section>`;
  $('#badd').onclick=()=>{try{addResult(decodeResult($('#bpaste').value));$('#bpaste').value='';toast('Added to the board!');boardRefresh()}catch(e){toast('That code could not be read')}};
  boardSig='';boardPrev={};boardRefresh(true);
  boardTimer=setInterval(boardRefresh,2500);
}
function boardRefresh(first){
  const box=$('#bl');if(!box)return;
  const ranked=rankResults(loadResults());
  const sig=JSON.stringify(ranked.map(x=>[x.r.key,x.ev.total]));
  if(sig===boardSig)return;boardSig=sig;
  const H=96;
  box.style.height=(ranked.length*H)+'px';
  $('#bempty').style.display=ranked.length?'none':'';
  const keep=new Set(ranked.map(x=>x.r.key));
  [...box.children].forEach(el=>{if(!keep.has(el.dataset.k)&&!el.classList.contains('gone')){el.classList.add('gone');setTimeout(()=>el.remove(),500)}});
  let changed=false;
  ranked.forEach(({r,ev},i)=>{
    let el=[...box.children].find(c=>c.dataset.k===r.key&&!c.classList.contains('gone'));
    const fresh=!el;
    if(fresh){el=document.createElement('div');el.dataset.k=r.key;el.style.transform=`translateY(${i*H}px)`;box.appendChild(el);changed=true}
    const co=COMP[r.p.companyId],pv=boardPrev[r.key];
    el.className='brow'+(i<3?' top'+(i+1):'')+(fresh&&!first?' new':'');
    el.innerHTML=`<div class="b-rank">${['🥇','🥈','🥉'][i]||'#'+(i+1)}</div>
      <div class="b-co" title="${esc(co.name)}">${co.icon}</div>
      <div class="b-name"><b>${esc(r.p.team)}</b><small>${esc(co.name)} · ${esc(rosterText(r.p))}</small><span>${badgeIcons(r.p)}</span></div>
      <div class="b-bars">${CRITERIA.map(c=>`<i title="${c.label}" style="--w:${Math.round(ev.parts[c.id]/20*100)}%"></i>`).join('')}</div>
      <div class="b-total"><b>${ev.total}</b><small>/ 100</small></div>`;
    if(pv!==undefined&&pv!==i){const up=i<pv;el.insertAdjacentHTML('beforeend',`<span class="b-delta ${up?'up':'down'}">${up?'▲':'▼'} ${Math.abs(pv-i)}</span>`);changed=true;
      setTimeout(()=>{const x=el.querySelector('.b-delta');if(x)x.remove()},5000)}
    boardPrev[r.key]=i;
    requestAnimationFrame(()=>{el.style.transform=`translateY(${i*H}px)`});
  });
  if(changed&&!first)sfx('ting');
}
window.addEventListener('storage',()=>{if(location.hash==='#board')boardRefresh()});

/* extra liquid-metal blobs for the background */
['l1','l2'].forEach(c=>{const d=document.createElement('div');d.className='liquid-blob '+c;d.setAttribute('aria-hidden','true');document.body.appendChild(d)});

/* ---------- boot ---------- */
S=load(KEY_STATE,null);
if(S&&(!COMP[S.companyId]||typeof S.stage!=='number'))S=null;
if(S&&!S.reasons)S.reasons={why:[],adapt:[],risk:[]};
if(S&&S.stage>=4&&!S.resp)S.stage=3;   // older saved sessions: pick a sabotage response first
render();