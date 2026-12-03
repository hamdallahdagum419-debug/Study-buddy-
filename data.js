// data.js - QUESTIONS + STUDY NOTES ONLY
// 8 Subjects: Biology, Chemistry, Physics, Maths, English, Economics, Government, CRS / IRS

let subjects = ['Biology','Chemistry','Physics','Maths','English','Economics','Government','CRS / IRS'];

let cats = {
  Science: ['Biology','Chemistry','Physics','Maths'],
  Arts: ['English','CRS / IRS','Government'],
  'Social Science': ['Economics','Government'],
  Commercial: ['Economics']
};

let defaultQ = {
Biology: [
{q:"What is the powerhouse of the cell?",o:["Nucleus","Mitochondria","Ribosome","Golgi body"],a:1,ex:"Mitochondria produces energy for the cell.",topic:"Cell"},
{q:"Photosynthesis occurs in which organelle?",o:["Mitochondria","Chloroplast","Nucleus","Vacuole"],a:1,ex:"Chloroplast contains chlorophyll.",topic:"Cell"},
{q:"How many legs does an insect have?",o:["4","6","8","10"],a:1,ex:"All insects have 6 legs.",topic:"Animals"},
{q:"Largest organ in the human body?",o:["Heart","Liver","Skin","Lung"],a:2,ex:"Skin is the largest organ.",topic:"Human Body"},
{q:"How many chromosomes in a human cell?",o:["23","46","92","12"],a:1,ex:"Humans have 46 chromosomes.",topic:"Genetics"},
{q:"Which blood cells carry oxygen?",o:["White cells","Platelets","Red cells","Plasma"],a:2,ex:"Red blood cells carry oxygen.",topic:"Human Body"},
{q:"The green pigment in plants is?",o:["Melanin","Chlorophyll","Haemoglobin","Carotene"],a:1,ex:"Chlorophyll makes plants green.",topic:"Plants"},
{q:"DNA is found in the?",o:["Nucleus","Mitochondria only","Ribosome","Cytoplasm only"],a:0,ex:"DNA is in the nucleus.",topic:"Genetics"},
{q:"Which organ filters blood?",o:["Liver","Kidney","Heart","Lung"],a:1,ex:"Kidney filters blood.",topic:"Human Body"},
{q:"Photosynthesis produces?",o:["Oxygen + Glucose","Carbon dioxide","Nitrogen","Hydrogen"],a:0,ex:"Plants produce glucose and oxygen.",topic:"Plants"}
],
Chemistry: [
{q:"What is H2O?",o:["Water","Salt","Oxygen","Acid"],a:0,ex:"H2O is water.",topic:"Basics"},
{q:"Symbol for Gold?",o:["Ag","Au","Gd","Go"],a:1,ex:"Au is Gold.",topic:"Elements"},
{q:"pH of a neutral solution?",o:["0","7","14","1"],a:1,ex:"Neutral pH is 7.",topic:"Acids & Bases"},
{q:"Which gas is used in balloons?",o:["Oxygen","Hydrogen","Helium","Nitrogen"],a:2,ex:"Helium is light and safe.",topic:"Gases"},
{q:"NaCl is?",o:["Water","Common Salt","Sugar","Acid"],a:1,ex:"NaCl is common salt.",topic:"Compounds"},
{q:"Atomic number of Carbon?",o:["6","12","8","4"],a:0,ex:"Carbon atomic number is 6.",topic:"Elements"},
{q:"Which is an acid?",o:["NaOH","HCl","NaCl","Water"],a:1,ex:"HCl is hydrochloric acid.",topic:"Acids & Bases"},
{q:"Oxidation means?",o:["Loss of oxygen","Gain of oxygen","Loss of electron","Gain of electron"],a:1,ex:"Oxidation is gain of oxygen.",topic:"Reactions"},
{q:"Formula for sulphuric acid?",o:["HCl","H2SO4","HNO3","NaOH"],a:1,ex:"H2SO4 is sulphuric acid.",topic:"Acids & Bases"},
{q:"Which metal is liquid at room temperature?",o:["Iron","Mercury","Copper","Aluminium"],a:1,ex:"Mercury is liquid metal.",topic:"Elements"}
],
Physics: [
{q:"Unit of Force?",o:["Joule","Newton","Watt","Volt"],a:1,ex:"Force is measured in Newton.",topic:"Mechanics"},
{q:"Speed of light?",o:["3 x 10^8 m/s","3 x 10^6 m/s","1500 m/s","340 m/s"],a:0,ex:"Light travels at 3 x 10^8 m/s.",topic:"Light"},
{q:"Unit of Power?",o:["Joule","Newton","Watt","Ohm"],a:2,ex:"Power is in Watt.",topic:"Electricity"},
{q:"Which colour bends most in prism?",o:["Red","Violet","Green","Yellow"],a:1,ex:"Violet bends most.",topic:"Light"},
{q:"Acceleration due to gravity?",o:["10 m/s2","9.8 m/s2","5 m/s2","20 m/s2"],a:1,ex:"g = 9.8 m/s2.",topic:"Mechanics"},
{q:"Ohm's Law is V = ?",o:["IR","I/R","R/I","I2R"],a:0,ex:"V = IR.",topic:"Electricity"},
{q:"Which is a vector?",o:["Speed","Distance","Velocity","Mass"],a:2,ex:"Velocity has direction.",topic:"Mechanics"},
{q:"Sound travels fastest in?",o:["Vacuum","Air","Water","Steel"],a:3,ex:"Sound fastest in solids.",topic:"Sound"},
{q:"Unit of Energy?",o:["Watt","Joule","Newton","Volt"],a:1,ex:"Energy in Joule.",topic:"Energy"},
{q:"A lens that converges light is?",o:["Concave","Convex","Plane","Diverging"],a:1,ex:"Convex lens converges.",topic:"Light"}
],
Maths: [
{q:"12 x 8 = ?",o:["96","84","108","88"],a:0,ex:"12 x 8 = 96.",topic:"Arithmetic"},
{q:"Square root of 144?",o:["11","12","14","16"],a:1,ex:"12 x 12 = 144.",topic:"Numbers"},
{q:"What is 25% of 200?",o:["25","50","75","100"],a:1,ex:"25% of 200 = 50.",topic:"Percentage"},
{q:"Solve: 2x + 4 = 10, x = ?",o:["2","3","4","6"],a:1,ex:"2x = 6, x = 3.",topic:"Algebra"},
{q:"Area of rectangle 5 by 4?",o:["9","20","18","40"],a:1,ex:"Area = 5 x 4 = 20.",topic:"Geometry"},
{q:"Next number: 2,4,8,16, ?",o:["20","24","32","30"],a:2,ex:"Multiply by 2.",topic:"Sequence"},
{q:"What is 3^2 + 4^2 ?",o:["25","12","7","49"],a:0,ex:"9 + 16 = 25.",topic:"Numbers"},
{q:"Mean of 2,4,6?",o:["3","4","5","6"],a:1,ex:"(2+4+6)/3 = 4.",topic:"Statistics"},
{q:"Angle in a triangle adds to?",o:["90°","180°","360°","270°"],a:1,ex:"Sum is 180°.",topic:"Geometry"},
{q:"Simplify: 10 - 3 x 2 = ?",o:["14","4","16","10"],a:1,ex:"BODMAS: 10 - 6 = 4.",topic:"Arithmetic"}
],
English: [
{q:"She ___ to school every day.",o:["go","goes","going","gone"],a:1,ex:"She goes - present tense.",topic:"Grammar"},
{q:"Synonym of Happy?",o:["Sad","Joyful","Angry","Tired"],a:1,ex:"Joyful means happy.",topic:"Vocabulary"},
{q:"Antonym of Brave?",o:["Bold","Coward","Strong","Kind"],a:1,ex:"Coward is opposite.",topic:"Vocabulary"},
{q:"Choose correct spelling:",o:["Recieve","Receive","Receve","Recive"],a:1,ex:"Receive - i before e.",topic:"Spelling"},
{q:"Plural of Child?",o:["Childs","Childrens","Children","Childes"],a:2,ex:"Children.",topic:"Grammar"},
{q:"He is ___ honest man.",o:["a","an","the","no article"],a:1,ex:"An honest - vowel sound.",topic:"Grammar"},
{q:"Past tense of Teach?",o:["Teached","Taught","Teaching","Teach"],a:1,ex:"Taught.",topic:"Grammar"},
{q:"Which is a noun?",o:["Quickly","Happiness","Run","Beautiful"],a:1,ex:"Happiness is a noun.",topic:"Grammar"},
{q:"They ___ playing now.",o:["is","are","am","was"],a:1,ex:"They are.",topic:"Grammar"},
{q:"Synonym of Begin?",o:["End","Start","Stop","Finish"],a:1,ex:"Begin = Start.",topic:"Vocabulary"}
],
Economics: [
{q:"What is demand?",o:["Willingness to buy","Supply","Price","Cost"],a:0,ex:"Demand is willingness to buy.",topic:"Demand"},
{q:"Currency of Nigeria?",o:["Dollar","Naira","Cedi","Rand"],a:1,ex:"Naira.",topic:"Money"},
{q:"When price rises, demand usually?",o:["Rises","Falls","Stays same","Doubles"],a:1,ex:"Demand falls.",topic:"Demand"},
{q:"Scarcity means?",o:["Unlimited resources","Limited resources","No wants","Free goods"],a:1,ex:"Resources are limited.",topic:"Basics"},
{q:"Who is called Father of Economics?",o:["Keynes","Adam Smith","Marx","Ricardo"],a:1,ex:"Adam Smith.",topic:"History"},
{q:"GDP means?",o:["Gross Domestic Product","General Domestic Price","Gross Daily Product","Great Domestic Product"],a:0,ex:"Gross Domestic Product.",topic:"National Income"},
{q:"Inflation means?",o:["Prices falling","Prices rising","No prices","Stable prices"],a:1,ex:"General rise in prices.",topic:"Inflation"},
{q:"A market with one seller is?",o:["Monopoly","Perfect","Oligopoly","Duopoly"],a:0,ex:"Monopoly = one seller.",topic:"Market"},
{q:"Needs are?",o:["Wants","Basic requirements","Luxuries","Gifts"],a:1,ex:"Basic requirements.",topic:"Basics"},
{q:"Opportunity cost is?",o:["Money spent","Next best alternative forgone","Profit","Loss"],a:1,ex:"Next best alternative.",topic:"Basics"}
],
Government: [
{q:"Nigeria gained independence in?",o:["1960","1963","1970","1959"],a:0,ex:"1st Oct 1960.",topic:"History"},
{q:"Democracy means?",o:["Rule by few","Rule by people","Rule by king","Rule by military"],a:1,ex:"Rule by the people.",topic:"Democracy"},
{q:"Nigeria's capital?",o:["Lagos","Abuja","Kano","Ibadan"],a:1,ex:"Abuja.",topic:"Nigeria"},
{q:"How many arms of government?",o:["2","3","4","5"],a:1,ex:"Executive, Legislature, Judiciary.",topic:"Government"},
{q:"First military coup in Nigeria was in?",o:["1966","1960","1970","1967"],a:0,ex:"Jan 1966.",topic:"History"},
{q:"A constitution is?",o:["A law book","Supreme law","A novel","A decree"],a:1,ex:"Supreme law of land.",topic:"Constitution"},
{q:"Bicameral means?",o:["One house","Two houses","Three houses","No house"],a:1,ex:"Two houses.",topic:"Legislature"},
{q:"Who heads the Executive?",o:["Chief Justice","President","Senate President","Speaker"],a:1,ex:"President.",topic:"Government"},
{q:"Vote is a?",o:["Duty","Right","Privilege","Gift"],a:1,ex:"Voting is a right.",topic:"Democracy"},
{q:"Federalism means?",o:["Power in one place","Power shared between centre and states","Military rule","Monarchy"],a:1,ex:"Power shared.",topic:"Federalism"}
],
'CRS / IRS': [
{q:"First book of the Bible?",o:["Exodus","Genesis","Psalms","Matthew"],a:1,ex:"Genesis.",topic:"Bible"},
{q:"Who built the Ark?",o:["Moses","Noah","Abraham","David"],a:1,ex:"Noah built the Ark.",topic:"Bible"},
{q:"How many disciples did Jesus have?",o:["10","12","11","7"],a:1,ex:"12 disciples.",topic:"Bible"},
{q:"Who was sold by his brothers?",o:["Joseph","Moses","David","Solomon"],a:0,ex:"Joseph.",topic:"Bible"},
{q:"David defeated?",o:["Saul","Goliath","Pharaoh","Herod"],a:1,ex:"David defeated Goliath.",topic:"Bible"},
{q:"The first miracle of Jesus?",o:["Healing blind","Water to wine","Raising Lazarus","Feeding 5000"],a:1,ex:"Water to wine.",topic:"Bible"},
{q:"Moses received the 10 Commandments on?",o:["Mount Sinai","Mount Zion","Mount Olive","Mount Carmel"],a:0,ex:"Mount Sinai.",topic:"Bible"},
{q:"Who denied Jesus 3 times?",o:["Judas","Peter","John","Thomas"],a:1,ex:"Peter.",topic:"Bible"},
{q:"Creation took how many days?",o:["6","7","5","10"],a:0,ex:"6 days, rested 7th.",topic:"Bible"},
{q:"Adam and Eve lived in?",o:["Egypt","Garden of Eden","Babylon","Canaan"],a:1,ex:"Garden of Eden.",topic:"Bible"}
]
};

let defaultStudyNotes = [
{cat:"Science",sub:"Biology",topic:"Cell - Powerhouse",text:"Mitochondria is the powerhouse. It produces energy (ATP) for the cell. Nucleus controls the cell."},
{cat:"Science",sub:"Chemistry",topic:"Acids & Bases",text:"pH 0-6 = Acid, pH 7 = Neutral, pH 8-14 = Base. HCl is acid, NaOH is base."},
{cat:"Science",sub:"Physics",topic:"Ohm's Law",text:"V = IR. V = Voltage, I = Current, R = Resistance. Power P = VI."},
{cat:"Science",sub:"Maths",topic:"BODMAS",text:"Brackets, Of, Division, Multiplication, Addition, Subtraction. Always follow this order."},
{cat:"Arts",sub:"English",topic:"Grammar - Concord",text:"Singular subject takes singular verb: She goes, He plays. Plural: They go, They play."},
{cat:"Social Science",sub:"Economics",topic:"Demand Law",text:"When price rises, quantity demanded falls. When price falls, quantity demanded rises."},
{cat:"Social Science",sub:"Government",topic:"Arms of Government",text:"1. Executive - President/Governor 2. Legislature - Senate/House 3. Judiciary - Courts."},
{cat:"Commercial",sub:"Economics",topic:"Opportunity Cost",text:"Opportunity cost is the next best alternative forgone when you make a choice."}
];

function getQ(){
  let s = JSON.parse(localStorage.getItem('prevailQs')||'null');
  return s || defaultQ;
}
function getStudy(){
  let saved = JSON.parse(localStorage.getItem('prevailStudy')||'null');
  if(saved && saved.length) return saved;
  return defaultStudyNotes;
}
function getMyNotes(){ return JSON.parse(localStorage.getItem('prevailMyNotes')||'[]'); }
