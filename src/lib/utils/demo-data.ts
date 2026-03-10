export const demoGrades = [
    { level: "Grade 8", slug: "grade-8", desc: "Senior Phase foundation" },
    { level: "Grade 9", slug: "grade-9", desc: "Key phase before subject choice" },
    { level: "Grade 10", slug: "grade-10", desc: "FET Phase: Subject specialization" },
    { level: "Grade 11", slug: "grade-11", desc: "Intensive exam preparation" },
    { level: "Grade 12", slug: "grade-12", desc: "Matric: Final year & NSC exams" }
];

export const demoSubjects = [
    { name: "Mathematics",       slug: "mathematics",       icon_name: "Calculator",       color_class: "bg-primary-cyan",   description: "Algebra, calculus, geometry & statistics" },
    { name: "Physical Sciences", slug: "physical-sciences", icon_name: "FlaskConical",     color_class: "bg-primary-orange", description: "Physics & Chemistry for Grades 10–12" },
    { name: "Life Sciences",     slug: "life-sciences",     icon_name: "Dna",              color_class: "bg-accent-lime",    description: "Biology, ecology & human physiology" },
    { name: "Accounting",        slug: "accounting",        icon_name: "BadgeDollarSign",  color_class: "bg-amber-500",      description: "Financial statements & bookkeeping" },
    { name: "Business Studies",  slug: "business-studies",  icon_name: "Briefcase",        color_class: "bg-accent-pink",    description: "Entrepreneurship & business environments" },
    { name: "English",           slug: "english",           icon_name: "Languages",        color_class: "bg-accent-purple",  description: "Language, literature & writing skills" },
    { name: "Geography",         slug: "geography",         icon_name: "Globe2",           color_class: "bg-cyan-500",       description: "Physical & human geography, mapping" },
    { name: "Social Sciences",   slug: "social-sciences",   icon_name: "History",          color_class: "bg-accent-red",     description: "History & Geography for Grades 8–9" }
];

export const demoResources = [
    { title: "Formula Sheets", slug: "formula-sheets", description: "Quick access to all essential formulas for Maths and Physics.", icon_name: "Zap", count_label: "25+ Sheets" },
    { title: "Study Guides",   slug: "study-guides",   description: "Comprehensive guides covering core concepts and exam tips.",   icon_name: "FileText", count_label: "40+ Guides" },
    { title: "Key Exam Tips",  slug: "key-exam-tips",  description: "Most repeated questions and strategies for tackling finals.",  icon_name: "Lightbulb", count_label: "100+ Tips" }
];

// ─── TOPICS PER SUBJECT ───────────────────────────────────────────────────────
export interface Topic {
    title: string;
    notes: string;
    grade: string;
    isNew?: boolean;
}

export const demoTopics: Record<string, Topic[]> = {
    "mathematics": [
        { grade: "Grade 12", title: "Algebra & Equations",           notes: "Quadratic equations, simultaneous equations, inequalities, nature of roots (discriminant)", isNew: true },
        { grade: "Grade 12", title: "Functions & Graphs",             notes: "Parabola, hyperbola, exponential & logarithmic functions. Transformation of graphs." },
        { grade: "Grade 12", title: "Calculus (Differential)",        notes: "Limits, derivatives using first principles, rules of differentiation, cubic function analysis." },
        { grade: "Grade 12", title: "Sequences & Series",             notes: "Arithmetic & geometric sequences, sigma notation, sum to infinity." },
        { grade: "Grade 12", title: "Finance, Growth & Decay",        notes: "Compound interest, effective annual rate, present value, future value, loan repayments." },
        { grade: "Grade 12", title: "Trigonometry",                   notes: "General solution, compound & double angle identities, 2D & 3D problems." },
        { grade: "Grade 12", title: "Euclidean Geometry – Circles",   notes: "Circle theorems: chord, tangent, cyclic quadrilateral, proportionality theorem." },
        { grade: "Grade 12", title: "Statistics",                     notes: "Regression lines, correlation coefficient, standard deviation, ogives." },
        { grade: "Grade 11", title: "Probability",                    notes: "Venn diagrams, tree diagrams, counting principles — combinations & permutations." },
        { grade: "Grade 10", title: "Number Systems",                 notes: "Real, rational, irrational numbers, surds, scientific notation, rounding." },
    ],
    "physical-sciences": [
        { grade: "Grade 12", title: "Newton's Laws of Motion",        notes: "Force diagrams, F=ma, friction, inclined planes, Atwood machine.", isNew: true },
        { grade: "Grade 12", title: "Momentum & Impulse",             notes: "Conservation of momentum, elastic/inelastic collisions, impulse-momentum theorem." },
        { grade: "Grade 12", title: "Work, Energy & Power",           notes: "Work-energy theorem, conservative forces, mechanical energy conservation." },
        { grade: "Grade 12", title: "Waves, Sound & Light",           notes: "Doppler effect, electromagnetic spectrum, photoelectric effect, 2D & 3D wavefronts." },
        { grade: "Grade 12", title: "Electricity & Magnetism",        notes: "Ohm's law, series/parallel circuits, emf & internal resistance, electromagnetism." },
        { grade: "Grade 12", title: "Chemical Equilibrium",           notes: "Le Chatelier's principle, Kc expression, calculating equilibrium concentrations." },
        { grade: "Grade 12", title: "Acids, Bases & Salts",           notes: "pH scale, Kw, acid-base reactions, hydrolysis, indicators." },
        { grade: "Grade 12", title: "Electrochemistry",               notes: "Galvanic & electrolytic cells, EMF, reduction potentials, Faraday's laws." },
        { grade: "Grade 11", title: "Vectors in 2D",                  notes: "Resultant vectors, triangle law, resolution of forces." },
        { grade: "Grade 10", title: "Introduction to Matter",         notes: "Atomic theory, periodic table, chemical bonding (ionic, covalent, metallic)." },
    ],
    "life-sciences": [
        { grade: "Grade 12", title: "DNA & RNA – Molecular Biology",  notes: "DNA replication, transcription, translation, genetic code, gene expression.", isNew: true },
        { grade: "Grade 12", title: "Meiosis & Genetics",             notes: "Meiosis I & II, Mendel's laws, monohybrid/dihybrid crosses, sex-linked traits." },
        { grade: "Grade 12", title: "Evolution & Natural Selection",   notes: "Darwin's theory, evidence for evolution, speciation, Neo-Darwinism." },
        { grade: "Grade 12", title: "Human Reproduction",             notes: "Male/female systems, menstrual cycle, fertilisation, pregnancy, contraception." },
        { grade: "Grade 11", title: "Photosynthesis",                  notes: "Light & dark reactions, chlorophyll, factors affecting rate of photosynthesis." },
        { grade: "Grade 11", title: "Respiration",                    notes: "Aerobic & anaerobic respiration, Krebs cycle, electron transport chain." },
        { grade: "Grade 11", title: "Gaseous Exchange",               notes: "Structure of lungs, alveoli, breathing mechanism, transport of O₂ and CO₂." },
        { grade: "Grade 11", title: "Nervous System",                 notes: "Neurons, nerve impulse, synapses, CNS & PNS, sense organs." },
        { grade: "Grade 10", title: "Cells – Unit of Life",           notes: "Prokaryotic vs eukaryotic cells, organelles, cell division (mitosis)." },
        { grade: "Grade 10", title: "Biosphere & Ecology",            notes: "Food webs, energy flow, nutrient cycles, population dynamics, human impact." },
    ],
    "accounting": [
        { grade: "Grade 12", title: "Companies – Financial Statements",notes: "Income statement, balance sheet, retained income, notes to AFS.", isNew: true },
        { grade: "Grade 12", title: "Cash Flow Statement",            notes: "Operating, investing & financing activities, reconciliation." },
        { grade: "Grade 12", title: "Interpretation of Financial Statements", notes: "Profitability, liquidity, solvency & efficiency ratios with commentary." },
        { grade: "Grade 12", title: "Audit & Internal Control",       notes: "Role of auditors, GAAP principles, internal controls, management reports." },
        { grade: "Grade 11", title: "Partnerships",                   notes: "Capital vs current accounts, goodwill, admission & retirement of partners." },
        { grade: "Grade 11", title: "VAT & Applicable Taxes",         notes: "VAT calculations, tax invoice, output & input tax, payroll deductions (PAYE, UIF)." },
        { grade: "Grade 10", title: "Bookkeeping to Trial Balance",   notes: "Journals, ledgers, T-accounts, trial balance preparation." },
        { grade: "Grade 10", title: "Debtors & Creditors",            notes: "Age analysis, reconciliation statements, settlement discounts." },
    ],
    "business-studies": [
        { grade: "Grade 12", title: "Business Environments",          notes: "PESTLE analysis, SWOT, micro/macro/market environments, stakeholders.", isNew: true },
        { grade: "Grade 12", title: "Business Functions",             notes: "General management, production, HR, marketing, purchasing, administration, finance." },
        { grade: "Grade 12", title: "Leadership & Management",        notes: "Management vs leadership, styles (autocratic, democratic, laissez-faire), theories." },
        { grade: "Grade 12", title: "Human Resources & Labour Law",   notes: "Employment contracts, LRA, BCEA, disciplinary procedures, collective bargaining." },
        { grade: "Grade 12", title: "Quality of Performance",        notes: "TQM, ISO standards, quality circles, benchmarking, lean production." },
        { grade: "Grade 11", title: "Entrepreneurship",              notes: "Characteristics of entrepreneurs, business plan, SMME, formal vs informal sector." },
        { grade: "Grade 10", title: "Forms of Ownership",            notes: "Sole trader, partnership, close corporation, company, cooperative." },
        { grade: "Grade 10", title: "Social Responsibility & Ethics", notes: "CSR, ethics in business, ethical behaviour, sustainability." },
    ],
    "english": [
        { grade: "Grade 12", title: "Comprehension",                  notes: "Reading strategies, inference, tone, purpose, audience, figurative language.", isNew: true },
        { grade: "Grade 12", title: "Essay Writing",                  notes: "Argumentative, discursive, reflective & narrative essays. Structure & planning." },
        { grade: "Grade 12", title: "Summary Writing",                notes: "Identifying key points, summarising in own words, adhering to word limits." },
        { grade: "Grade 12", title: "Literature – Poetry",            notes: "Tone, mood, imagery, metaphor, simile, irony, rhyme scheme analysis." },
        { grade: "Grade 12", title: "Literature – Novel & Drama",     notes: "Character analysis, themes, setting, plot structure, author's message." },
        { grade: "Grade 12", title: "Language Structures & Conventions", notes: "Grammar, vocabulary, punctuation, editing & proofreading." },
        { grade: "Grade 11", title: "Oral Communication",             notes: "Prepared speech, formal discussion, listening & responding, debate." },
        { grade: "Grade 10", title: "Visual Texts",                   notes: "Cartoons, advertisements, posters – meaning, audience, purpose." },
    ],
    "geography": [
        { grade: "Grade 12", title: "Climate & Weather",              notes: "Global air circulation, climatic regions, climate change, weather prediction.", isNew: true },
        { grade: "Grade 12", title: "Geomorphology",                  notes: "Rock types, weathering, fluvial/coastal/arid/glacial landforms & processes." },
        { grade: "Grade 12", title: "Development Geography",          notes: "HDI, GNI, development indicators, inequality, sustainable development goals." },
        { grade: "Grade 12", title: "Population Geography",           notes: "Population distribution, migration, urbanisation, demographic transition model." },
        { grade: "Grade 11", title: "Hydrosphere",                    notes: "Water cycle, drainage systems, rivers, flooding, water management in SA." },
        { grade: "Grade 11", title: "Settlement Geography",           notes: "Urban vs rural settlement, hierarchy, CBD, urban models, urban growth." },
        { grade: "Grade 10", title: "Map Work & Interpretation",      notes: "Topographic maps, cross-sections, bearings, scale, grid references." },
        { grade: "Grade 10", title: "Moist Continental Climate",      notes: "Characteristics, cause, distribution & vegetation of moist continental regions." },
    ],
    "social-sciences": [
        { grade: "Grade 9", title: "Democratic Principles in SA",    notes: "Constitution, Bill of Rights, checks & balances, role of the state.", isNew: true },
        { grade: "Grade 9", title: "World War I & II",               notes: "Causes, key events, consequences, role of SA, Treaty of Versailles, Holocaust." },
        { grade: "Grade 9", title: "Apartheid & Resistance",         notes: "Laws of apartheid, resistance movements, ANC, PAC, international pressure." },
        { grade: "Grade 9", title: "Climate & Vegetation: Africa",   notes: "African climate zones, biomes (tropical, desert, savanna), human adaptations." },
        { grade: "Grade 8", title: "The Colonial Period in SA",      notes: "Dutch & British colonisation, indigenous resistance, Battle of Blood River." },
        { grade: "Grade 8", title: "Environmental Issues",           notes: "Deforestation, desertification, water scarcity, pollution, conservation." },
        { grade: "Grade 8", title: "Mapping SA",                    notes: "SA provinces, capital cities, physical features, climate zones, biomes." },
    ],
};

// Fallback topics for any unknown subject
export const fallbackTopics: Topic[] = [
    { grade: "Grade 12", title: "Term 1 Study Notes", notes: "Comprehensive notes for Term 1. Focus on core concepts and past paper practice." },
    { grade: "Grade 12", title: "Term 2 Study Notes", notes: "Term 2 material: building on Term 1 concepts with increased complexity." },
    { grade: "Grade 11", title: "Key Concepts Overview", notes: "Summary of all key concepts with worked examples and practice exercises." },
    { grade: "Grade 10", title: "Introduction & Basics", notes: "Foundation topics establishing the groundwork for Years 11 and 12." },
];
