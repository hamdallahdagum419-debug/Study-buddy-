// data.js - QUESTIONS + STUDY NOTES ONLY
// PREVAIL ACADEMY - New Categories
// Science, Arts, Commercial, Languages, Technology, Vocational

let subjects = ['Biology','Chemistry','Physics','Agricultural Science','Mathematics','Further Mathematics','Literature','Government','CRS','IRS','History','French','Arabic','Accounting','Commerce','Economics','Marketing','English','Hausa','Igbo','Yoruba','Computer Studies','Technical Drawing','Electrical Work','Foods and Nutrition','Home Management','Fashion Design','Catering Craft','Cosmetology'];

let cats = {
  "Science": ["Biology","Chemistry","Physics","Agricultural Science","Mathematics","Further Mathematics"],
  "Arts": ["Literature","Government","CRS","IRS","History","French","Arabic"],
  "Commercial": ["Accounting","Commerce","Economics","Marketing"],
  "Languages": ["English","Hausa","Igbo","Yoruba","French","Arabic"],
  "Technology": ["Computer Studies","Technical Drawing","Electrical Work"],
  "Vocational": ["Foods and Nutrition","Home Management","Fashion Design","Catering Craft","Cosmetology"]
};

let defaultQ = {
Biology: [
{q:"The organelle responsible for production of energy in the cell is the",o:["Ribosome","Nucleus","Mitochondrion","Lysosome"],a:2,ex:"Mitochondrion produces energy (ATP).",topic:"Cell"},
{q:"The cell organelle that is responsible for protein synthesis is the",o:["Golgi body","Ribosome","Vacuole","Chloroplast"],a:1,ex:"Ribosome synthesizes protein.",topic:"Cell"},
{q:"The chemical formula for photosynthesis is",o:["6CO2 + 6H2O -> C6H12O6 + 6O2","C6H12O6 + 6O2 -> 6CO2 + 6H2O","CO2 + H2O -> C6H12O6","6CO2 + H2O -> C6H12O6 + O2"],a:0,ex:"Photosynthesis uses CO2 + water to make glucose + oxygen.",topic:"Nutrition"},
{q:"The site of photosynthesis in a plant cell is the",o:["Mitochondria","Chloroplast","Nucleus","Vacuole"],a:1,ex:"Chloroplast contains chlorophyll.",topic:"Nutrition"},
{q:"Which of the following is a monosaccharide?",o:["Sucrose","Lactose","Glucose","Starch"],a:2,ex:"Glucose is a simple sugar.",topic:"Nutrition"},
{q:"The enzyme that digests starch in the mouth is",o:["Pepsin","Lipase","Ptyalin","Trypsin"],a:2,ex:"Ptyalin (salivary amylase) digests starch.",topic:"Nutrition"},
{q:"The deficiency of Vitamin C causes",o:["Rickets","Scurvy","Beriberi","Night blindness"],a:1,ex:"Lack of Vitamin C causes scurvy.",topic:"Nutrition"},
{q:"The deficiency of iodine causes",o:["Anaemia","Goitre","Kwashiorkor","Pellagra"],a:1,ex:"Iodine deficiency causes goitre.",topic:"Nutrition"},
{q:"The organ in man that produces bile is the",o:["Pancreas","Spleen","Liver","Gall bladder"],a:2,ex:"Liver produces bile, gall bladder stores it.",topic:"Nutrition"},
{q:"The end product of protein digestion is",o:["Fatty acid","Glucose","Amino acid","Glycerol"],a:2,ex:"Proteins are digested to amino acids.",topic:"Nutrition"},
{q:"The blood vessel that carries oxygenated blood from the lungs to the heart is the",o:["Pulmonary artery","Pulmonary vein","Aorta","Vena cava"],a:1,ex:"Pulmonary vein carries oxygenated blood to heart.",topic:"Cell"},
{q:"The normal blood pressure of a healthy adult is approximately",o:["120/80 mmHg","140/90 mmHg","100/60 mmHg","180/120 mmHg"],a:0,ex:"Normal BP is about 120/80 mmHg.",topic:"Cell"},
{q:"The blood cells that help in clotting are",o:["Red blood cells","White blood cells","Platelets","Plasma cells"],a:2,ex:"Platelets help blood clotting.",topic:"Cell"},
{q:"The universal blood donor is",o:["O","AB","A","B"],a:0,ex:"Group O can donate to all.",topic:"Cell"},
{q:"The universal blood recipient is",o:["O","AB","A","B"],a:1,ex:"Group AB can receive from all.",topic:"Cell"},
{q:"The organ that filters blood and produces urine is the",o:["Liver","Kidney","Spleen","Bladder"],a:1,ex:"Kidney filters blood.",topic:"Cell"},
{q:"The structural and functional unit of the kidney is the",o:["Neuron","Nephron","Alveolus","Glomerulus"],a:1,ex:"Nephron is the unit of kidney.",topic:"Cell"},
{q:"The hormone that regulates blood sugar is",o:["Adrenaline","Insulin","Thyroxine","Testosterone"],a:1,ex:"Insulin lowers blood sugar.",topic:"Cell"},
{q:"Diabetes mellitus is caused by deficiency of",o:["Insulin","Adrenaline","Thyroxine","Glucagon"],a:0,ex:"Lack of insulin causes diabetes.",topic:"Cell"},
{q:"The hormone responsible for secondary sexual characteristics in males is",o:["Oestrogen","Progesterone","Testosterone","Prolactin"],a:2,ex:"Testosterone develops male features.",topic:"Reproduction"},
{q:"The part of the brain that controls balance and coordination is the",o:["Cerebrum","Cerebellum","Medulla","Hypothalamus"],a:1,ex:"Cerebellum controls balance.",topic:"Cell"},
{q:"The part of the eye that controls the amount of light entering is the",o:["Lens","Retina","Iris","Cornea"],a:2,ex:"Iris controls light entry.",topic:"Cell"},
{q:"The part of the eye where image is formed is the",o:["Retina","Lens","Cornea","Pupil"],a:0,ex:"Image forms on retina.",topic:"Cell"},
{q:"The organ for hearing and balance is the",o:["Nose","Ear","Tongue","Skin"],a:1,ex:"Ear is for hearing and balance.",topic:"Cell"},
{q:"The functional unit of the nervous system is the",o:["Nephron","Neuron","Axon","Dendrite"],a:1,ex:"Neuron is the unit of nervous system.",topic:"Cell"},
{q:"The gaseous exchange in the lungs takes place in the",o:["Bronchi","Alveoli","Trachea","Pleura"],a:1,ex:"Exchange happens in alveoli.",topic:"Cell"},
{q:"The breathing rate is controlled by the",o:["Cerebrum","Medulla oblongata","Cerebellum","Spinal cord"],a:1,ex:"Medulla controls breathing.",topic:"Cell"},
{q:"In humans, the number of chromosomes in a somatic cell is",o:["23","46","92","44"],a:1,ex:"Somatic cell has 46 chromosomes.",topic:"Genetics"},
{q:"The sex chromosomes in a normal female are",o:["XX","XY","XO","YY"],a:0,ex:"Female is XX.",topic:"Genetics"},
{q:"The sex chromosomes in a normal male are",o:["XX","XY","XO","YY"],a:1,ex:"Male is XY.",topic:"Genetics"},
{q:"The process by which a cell divides to produce two identical daughter cells is",o:["Meiosis","Mitosis","Binary fission","Budding"],a:1,ex:"Mitosis produces identical cells.",topic:"Genetics"},
{q:"Meiosis occurs in the",o:["Skin cells","Sex cells","Liver cells","Muscle cells"],a:1,ex:"Meiosis occurs in sex cells.",topic:"Genetics"},
{q:"The genotype of a person with sickle cell anaemia is",o:["AA","AS","SS","AO"],a:2,ex:"SS is sickle cell anaemia.",topic:"Genetics"},
{q:"A person with genotype AS is said to be",o:["Normal","Sickler","Carrier","Immune"],a:2,ex:"AS is a carrier.",topic:"Genetics"},
{q:"The cross between Rr and Rr will produce offspring with phenotypic ratio",o:["1:1","3:1","1:2:1","9:3:3:1"],a:1,ex:"Rr x Rr gives 3:1 phenotypic ratio.",topic:"Genetics"},
{q:"The observable physical characteristics of an organism is called",o:["Genotype","Phenotype","Allele","Gene"],a:1,ex:"Phenotype is observable traits.",topic:"Genetics"},
{q:"The genetic make-up of an organism is called",o:["Phenotype","Genotype","Allele","Locus"],a:1,ex:"Genotype is genetic make-up.",topic:"Genetics"},
{q:"A gene that is expressed only in homozygous condition is",o:["Dominant","Recessive","Codominant","Sex-linked"],a:1,ex:"Recessive shows only in homozygous.",topic:"Genetics"},
{q:"The study of heredity is called",o:["Ecology","Genetics","Evolution","Taxonomy"],a:1,ex:"Genetics is study of heredity.",topic:"Genetics"},
{q:"The organ in a flowering plant that produces pollen grains is the",o:["Ovary","Anther","Stigma","Style"],a:1,ex:"Anther produces pollen.",topic:"Reproduction"},
{q:"The female reproductive part of a flower is the",o:["Stamen","Carpel","Petal","Sepal"],a:1,ex:"Carpel is female part.",topic:"Reproduction"},
{q:"Pollination is the transfer of pollen grains from",o:["Anther to stigma","Anther to ovary","Stigma to anther","Ovary to stigma"],a:0,ex:"Pollination is anther to stigma.",topic:"Reproduction"},
{q:"Fertilization in flowering plants takes place in the",o:["Anther","Ovule","Stigma","Style"],a:1,ex:"Fertilization occurs in ovule.",topic:"Reproduction"},
{q:"The part of the seed that develops into a shoot is the",o:["Radicle","Plumule","Cotyledon","Testa"],a:1,ex:"Plumule becomes shoot.",topic:"Reproduction"},
{q:"The part of the seed that develops into a root is the",o:["Plumule","Radicle","Cotyledon","Endosperm"],a:1,ex:"Radicle becomes root.",topic:"Reproduction"},
{q:"The type of germination where the cotyledon remains below the soil is",o:["Epigeal","Hypogeal","Viviparous","Anaerobic"],a:1,ex:"Hypogeal germination keeps cotyledon below soil.",topic:"Reproduction"},
{q:"The male reproductive organ in mammals that produces sperm is the",o:["Penis","Testis","Ovary","Prostate"],a:1,ex:"Testis produces sperm.",topic:"Reproduction"},
{q:"The female reproductive organ that produces eggs is the",o:["Uterus","Ovary","Vagina","Fallopian tube"],a:1,ex:"Ovary produces eggs.",topic:"Reproduction"},
{q:"Fertilization in mammals normally takes place in the",o:["Uterus","Vagina","Fallopian tube","Ovary"],a:2,ex:"Fertilization occurs in fallopian tube.",topic:"Reproduction"},
{q:"Implantation takes place in the",o:["Ovary","Uterus","Fallopian tube","Cervix"],a:1,ex:"Implantation in uterus.",topic:"Reproduction"},
{q:"The organ that supplies food and oxygen to the foetus is the",o:["Placenta","Umbilical cord","Amnion","Chorion"],a:0,ex:"Placenta supplies foetus.",topic:"Reproduction"},
{q:"The gestation period in humans is approximately",o:["3 months","6 months","9 months","12 months"],a:2,ex:"Human gestation is about 9 months.",topic:"Reproduction"},
{q:"The first milk produced after childbirth is called",o:["Colostrum","Lactin","Prolactin","Oxytocin"],a:0,ex:"First milk is colostrum.",topic:"Reproduction"},
{q:"The vector of malaria is",o:["Housefly","Tsetse fly","Female Anopheles mosquito","Male Anopheles mosquito"],a:2,ex:"Female Anopheles transmits malaria.",topic:"Ecology"},
{q:"The causative organism of malaria is",o:["Bacteria","Virus","Plasmodium","Trypanosoma"],a:2,ex:"Plasmodium causes malaria.",topic:"Ecology"},
{q:"The vector of sleeping sickness is",o:["Mosquito","Tsetse fly","Housefly","Tick"],a:1,ex:"Tsetse fly transmits sleeping sickness.",topic:"Ecology"},
{q:"Cholera is caused by",o:["Virus","Bacteria","Fungi","Protozoa"],a:1,ex:"Cholera is bacterial.",topic:"Ecology"},
{q:"AIDS is caused by",o:["Bacteria","Virus","Fungi","Protozoa"],a:1,ex:"AIDS is caused by HIV virus.",topic:"Ecology"},
{q:"The disease caused by lack of protein in diet is",o:["Marasmus","Kwashiorkor","Rickets","Anaemia"],a:1,ex:"Kwashiorkor is protein deficiency.",topic:"Nutrition"},
{q:"The process by which plants lose water through the leaves is",o:["Transpiration","Photosynthesis","Respiration","Guttation"],a:0,ex:"Transpiration is water loss.",topic:"Ecology"},
{q:"The tissue that transports water in plants is the",o:["Phloem","Xylem","Cambium","Cortex"],a:1,ex:"Xylem transports water.",topic:"Nutrition"},
{q:"The tissue that transports food in plants is the",o:["Xylem","Phloem","Cambium","Epidermis"],a:1,ex:"Phloem transports food.",topic:"Nutrition"},
{q:"The opening in the leaf for gaseous exchange is the",o:["Lenticel","Stoma","Cuticle","Guard cell"],a:1,ex:"Stoma is opening for exchange.",topic:"Nutrition"},
{q:"The green pigment in plants is called",o:["Haemoglobin","Chlorophyll","Melanin","Carotene"],a:1,ex:"Chlorophyll is green pigment.",topic:"Nutrition"},
{q:"The process by which green plants manufacture food is",o:["Respiration","Photosynthesis","Chemosynthesis","Fermentation"],a:1,ex:"Photosynthesis makes food.",topic:"Nutrition"},
{q:"The organ for movement in Amoeba is the",o:["Cilia","Flagella","Pseudopodia","Tentacles"],a:2,ex:"Amoeba moves with pseudopodia.",topic:"Cell"},
{q:"The organ for movement in Paramecium is",o:["Pseudopodia","Cilia","Flagella","Foot"],a:1,ex:"Paramecium moves with cilia.",topic:"Cell"},
{q:"The organ for movement in Euglena is",o:["Cilia","Flagella","Pseudopodia","Pellicle"],a:1,ex:"Euglena moves with flagella.",topic:"Cell"},
{q:"The kingdom that includes bacteria is",o:["Plantae","Animalia","Monera","Fungi"],a:2,ex:"Bacteria are in Monera.",topic:"Evolution"},
{q:"Fungi reproduce mainly by",o:["Seeds","Spores","Flowers","Conjugation"],a:1,ex:"Fungi reproduce by spores.",topic:"Evolution"},
{q:"The association between algae and fungi is called",o:["Symbiosis","Lichen","Parasitism","Commensalism"],a:1,ex:"Algae + fungi = lichen.",topic:"Ecology"},
{q:"The association where one organism benefits and the other is harmed is",o:["Mutualism","Commensalism","Parasitism","Symbiosis"],a:2,ex:"Parasitism harms host.",topic:"Ecology"},
{q:"The association where both organisms benefit is",o:["Parasitism","Mutualism","Commensalism","Predation"],a:1,ex:"Mutualism benefits both.",topic:"Ecology"},
{q:"A food chain always starts with a",o:["Consumer","Decomposer","Producer","Predator"],a:2,ex:"Food chain starts with producer.",topic:"Ecology"},
{q:"The trophic level of man in a food chain grass -> goat -> man is",o:["First","Second","Third","Fourth"],a:2,ex:"Man is third trophic level.",topic:"Ecology"},
{q:"The pyramid of energy in an ecosystem is always",o:["Inverted","Upright","Horizontal","Circular"],a:1,ex:"Energy pyramid is always upright.",topic:"Ecology"},
{q:"The main source of energy in an ecosystem is the",o:["Moon","Sun","Soil","Water"],a:1,ex:"Sun is main energy source.",topic:"Ecology"},
{q:"The process of breaking down dead organisms is carried out by",o:["Producers","Consumers","Decomposers","Predators"],a:2,ex:"Decomposers break down dead matter.",topic:"Ecology"},
{q:"The term for all the living organisms in a habitat is",o:["Population","Community","Ecosystem","Biosphere"],a:1,ex:"Community is all organisms in habitat.",topic:"Ecology"},
{q:"The place where an organism lives is called its",o:["Niche","Habitat","Ecosystem","Biome"],a:1,ex:"Habitat is where organism lives.",topic:"Ecology"},
{q:"The role of an organism in its habitat is called its",o:["Habitat","Niche","Population","Community"],a:1,ex:"Niche is role in habitat.",topic:"Ecology"},
{q:"The gradual change in a community over time is called",o:["Succession","Evolution","Adaptation","Competition"],a:0,ex:"Succession is gradual change.",topic:"Ecology"},
{q:"The theory of evolution by natural selection was proposed by",o:["Lamarck","Darwin","Mendel","Wallace"],a:1,ex:"Darwin proposed natural selection.",topic:"Evolution"},
{q:"The theory of use and disuse was proposed by",o:["Darwin","Lamarck","Mendel","de Vries"],a:1,ex:"Lamarck proposed use and disuse.",topic:"Evolution"},
{q:"The vestigial organ in humans is the",o:["Heart","Appendix","Liver","Kidney"],a:1,ex:"Appendix is vestigial.",topic:"Evolution"},
{q:"The evidence of evolution from fossils is called",o:["Comparative anatomy","Embryology","Palaeontology","Biogeography"],a:2,ex:"Palaeontology studies fossils.",topic:"Evolution"},
{q:"The process by which organisms become better suited to their environment is",o:["Adaptation","Variation","Mutation","Selection"],a:0,ex:"Adaptation is becoming suited.",topic:"Evolution"},
{q:"A sudden change in the gene of an organism is called",o:["Variation","Mutation","Adaptation","Recombination"],a:1,ex:"Mutation is sudden gene change.",topic:"Evolution"},
{q:"The scientist who is the father of genetics is",o:["Darwin","Mendel","Lamarck","Watson"],a:1,ex:"Mendel is father of genetics.",topic:"Genetics"},
{q:"Mendel used which plant for his experiments?",o:["Maize","Garden pea","Mango","Bean"],a:1,ex:"Mendel used garden pea.",topic:"Genetics"},
{q:"The blood group of a person is determined by the",o:["Plasma","Antigen on red blood cells","White blood cells","Platelets"],a:1,ex:"Antigen on RBC determines blood group.",topic:"Cell"},
{q:"The hormone that controls the development of the corpus luteum is",o:["FSH","LH","Oestrogen","Progesterone"],a:1,ex:"LH controls corpus luteum.",topic:"Reproduction"},
{q:"The part of the mammalian skin that produces sweat is the",o:["Sebaceous gland","Sweat gland","Hair follicle","Dermis"],a:1,ex:"Sweat gland produces sweat.",topic:"Cell"},
{q:"The excretory product of the kidney is",o:["Urea","Sweat","Carbon dioxide","Faeces"],a:0,ex:"Kidney excretes urea.",topic:"Cell"},
{q:"The excretory product of the lungs is",o:["Urea","Carbon dioxide","Sweat","Water"],a:1,ex:"Lungs excrete CO2.",topic:"Cell"},
{q:"The organ that helps in maintaining body temperature is the",o:["Liver","Skin","Kidney","Lung"],a:1,ex:"Skin regulates temperature.",topic:"Cell"},
{q:"The movement of molecules from high to low concentration is called",o:["Osmosis","Diffusion","Active transport","Plasmolysis"],a:1,ex:"Diffusion is high to low concentration.",topic:"Cell"},
{q:"The movement of water molecules across a semi-permeable membrane is called",o:["Diffusion","Osmosis","Active transport","Plasmolysis"],a:1,ex:"Osmosis is water movement.",topic:"Cell"},
{q:"When a red blood cell is placed in distilled water, it will",o:["Shrink","Burst","Remain same","Crenate"],a:1,ex:"Water enters and cell bursts.",topic:"Cell"},
{q:"The test for starch is",o:["Benedict's test","Iodine test","Biuret test","Fehling's test"],a:1,ex:"Iodine test is for starch.",topic:"Nutrition"}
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
Mathematics: [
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
CRS: [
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
],
IRS: [
{q:"The first Surah of the Quran is?",o:["Al-Baqarah","Al-Fatiha","Yasin","Al-Ikhlas"],a:1,ex:"Al-Fatiha is the first Surah.",topic:"Quran"},
{q:"How many pillars of Islam are there?",o:["4","5","6","7"],a:1,ex:"There are 5 pillars of Islam.",topic:"Pillars"},
{q:"The first prophet in Islam is?",o:["Adam","Moses","Abraham","Muhammad"],a:0,ex:"Adam is the first prophet.",topic:"Prophets"},
{q:"The holy month of fasting is?",o:["Shawwal","Ramadan","Muharram","Dhul-Hijjah"],a:1,ex:"Ramadan is the month of fasting.",topic:"Fasting"},
{q:"The Quran was revealed to which prophet?",o:["Moses","Jesus","Muhammad","Abraham"],a:2,ex:"The Quran was revealed to Prophet Muhammad.",topic:"Quran"}
]
};

let defaultStudyNotes = [
  // ================= SCIENCE =================
  {cat:"Science",sub:"Biology",topic:"The Cell",text:`1. Meaning of a Cell

A cell is the smallest structural and functional unit of life. This means that all living organisms are made up of cells, and cells carry out the basic activities needed to keep organisms alive.

Some organisms consist of only one cell, while others are made up of millions or billions of cells.

Examples:
- Unicellular organisms: Amoeba, bacteria and Paramecium.
- Multicellular organisms: Humans, goats, trees and fish.

2. Types of Cells

There are two major types of cells based on their structure:
- Prokaryotic cells: These cells do not have a true nucleus. Their genetic material is found freely in the cytoplasm. Example: Bacteria.
- Eukaryotic cells: These cells have a well-defined nucleus surrounded by a nuclear membrane. Examples: Plant and animal cells.

3. Structure and Functions of Cell Parts

The cell contains different structures called organelles. Each organelle performs a particular function.
1. Cell membrane: Controls the movement of substances into and out of the cell.
2. Cytoplasm: A jelly-like substance where most chemical activities of the cell take place.
3. Nucleus: Controls the activities of the cell and contains genetic information (DNA).
4. Mitochondria: Produces energy through cellular respiration. It is known as the powerhouse of the cell.
5. Vacuole: Stores water, food and waste materials.
6. Cell wall: A rigid outer covering that supports and protects plant cells.
7. Chloroplast: Contains chlorophyll, which absorbs sunlight for photosynthesis.

4. Differences Between Plant and Animal Cells

Plant cells:
- Have a cell wall.
- Contain chloroplasts in photosynthetic cells.
- Usually have a large permanent vacuole.
- Often have a regular shape.

Animal cells:
- Do not have a cell wall.
- Do not have chloroplasts.
- Usually have small temporary vacuoles or none.
- Often have irregular or rounded shapes.

5. Importance of Cells

Cells are important because they:
- Carry out respiration to release energy.
- Help organisms grow and develop.
- Remove waste products.
- Reproduce to form new cells.
- Perform specialised functions in living organisms.

Example

A human being is made up of millions of cells. Muscle cells help the body move, while red blood cells transport oxygen around the body.

Quick Question
1. What is a cell?
2. State three differences between plant and animal cells.
3. Which organelle is known as the powerhouse of the cell?
4. What is the function of the nucleus?`},
  {cat:"Science",sub:"Biology",topic:"Cell - Powerhouse",text:"Mitochondria is the powerhouse. It produces energy (ATP) for the cell. Nucleus controls the cell."},
  // PASTE NEW BIOLOGY NOTE HERE
  {cat:"Science",sub:"Chemistry",topic:"Acids & Bases",text:"pH 0-6 = Acid, pH 7 = Neutral, pH 8-14 = Base. HCl is acid, NaOH is base."},
  // PASTE NEW CHEMISTRY NOTE HERE
  {cat:"Science",sub:"Physics",topic:"Ohm's Law",text:"V = IR. V = Voltage, I = Current, R = Resistance. Power P = VI."},
  // PASTE NEW PHYSICS NOTE HERE
  {cat:"Science",sub:"Agricultural Science",topic:"Introduction",text:"Agricultural Science is the study of farming, crops, animals and soil management."},
  // PASTE NEW AGRICULTURAL SCIENCE NOTE HERE
  {cat:"Science",sub:"Mathematics",topic:"BODMAS",text:"Brackets, Of, Division, Multiplication, Addition, Subtraction. Always follow this order."},
  // PASTE NEW MATHEMATICS NOTE HERE
  // PASTE NEW FURTHER MATHEMATICS NOTE HERE

  // ================= ARTS =================
  // PASTE NEW LITERATURE NOTE HERE
  {cat:"Arts",sub:"Government",topic:"Arms of Government",text:"1. Executive - President/Governor 2. Legislature - Senate/House 3. Judiciary - Courts."},
  // PASTE NEW GOVERNMENT NOTE HERE
  // PASTE NEW CRS NOTE HERE
  // PASTE NEW IRS NOTE HERE
  // PASTE NEW HISTORY NOTE HERE
  // PASTE NEW FRENCH (ARTS) NOTE HERE
  // PASTE NEW ARABIC (ARTS) NOTE HERE

  // ================= COMMERCIAL =================
  // PASTE NEW ACCOUNTING NOTE HERE
  // PASTE NEW COMMERCE NOTE HERE
  {cat:"Commercial",sub:"Economics",topic:"Demand Law",text:"When price rises, quantity demanded falls. When price falls, quantity demanded rises."},
  {cat:"Commercial",sub:"Economics",topic:"Opportunity Cost",text:"Opportunity cost is the next best alternative forgone when you make a choice."},
  // PASTE NEW ECONOMICS NOTE HERE
  // PASTE NEW MARKETING NOTE HERE

  // ================= LANGUAGES =================
  {cat:"Languages",sub:"English",topic:"Grammar - Concord",text:"Singular subject takes singular verb: She goes, He plays. Plural: They go, They play."},
  // PASTE NEW ENGLISH NOTE HERE
  // PASTE NEW HAUSA NOTE HERE
  // PASTE NEW IGBO NOTE HERE
  // PASTE NEW YORUBA NOTE HERE
  // PASTE NEW FRENCH (LANGUAGES) NOTE HERE
  // PASTE NEW ARABIC (LANGUAGES) NOTE HERE

  // ================= TECHNOLOGY =================
  // PASTE NEW COMPUTER STUDIES NOTE HERE
  // PASTE NEW TECHNICAL DRAWING NOTE HERE
  // PASTE NEW ELECTRICAL WORK NOTE HERE

  // ================= VOCATIONAL =================
  // PASTE NEW FOODS AND NUTRITION NOTE HERE
  // PASTE NEW HOME MANAGEMENT NOTE HERE
  // PASTE NEW FASHION DESIGN NOTE HERE
  // PASTE NEW CATERING CRAFT NOTE HERE
  // PASTE NEW COSMETOLOGY NOTE HERE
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
