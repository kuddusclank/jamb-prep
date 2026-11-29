import rawStudyData from "./study-data.json";

// Auto-generated bridge mapping study topics to active question bank practice topics
export interface StudyPracticeTopicTarget {
  practiceSlug: string;
  practiceTitle: string;
  questionCount: number;
}

export const STUDY_TO_PRACTICE_MAP: Record<string, Record<string, StudyPracticeTopicTarget>> = {
  "ENG": {
    "reading-comprehension-mastery": {
      "practiceSlug": "reading-comprehension",
      "practiceTitle": "Reading Comprehension",
      "questionCount": 73
    },
    "the-cloze-passage": {
      "practiceSlug": "lexis-and-structure",
      "practiceTitle": "Lexis and Structure (The Cloze Passage)",
      "questionCount": 122
    },
    "the-prescribed-reading-text": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "synonyms": {
      "practiceSlug": "synonyms",
      "practiceTitle": "Synonyms",
      "questionCount": 102
    },
    "antonyms": {
      "practiceSlug": "antonyms",
      "practiceTitle": "Antonyms",
      "questionCount": 97
    },
    "sentence-interpretation-and-idioms": {
      "practiceSlug": "sentence-interpretation",
      "practiceTitle": "Sentence Interpretation & Idioms",
      "questionCount": 24
    },
    "lexical-and-grammatical-concord": {
      "practiceSlug": "lexis-and-structure",
      "practiceTitle": "Lexis and Structure (Concord & Agreement)",
      "questionCount": 122
    },
    "tenses-aspects-and-mood": {
      "practiceSlug": "lexis-and-structure",
      "practiceTitle": "Lexis and Structure (Tenses & Mood)",
      "questionCount": 122
    },
    "prepositions-phrasal-verbs-and-collocations": {
      "practiceSlug": "prepositions-and-phrasal-verbs",
      "practiceTitle": "Prepositions and Phrasal Verbs",
      "questionCount": 2
    },
    "clauses-and-sentence-architecture": {
      "practiceSlug": "lexis-and-structure",
      "practiceTitle": "Lexis and Structure (Clauses & Syntax)",
      "questionCount": 122
    },
    "punctuation-capitalization-and-spelling": {
      "practiceSlug": "lexis-and-structure",
      "practiceTitle": "Lexis and Structure (Punctuation & Spelling)",
      "questionCount": 122
    },
    "vowel-sounds": {
      "practiceSlug": "vowel-sounds",
      "practiceTitle": "Vowel Sounds",
      "questionCount": 26
    },
    "consonant-sounds-and-silent-letters": {
      "practiceSlug": "consonant-sounds",
      "practiceTitle": "Consonant Sounds & Silent Letters",
      "questionCount": 17
    },
    "rhymes-and-homophones": {
      "practiceSlug": "rhyme-schemes-and-rhymes",
      "practiceTitle": "Rhyme Schemes, Rhymes & Homophones",
      "questionCount": 4
    },
    "word-stress": {
      "practiceSlug": "stress-patterns",
      "practiceTitle": "Stress Patterns (Word Stress)",
      "questionCount": 46
    },
    "emphatic-stress-and-intonation": {
      "practiceSlug": "stress-patterns",
      "practiceTitle": "Stress Patterns (Emphatic Stress)",
      "questionCount": 46
    },
    "the-anatomy-of-a-jamb-passage": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "strategic-step-by-step-technique-for-candidates": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "decoding-author-s-tone-attitude": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "what-is-a-cloze-test": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "golden-rules-for-solving-the-cloze-test": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "core-examination-requirements-10-questions": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "what-candidates-must-master-for-the-prescribed-novel": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "core-concept": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "high-frequency-jamb-synonyms-list": {
      "practiceSlug": "synonyms",
      "practiceTitle": "Synonyms",
      "questionCount": 102
    },
    "candidate-trap-alert-the-synonym-distractor": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "key-high-frequency-antonyms-pairs-in-utme": {
      "practiceSlug": "antonyms",
      "practiceTitle": "Antonyms",
      "questionCount": 97
    },
    "types-of-sentence-interpretation-questions": {
      "practiceSlug": "sentence-interpretation",
      "practiceTitle": "Sentence Interpretation",
      "questionCount": 15
    },
    "essential-idioms-figurative-expressions-for-utme": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "modals-and-conditionals-in-sentence-interpretation": {
      "practiceSlug": "sentence-interpretation",
      "practiceTitle": "Sentence Interpretation",
      "questionCount": 15
    },
    "what-is-concord": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-12-mandatory-rules-of-concord-for-utme": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-sequence-of-tenses": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-subjunctive-mood-crucial-utme-trap": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "past-subjunctive-unreal-conditions-wishes": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "tricky-dependent-prepositions": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "redundancy-traps-in-preposition-usage-words-used-without-prepositions": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "high-frequency-phrasal-verbs-in-utme": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "grammatical-hierarchy": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "identifying-grammatical-names-and-functions": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "punctuation-marks": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-25-most-frequently-misspelled-words-in-utme": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-12-pure-vowels-monophthongs": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-8-diphthongs-gliding-vowels": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "high-frequency-vowel-sound-pairs-in-utme": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "classification-by-voicing": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "tricky-consonant-identifications": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-silent-consonants-catalogue-guaranteed-utme-questions": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "rhyme-patterns": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "homophones": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "noun-verb-stress-shift-disyllabic-words": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "suffix-rules-governing-word-stress": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "how-emphatic-stress-is-tested-in-jamb": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    },
    "the-golden-inversion-law-for-emphatic-stress": {
      "practiceSlug": "prescribed-prose-novel",
      "practiceTitle": "Prescribed Prose Novel (The Lekki Headmaster)",
      "questionCount": 146
    }
  },
  "MTH": {
    "fractions-decimals-and-approximations": {
      "practiceSlug": "fractions-decimals-and-approximations",
      "practiceTitle": "Fractions, Decimals and Approximations",
      "questionCount": 44
    },
    "number-bases": {
      "practiceSlug": "number-bases",
      "practiceTitle": "Number Bases",
      "questionCount": 11
    },
    "modular-arithmetic": {
      "practiceSlug": "arithmetic-and-geometric-progressions",
      "practiceTitle": "Arithmetic and Geometric Progressions",
      "questionCount": 20
    },
    "indices-logarithms-and-surds": {
      "practiceSlug": "surds",
      "practiceTitle": "Surds",
      "questionCount": 15
    },
    "sets-and-venn-diagrams": {
      "practiceSlug": "sets",
      "practiceTitle": "Sets",
      "questionCount": 10
    },
    "polynomials-remainder-factor-theorems": {
      "practiceSlug": "polynomials",
      "practiceTitle": "Polynomials",
      "questionCount": 49
    },
    "quadratic-equations-inequalities": {
      "practiceSlug": "inequalities",
      "practiceTitle": "Inequalities",
      "questionCount": 16
    },
    "variation": {
      "practiceSlug": "variation",
      "practiceTitle": "Variation",
      "questionCount": 11
    },
    "progressions-ap-and-gp": {
      "practiceSlug": "arithmetic-and-geometric-progressions",
      "practiceTitle": "Arithmetic and Geometric Progressions",
      "questionCount": 20
    },
    "binary-operations": {
      "practiceSlug": "binary-operations",
      "practiceTitle": "Binary Operations",
      "questionCount": 7
    },
    "matrices-and-determinants": {
      "practiceSlug": "matrices-and-determinants",
      "practiceTitle": "Matrices and Determinants",
      "questionCount": 13
    },
    "euclidean-plane-geometry-circle-theorems": {
      "practiceSlug": "coordinate-geometry",
      "practiceTitle": "Coordinate Geometry",
      "questionCount": 30
    },
    "mensuration-of-plane-and-solid-shapes": {
      "practiceSlug": "trigonometry",
      "practiceTitle": "Trigonometry",
      "questionCount": 63
    },
    "coordinate-geometry": {
      "practiceSlug": "coordinate-geometry",
      "practiceTitle": "Coordinate Geometry",
      "questionCount": 30
    },
    "trigonometry-and-bearings": {
      "practiceSlug": "trigonometry",
      "practiceTitle": "Trigonometry",
      "questionCount": 63
    },
    "differentiation": {
      "practiceSlug": "calculus-differentiation",
      "practiceTitle": "Calculus & Differentiation",
      "questionCount": 28
    },
    "integration": {
      "practiceSlug": "integration",
      "practiceTitle": "Integration",
      "questionCount": 23
    },
    "measures-of-central-tendency-dispersion": {
      "practiceSlug": "statistics-and-measures-of-dispersion",
      "practiceTitle": "Statistics and Measures of Dispersion",
      "questionCount": 27
    },
    "permutations-combinations-probability": {
      "practiceSlug": "probability",
      "practiceTitle": "Probability",
      "questionCount": 16
    }
  },
  "PHY": {
    "units-dimensions-and-vectors": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "linear-kinematics-projectile-motion": {
      "practiceSlug": "linear-motion-and-kinematics",
      "practiceTitle": "Linear Motion and Kinematics",
      "questionCount": 13
    },
    "newton-s-laws-of-motion-momentum-and-impulse": {
      "practiceSlug": "newton-s-laws-of-motion",
      "practiceTitle": "Newton's Laws of Motion",
      "questionCount": 20
    },
    "work-energy-power-and-simple-machines": {
      "practiceSlug": "machines",
      "practiceTitle": "Machines",
      "questionCount": 8
    },
    "circular-motion-and-gravitation": {
      "practiceSlug": "newton-s-laws-of-motion",
      "practiceTitle": "Newton's Laws of Motion",
      "questionCount": 20
    },
    "equilibrium-and-elasticity": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "fluids-and-properties-of-matter": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "thermometry-and-thermal-expansion": {
      "practiceSlug": "heat-energy-and-expansion",
      "practiceTitle": "Heat Energy and Expansion",
      "questionCount": 49
    },
    "heat-capacity-and-change-of-state": {
      "practiceSlug": "heat-energy-and-expansion",
      "practiceTitle": "Heat Energy and Expansion",
      "questionCount": 49
    },
    "gas-laws-and-heat-transfer": {
      "practiceSlug": "gas-laws",
      "practiceTitle": "Gas Laws",
      "questionCount": 16
    },
    "wave-fundamentals": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "sound-waves-and-acoustics": {
      "practiceSlug": "waves-and-sound",
      "practiceTitle": "Waves and Sound",
      "questionCount": 33
    },
    "reflection-refraction-of-light-mirrors-and-lenses": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "optical-instruments-and-eye-defects": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "electrostatics-and-capacitors": {
      "practiceSlug": "capacitors-and-electrostatics",
      "practiceTitle": "Capacitors and Electrostatics",
      "questionCount": 20
    },
    "current-electricity-and-dc-circuits": {
      "practiceSlug": "current-electricity",
      "practiceTitle": "Current Electricity",
      "questionCount": 28
    },
    "magnetism-electromagnetic-induction-and-ac-circuits": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    },
    "photoelectric-effect-and-wave-particle-duality": {
      "practiceSlug": "photoelectric-effect-and-modern-physics",
      "practiceTitle": "Photoelectric Effect and Modern Physics",
      "questionCount": 13
    },
    "atomic-structure-energy-levels-and-x-rays": {
      "practiceSlug": "heat-energy-and-expansion",
      "practiceTitle": "Heat Energy and Expansion",
      "questionCount": 49
    },
    "radioactivity-and-nuclear-physics": {
      "practiceSlug": "radioactivity-and-nuclear-physics",
      "practiceTitle": "Radioactivity and Nuclear Physics",
      "questionCount": 23
    },
    "elementary-semiconductor-electronics": {
      "practiceSlug": "optics-and-light-refraction",
      "practiceTitle": "Optics and Light Refraction",
      "questionCount": 51
    }
  },
  "CHM": {
    "physical-vs-chemical-changes-separation-methods": {
      "practiceSlug": "separation-techniques",
      "practiceTitle": "Separation Techniques",
      "questionCount": 28
    },
    "laws-of-chemical-combination": {
      "practiceSlug": "electrolysis-and-faraday-s-laws",
      "practiceTitle": "Electrolysis and Faraday's Laws",
      "questionCount": 26
    },
    "the-mole-concept-stoichiometric-calculations": {
      "practiceSlug": "stoichiometry-and-mole-concept",
      "practiceTitle": "Stoichiometry and Mole Concept",
      "questionCount": 43
    },
    "subatomic-particles-isotopes-and-electronic-structure": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "periodic-trends": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "types-of-chemical-bonds": {
      "practiceSlug": "chemical-bonding",
      "practiceTitle": "Chemical Bonding",
      "questionCount": 19
    },
    "shapes-of-simple-molecules-vsepr-theory": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "gas-laws-calculations": {
      "practiceSlug": "electrolysis-and-faraday-s-laws",
      "practiceTitle": "Electrolysis and Faraday's Laws",
      "questionCount": 26
    },
    "thermochemistry": {
      "practiceSlug": "thermochemistry",
      "practiceTitle": "Thermochemistry",
      "questionCount": 17
    },
    "reaction-rates-and-chemical-equilibrium": {
      "practiceSlug": "rates-of-chemical-reaction",
      "practiceTitle": "Rates of Chemical Reaction",
      "questionCount": 9
    },
    "acids-bases-and-ph-scale": {
      "practiceSlug": "acids-bases-and-salts",
      "practiceTitle": "Acids, Bases and Salts",
      "questionCount": 36
    },
    "types-of-salts-hydrolysis": {
      "practiceSlug": "acids-bases-and-salts",
      "practiceTitle": "Acids, Bases and Salts",
      "questionCount": 36
    },
    "oxidation-numbers-and-balancing": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "electrolysis-and-faraday-s-laws": {
      "practiceSlug": "electrolysis-and-faraday-s-laws",
      "practiceTitle": "Electrolysis and Faraday's Laws",
      "questionCount": 26
    },
    "key-non-metals-and-compounds": {
      "practiceSlug": "metals-and-their-compounds",
      "practiceTitle": "Metals and Their Compounds",
      "questionCount": 39
    },
    "metals-extraction-alloys": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "fundamental-concepts-nomenclature": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "hydrocarbons-alkanes-alkenes-alkynes-aromatics": {
      "practiceSlug": "organic-chemistry-hydrocarbons",
      "practiceTitle": "Organic Chemistry: Hydrocarbons",
      "questionCount": 50
    },
    "alkanols-alkanoic-acids-and-esters": {
      "practiceSlug": "alkanols-and-alkanoic-acids",
      "practiceTitle": "Alkanols and Alkanoic Acids",
      "questionCount": 38
    },
    "polymers-and-macromolecules": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    },
    "cation-confirmatory-tests": {
      "practiceSlug": "atomic-structure-and-periodic-table",
      "practiceTitle": "Atomic Structure and Periodic Table",
      "questionCount": 65
    }
  },
  "BIO": {
    "classification-diagnostic-features-of-kingdoms": {
      "practiceSlug": "animal-classification",
      "practiceTitle": "Animal Classification",
      "questionCount": 37
    },
    "cell-organelles-movement-of-molecules-and-cell-division": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    },
    "nutrition-and-digestion": {
      "practiceSlug": "plant-nutrition-and-photosynthesis",
      "practiceTitle": "Plant Nutrition and Photosynthesis",
      "questionCount": 69
    },
    "transport-and-circulatory-systems": {
      "practiceSlug": "circulatory-system-in-mammals",
      "practiceTitle": "Circulatory System in Mammals",
      "questionCount": 40
    },
    "respiration-and-gaseous-exchange": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    },
    "excretion-and-osmoregulation": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    },
    "support-locomotion-and-skeletal-systems": {
      "practiceSlug": "skeletal-system",
      "practiceTitle": "Skeletal System",
      "questionCount": 17
    },
    "coordination-nervous-system-and-sense-organs": {
      "practiceSlug": "nervous-coordination",
      "practiceTitle": "Nervous Coordination",
      "questionCount": 27
    },
    "reproduction-in-plants-and-animals": {
      "practiceSlug": "reproduction-in-animals",
      "practiceTitle": "Reproduction in Animals",
      "questionCount": 14
    },
    "ecosystems-trophic-dynamics-and-biogeochemical-cycles": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    },
    "ecological-succession-and-nigerian-biomes": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    },
    "mendelian-genetics-and-inheritance": {
      "practiceSlug": "genetics-and-heredity",
      "practiceTitle": "Genetics and Heredity",
      "questionCount": 43
    },
    "human-genetics-and-sex-linked-traits": {
      "practiceSlug": "genetics-and-heredity",
      "practiceTitle": "Genetics and Heredity",
      "questionCount": 43
    },
    "variation-and-theories-of-evolution": {
      "practiceSlug": "cell-biology-and-organelles",
      "practiceTitle": "Cell Biology and Organelles",
      "questionCount": 102
    }
  },
  "ECN": {
    "fundamental-economic-concepts": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "tools-of-economic-analysis": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "theory-of-demand": {
      "practiceSlug": "theory-of-demand-and-supply",
      "practiceTitle": "Theory of Demand and Supply",
      "questionCount": 13
    },
    "elasticity-of-demand": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "theory-of-supply-market-equilibrium": {
      "practiceSlug": "theory-of-demand-and-supply",
      "practiceTitle": "Theory of Demand and Supply",
      "questionCount": 13
    },
    "theory-of-consumer-behaviour": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "theory-of-production-and-costs": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "market-structures": {
      "practiceSlug": "market-structures",
      "practiceTitle": "Market Structures",
      "questionCount": 10
    },
    "national-income-accounting": {
      "practiceSlug": "national-income-accounting",
      "practiceTitle": "National Income Accounting",
      "questionCount": 7
    },
    "money-banking-and-inflation": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    },
    "public-finance-and-fiscal-policy": {
      "practiceSlug": "finance-and-public-policy",
      "practiceTitle": "Finance and Public Policy",
      "questionCount": 11
    },
    "international-trade-balance-of-payments": {
      "practiceSlug": "international-trade-and-economic-organisations",
      "practiceTitle": "International Trade and Economic Organisations",
      "questionCount": 15
    },
    "population-and-the-nigerian-economy": {
      "practiceSlug": "basic-economic-concepts",
      "practiceTitle": "Basic Economic Concepts",
      "questionCount": 132
    }
  },
  "GOV": {
    "basic-political-concepts-ideologies": {
      "practiceSlug": "basic-concepts-sovereignty",
      "practiceTitle": "Basic Concepts: Sovereignty",
      "questionCount": 120
    },
    "forms-and-systems-of-government": {
      "practiceSlug": "government-principles-and-processes",
      "practiceTitle": "Government Principles and Processes",
      "questionCount": 98
    },
    "machinery-and-organs-of-government": {
      "practiceSlug": "government-principles-and-processes",
      "practiceTitle": "Government Principles and Processes",
      "questionCount": 98
    },
    "political-participation-franchise-and-institutions": {
      "practiceSlug": "nigerian-political-development-and-institutions",
      "practiceTitle": "Nigerian Political Development and Institutions",
      "questionCount": 92
    },
    "pre-colonial-political-systems-in-nigeria": {
      "practiceSlug": "nigerian-political-development-and-institutions",
      "practiceTitle": "Nigerian Political Development and Institutions",
      "questionCount": 92
    },
    "colonial-administration-the-policy-of-indirect-rule": {
      "practiceSlug": "basic-concepts-sovereignty",
      "practiceTitle": "Basic Concepts: Sovereignty",
      "questionCount": 120
    },
    "constitutional-evolution-in-nigeria-1922-1999": {
      "practiceSlug": "basic-concepts-sovereignty",
      "practiceTitle": "Basic Concepts: Sovereignty",
      "questionCount": 120
    },
    "post-independence-crises-and-military-rule": {
      "practiceSlug": "basic-concepts-sovereignty",
      "practiceTitle": "Basic Concepts: Sovereignty",
      "questionCount": 120
    },
    "nigerian-foreign-policy-international-organizations": {
      "practiceSlug": "foreign-policy-and-external-relations",
      "practiceTitle": "Foreign Policy and External Relations",
      "questionCount": 12
    }
  },
  "LIT": {
    "the-three-major-literary-genres": {
      "practiceSlug": "general-literary-principles",
      "practiceTitle": "General Literary Principles",
      "questionCount": 99
    },
    "essential-dramatic-terms": {
      "practiceSlug": "general-literary-principles",
      "practiceTitle": "General Literary Principles",
      "questionCount": 99
    },
    "essential-poetic-terms-metric-forms": {
      "practiceSlug": "drama-forms-and-methods",
      "practiceTitle": "Drama Forms and Methods",
      "questionCount": 49
    },
    "comprehensive-glossary-of-figures-of-speech": {
      "practiceSlug": "literary-devices-figures-of-speech",
      "practiceTitle": "Literary Devices: Figures of Speech",
      "questionCount": 5
    },
    "african-prose-textual-analysis": {
      "practiceSlug": "prose-forms-and-narrative-methods",
      "practiceTitle": "Prose Forms and Narrative Methods",
      "questionCount": 36
    },
    "non-african-prose-textual-analysis": {
      "practiceSlug": "prose-forms-and-narrative-methods",
      "practiceTitle": "Prose Forms and Narrative Methods",
      "questionCount": 36
    },
    "african-drama-textual-analysis": {
      "practiceSlug": "african-drama-themes",
      "practiceTitle": "African Drama Themes",
      "questionCount": 26
    },
    "non-african-drama-textual-analysis": {
      "practiceSlug": "drama-forms-and-methods",
      "practiceTitle": "Drama Forms and Methods",
      "questionCount": 49
    },
    "key-prescribed-african-poems": {
      "practiceSlug": "poetry-prescribed-poetry-collection-african-non-african",
      "practiceTitle": "Poetry: Prescribed Poetry Collection (African & Non-African)",
      "questionCount": 21
    },
    "poetry-the-panic-of-growing-older": {
      "practiceSlug": "poetry-prescribed-poetry-collection-african-non-african",
      "practiceTitle": "Poetry: Prescribed Poetry Collection (African & Non-African)",
      "questionCount": 21
    },
    "poetry-the-dining-table": {
      "practiceSlug": "poetry-prescribed-poetry-collection-african-non-african",
      "practiceTitle": "Poetry: Prescribed Poetry Collection (African & Non-African)",
      "questionCount": 21
    },
    "key-prescribed-non-african-poems": {
      "practiceSlug": "poetry-prescribed-poetry-collection-african-non-african",
      "practiceTitle": "Poetry: Prescribed Poetry Collection (African & Non-African)",
      "questionCount": 21
    }
  },
  "COM": {
    "scope-of-commerce-and-production": {
      "practiceSlug": "scope-of-commerce-and-production",
      "practiceTitle": "Scope of Commerce and Production",
      "questionCount": 41
    },
    "home-trade-retail-and-wholesale": {
      "practiceSlug": "home-trade-wholesale-trade",
      "practiceTitle": "Home Trade: Wholesale Trade",
      "questionCount": 13
    },
    "foreign-trade-international-trade": {
      "practiceSlug": "terms-of-trade-and-payments",
      "practiceTitle": "Terms of Trade and Payments",
      "questionCount": 23
    },
    "banking-financial-instruments": {
      "practiceSlug": "money-banking-and-financial-institutions",
      "practiceTitle": "Money, Banking and Financial Institutions",
      "questionCount": 15
    },
    "transport-and-warehousing": {
      "practiceSlug": "aids-to-trade-warehousing",
      "practiceTitle": "Aids to Trade: Warehousing",
      "questionCount": 8
    },
    "insurance-principles-and-policies": {
      "practiceSlug": "aids-to-trade-insurance",
      "practiceTitle": "Aids to Trade: Insurance",
      "questionCount": 24
    },
    "forms-of-business-ownership": {
      "practiceSlug": "business-management-and-organization",
      "practiceTitle": "Business Management and Organization",
      "questionCount": 47
    },
    "business-capital-the-stock-exchange": {
      "practiceSlug": "stock-exchange-and-capital-market",
      "practiceTitle": "Stock Exchange and Capital Market",
      "questionCount": 31
    },
    "law-of-contract-consumer-rights": {
      "practiceSlug": "business-law-contract-and-agency",
      "practiceTitle": "Business Law: Contract and Agency",
      "questionCount": 28
    },
    "marketing-and-sales-promotion": {
      "practiceSlug": "marketing-and-sales-promotion",
      "practiceTitle": "Marketing and Sales Promotion",
      "questionCount": 38
    }
  },
  "ACC": {
    "accounting-concepts-and-conventions": {
      "practiceSlug": "accounting-concepts-and-conventions",
      "practiceTitle": "Accounting Concepts and Conventions",
      "questionCount": 19
    },
    "double-entry-system-books-of-original-entry": {
      "practiceSlug": "double-entry-system-and-ledger",
      "practiceTitle": "Double Entry System and Ledger",
      "questionCount": 44
    },
    "the-trial-balance-correction-of-errors": {
      "practiceSlug": "trial-balance-and-errors",
      "practiceTitle": "Trial Balance and Errors",
      "questionCount": 7
    },
    "bank-reconciliation-statements": {
      "practiceSlug": "bank-reconciliation-statement",
      "practiceTitle": "Bank Reconciliation Statement",
      "questionCount": 10
    },
    "adjustments-and-final-accounts-of-sole-proprietors": {
      "practiceSlug": "manufacturing-accounts",
      "practiceTitle": "Manufacturing Accounts",
      "questionCount": 23
    },
    "control-accounts-single-entry-incomplete-records": {
      "practiceSlug": "control-accounts",
      "practiceTitle": "Control Accounts",
      "questionCount": 22
    },
    "partnership-accounts": {
      "practiceSlug": "partnership-accounts-profit-sharing",
      "practiceTitle": "Partnership Accounts: Profit Sharing",
      "questionCount": 31
    },
    "manufacturing-accounts": {
      "practiceSlug": "manufacturing-accounts",
      "practiceTitle": "Manufacturing Accounts",
      "questionCount": 23
    },
    "non-profit-making-organizations-clubs-societies": {
      "practiceSlug": "non-profit-and-club-accounts",
      "practiceTitle": "Non-Profit and Club Accounts",
      "questionCount": 8
    },
    "key-accounting-ratios": {
      "practiceSlug": "accounting-concepts-and-conventions",
      "practiceTitle": "Accounting Concepts and Conventions",
      "questionCount": 19
    },
    "public-sector-accounting": {
      "practiceSlug": "public-sector-and-government-accounting",
      "practiceTitle": "Public Sector and Government Accounting",
      "questionCount": 19
    }
  },
  "AGR": {
    "scope-importance-land-tenure-systems": {
      "practiceSlug": "land-use-and-land-tenure-system",
      "practiceTitle": "Land Use and Land Tenure System",
      "questionCount": 17
    },
    "soil-science-and-soil-fertility": {
      "practiceSlug": "soil-science-soil-texture-and-structure",
      "practiceTitle": "Soil Science: Soil Texture and Structure",
      "questionCount": 63
    },
    "agronomy-of-major-crops": {
      "practiceSlug": "pasture-and-forage-crops",
      "practiceTitle": "Pasture, Forage Crops and Range Management",
      "questionCount": 21
    },
    "weeds-crop-pests-and-diseases": {
      "practiceSlug": "crop-protection-pests-and-diseases",
      "practiceTitle": "Crop Protection: Pests and Diseases",
      "questionCount": 41
    },
    "anatomy-and-digestive-physiology-of-farm-animals": {
      "practiceSlug": "animal-science-anatomy-of-ruminants",
      "practiceTitle": "Animal Science: Anatomy of Ruminants",
      "questionCount": 85
    },
    "animal-nutrition-and-feeding-practices": {
      "practiceSlug": "animal-science-anatomy-of-ruminants",
      "practiceTitle": "Animal Science: Anatomy of Ruminants",
      "questionCount": 85
    },
    "livestock-diseases-and-parasites": {
      "practiceSlug": "crop-protection-pests-and-diseases",
      "practiceTitle": "Crop Protection: Pests and Diseases",
      "questionCount": 41
    },
    "agricultural-economics-farm-records": {
      "practiceSlug": "agricultural-economics-farm-records",
      "practiceTitle": "Agricultural Economics: Farm Records",
      "questionCount": 32
    },
    "farm-mechanization-surveying": {
      "practiceSlug": "agricultural-economics-farm-records",
      "practiceTitle": "Agricultural Economics: Farm Records",
      "questionCount": 32
    }
  },
  "GEO": {
    "map-scales-and-measurements": {
      "practiceSlug": "population-distribution-and-density",
      "practiceTitle": "Population Distribution and Density",
      "questionCount": 32
    },
    "relief-representation-and-map-interpretation": {
      "practiceSlug": "population-distribution-and-density",
      "practiceTitle": "Population Distribution and Density",
      "questionCount": 32
    },
    "earth-movements-longitudes-and-time": {
      "practiceSlug": "internal-earth-processes-volcanism-and-folding",
      "practiceTitle": "Internal Earth Processes: Volcanism and Folding",
      "questionCount": 11
    },
    "earth-s-interior-and-rock-classification": {
      "practiceSlug": "rocks-and-rock-types",
      "practiceTitle": "Rocks and Rock Types",
      "questionCount": 16
    },
    "landform-development-and-geomorphic-processes": {
      "practiceSlug": "transportation-and-regional-development",
      "practiceTitle": "Transportation and Regional Development",
      "questionCount": 18
    },
    "weather-climate-and-planetary-winds": {
      "practiceSlug": "population-distribution-and-density",
      "practiceTitle": "Population Distribution and Density",
      "questionCount": 32
    },
    "physical-geography-of-nigeria": {
      "practiceSlug": "world-regional-and-economic-geography",
      "practiceTitle": "World Regional and Economic Geography",
      "questionCount": 30
    },
    "climate-vegetation-and-resources-of-nigeria": {
      "practiceSlug": "mineral-resources-and-mining-in-nigeria",
      "practiceTitle": "Mineral Resources and Mining in Nigeria",
      "questionCount": 7
    },
    "surveying-and-map-techniques": {
      "practiceSlug": "surveying-and-map-techniques",
      "practiceTitle": "Surveying and Map Techniques",
      "questionCount": 15
    },
    "soils-and-soil-properties": {
      "practiceSlug": "soils-and-soil-properties",
      "practiceTitle": "Soils and Soil Properties",
      "questionCount": 15
    },
    "ecosystems-and-biomes": {
      "practiceSlug": "ecosystems-and-biomes",
      "practiceTitle": "Ecosystems and Biomes",
      "questionCount": 19
    },
    "agriculture-and-pastoral-farming": {
      "practiceSlug": "agriculture-and-pastoral-farming",
      "practiceTitle": "Agriculture and Pastoral Farming",
      "questionCount": 23
    }
  },
  "HIS": {
    "early-archaeological-cultures-in-nigeria": {
      "practiceSlug": "pre-colonial-systems-and-inter-group-relations",
      "practiceTitle": "Pre-Colonial Kingdoms, Dynasties and Inter-Group Relations",
      "questionCount": 197
    },
    "northern-kingdoms-and-the-trans-saharan-trade": {
      "practiceSlug": "trans-saharan-trade-and-islam",
      "practiceTitle": "Trans-Saharan Trade and Islam",
      "questionCount": 24
    },
    "the-1804-sokoto-islamic-jihad": {
      "practiceSlug": "the-19th-century-sokoto-jihad",
      "practiceTitle": "The 19th Century Sokoto Jihad",
      "questionCount": 26
    },
    "the-yoruba-civil-wars-and-the-fall-of-old-oyo": {
      "practiceSlug": "the-yoruba-19th-century-wars",
      "practiceTitle": "The Yoruba 19th Century Wars",
      "questionCount": 9
    },
    "european-exploration-and-christian-missions": {
      "practiceSlug": "pre-colonial-systems-and-inter-group-relations",
      "practiceTitle": "Pre-Colonial Kingdoms, Dynasties and Inter-Group Relations",
      "questionCount": 197
    },
    "british-conquest-and-the-1914-amalgamation": {
      "practiceSlug": "the-1914-amalgamation-of-nigeria",
      "practiceTitle": "The 1914 Amalgamation of Nigeria",
      "questionCount": 24
    },
    "the-nationalist-movement-political-parties": {
      "practiceSlug": "pre-colonial-systems-and-inter-group-relations",
      "practiceTitle": "Pre-Colonial Kingdoms, Dynasties and Inter-Group Relations",
      "questionCount": 197
    },
    "post-independence-politics-the-civil-war-1960-1970": {
      "practiceSlug": "pre-colonial-systems-and-inter-group-relations",
      "practiceTitle": "Pre-Colonial Kingdoms, Dynasties and Inter-Group Relations",
      "questionCount": 197
    },
    "wider-africa-and-global-affairs": {
      "practiceSlug": "pre-colonial-systems-and-inter-group-relations",
      "practiceTitle": "Pre-Colonial Kingdoms, Dynasties and Inter-Group Relations",
      "questionCount": 197
    }
  },
  "CRK": {
    "sovereignty-of-god-creation-and-covenant": {
      "practiceSlug": "creation-story-and-the-fall",
      "practiceTitle": "Creation Story and The Fall",
      "questionCount": 109
    },
    "leadership-and-kingship-in-israel": {
      "practiceSlug": "old-testament-foundations-and-leadership",
      "practiceTitle": "Old Testament Foundations and Leadership",
      "questionCount": 16
    },
    "prophetic-ministries-and-religious-reforms": {
      "practiceSlug": "creation-story-and-the-fall",
      "practiceTitle": "Creation Story and The Fall",
      "questionCount": 109
    },
    "life-and-ministry-of-jesus-christ": {
      "practiceSlug": "jesus-life-and-teachings",
      "practiceTitle": "Jesus Life and Teachings",
      "questionCount": 18
    },
    "the-early-church-and-the-acts-of-the-apostles": {
      "practiceSlug": "creation-story-and-the-fall",
      "practiceTitle": "Creation Story and The Fall",
      "questionCount": 109
    },
    "pauline-and-general-epistles": {
      "practiceSlug": "epistles-and-christian-living",
      "practiceTitle": "Epistles and Christian Living",
      "questionCount": 9
    }
  },
  "IRS": {
    "revelation-compilation-and-tajweed": {
      "practiceSlug": "revelation-of-the-holy-qur-an",
      "practiceTitle": "Revelation of the Holy Qur'an",
      "questionCount": 69
    },
    "commentary-on-selected-prescribed-surahs": {
      "practiceSlug": "revelation-of-the-holy-qur-an",
      "practiceTitle": "Revelation of the Holy Qur'an",
      "questionCount": 69
    },
    "sciences-of-hadith-canonical-compilations": {
      "practiceSlug": "hadith-and-hadith-sciences",
      "practiceTitle": "Hadith and Hadith Sciences",
      "questionCount": 13
    },
    "articles-of-faith-iman-and-tawhid": {
      "practiceSlug": "tawhid-and-articles-of-faith",
      "practiceTitle": "Tawhid and Articles of Faith",
      "questionCount": 8
    },
    "pillars-of-islam-ritual-practices": {
      "practiceSlug": "revelation-of-the-holy-qur-an",
      "practiceTitle": "Revelation of the Holy Qur'an",
      "questionCount": 69
    },
    "islamic-family-law-and-mawarith-inheritance": {
      "practiceSlug": "fiqh-and-islamic-principles",
      "practiceTitle": "Fiqh and Islamic Principles",
      "questionCount": 15
    },
    "biography-of-prophet-muhammad-saw": {
      "practiceSlug": "revelation-of-the-holy-qur-an",
      "practiceTitle": "Revelation of the Holy Qur'an",
      "questionCount": 69
    },
    "the-rightly-guided-caliphs-and-islam-in-west-africa": {
      "practiceSlug": "revelation-of-the-holy-qur-an",
      "practiceTitle": "Revelation of the Holy Qur'an",
      "questionCount": 69
    }
  },
  "CMP": {
    "early-calculating-devices": {
      "practiceSlug": "memory-and-storage-devices",
      "practiceTitle": "Memory and Storage Devices",
      "questionCount": 23
    },
    "the-five-generations-of-electronic-computers": {
      "practiceSlug": "evolution-of-computing-and-generations",
      "practiceTitle": "Evolution of Computing and Computer Generations",
      "questionCount": 19
    },
    "central-processing-unit-cpu-and-memory": {
      "practiceSlug": "memory-and-storage-devices",
      "practiceTitle": "Memory and Storage Devices",
      "questionCount": 23
    },
    "number-systems-binary-conversions": {
      "practiceSlug": "operating-systems-and-booting",
      "practiceTitle": "Operating Systems and Booting Operations",
      "questionCount": 22
    },
    "logic-gates-and-truth-tables": {
      "practiceSlug": "data-representation-and-logic-gates",
      "practiceTitle": "Data Representation and Logic Gates",
      "questionCount": 22
    },
    "software-classification-operating-systems": {
      "practiceSlug": "operating-systems-and-booting",
      "practiceTitle": "Operating Systems and Booting Operations",
      "questionCount": 22
    },
    "algorithms-flowcharts-and-databases": {
      "practiceSlug": "computer-hardware-components-and-peripherals",
      "practiceTitle": "Computer Hardware and Peripherals",
      "questionCount": 41
    },
    "network-topologies-devices-and-protocols": {
      "practiceSlug": "computer-hardware-components-and-peripherals",
      "practiceTitle": "Computer Hardware and Peripherals",
      "questionCount": 41
    },
    "cybersecurity-threats-and-ethical-safeguards": {
      "practiceSlug": "computer-hardware-components-and-peripherals",
      "practiceTitle": "Computer Hardware and Peripherals",
      "questionCount": 41
    }
  },
  "PHE": {
    "history-of-physical-education-and-major-sports-movements": {
      "practiceSlug": "foundations-and-history-of-physical-education",
      "practiceTitle": "Foundations and History of Physical Education",
      "questionCount": 86
    },
    "physical-fitness-components": {
      "practiceSlug": "foundations-and-history-of-physical-education",
      "practiceTitle": "Foundations and History of Physical Education",
      "questionCount": 86
    },
    "skeletal-system-posture-and-postural-defects": {
      "practiceSlug": "foundations-and-history-of-physical-education",
      "practiceTitle": "Foundations and History of Physical Education",
      "questionCount": 86
    },
    "somatotypes-and-energy-systems": {
      "practiceSlug": "foundations-and-history-of-physical-education",
      "practiceTitle": "Foundations and History of Physical Education",
      "questionCount": 86
    },
    "athletics-track-and-field-events": {
      "practiceSlug": "athletics-track-and-field-events",
      "practiceTitle": "Athletics: Track and Field Events",
      "questionCount": 43
    },
    "ball-games-racket-sports-aquatics": {
      "practiceSlug": "ball-and-racket-games",
      "practiceTitle": "Ball Games and Racket Games",
      "questionCount": 53
    },
    "nutrition-deficiency-diseases-doping": {
      "practiceSlug": "foundations-and-history-of-physical-education",
      "practiceTitle": "Foundations and History of Physical Education",
      "questionCount": 86
    },
    "first-aid-sports-injuries-the-r-i-c-e-protocol": {
      "practiceSlug": "first-aid-safety-and-sports-injuries",
      "practiceTitle": "First Aid, Safety and Sports Injuries",
      "questionCount": 30
    }
  },
  "HEC": {
    "home-management-and-consumer-rights": {
      "practiceSlug": "consumer-education-and-rights",
      "practiceTitle": "Consumer Education and Rights",
      "questionCount": 7
    },
    "family-living-and-child-development": {
      "practiceSlug": "child-development-and-care",
      "practiceTitle": "Child Development and Care",
      "questionCount": 13
    },
    "nutrients-functions-and-chemical-tests": {
      "practiceSlug": "introduction-to-home-economics-and-careers",
      "practiceTitle": "Introduction to Home Economics and Careers",
      "questionCount": 20
    },
    "meal-planning-and-food-preservation": {
      "practiceSlug": "food-storage-preservation-and-safety",
      "practiceTitle": "Food Storage, Preservation and Safety",
      "questionCount": 19
    },
    "flour-mixtures-raising-agents-and-pastries": {
      "practiceSlug": "introduction-to-home-economics-and-careers",
      "practiceTitle": "Introduction to Home Economics and Careers",
      "questionCount": 20
    },
    "textile-fibers-fiber-identification-burning-tests": {
      "practiceSlug": "textile-fibres-and-fabrics",
      "practiceTitle": "Textile Fibres and Fabrics",
      "questionCount": 10
    },
    "garment-construction-stitches-seams-fullness": {
      "practiceSlug": "garment-design-and-construction",
      "practiceTitle": "Garment Design and Construction",
      "questionCount": 18
    },
    "stain-removal-principles": {
      "practiceSlug": "introduction-to-home-economics-and-careers",
      "practiceTitle": "Introduction to Home Economics and Careers",
      "questionCount": 20
    }
  },
  "ART": {
    "the-visual-elements-of-art": {
      "practiceSlug": "elements-and-principles-of-design",
      "practiceTitle": "Elements and Principles of Design",
      "questionCount": 18
    },
    "principles-of-design": {
      "practiceSlug": "elements-and-principles-of-design",
      "practiceTitle": "Elements and Principles of Design",
      "questionCount": 18
    },
    "drawing-painting-and-perspective": {
      "practiceSlug": "drawing-painting-and-colour-theory",
      "practiceTitle": "Drawing, Painting and Colour Theory",
      "questionCount": 20
    },
    "sculpture-and-ceramics": {
      "practiceSlug": "sculpture-ceramics-and-pottery",
      "practiceTitle": "Sculpture, Ceramics and Pottery",
      "questionCount": 28
    },
    "graphics-printmaking-and-textiles": {
      "practiceSlug": "sculpture-ceramics-and-pottery",
      "practiceTitle": "Sculpture, Ceramics and Pottery",
      "questionCount": 28
    },
    "classical-nigerian-art-traditions": {
      "practiceSlug": "traditional-nigerian-art-and-culture",
      "practiceTitle": "Traditional Nigerian Art and Culture",
      "questionCount": 22
    },
    "pioneers-and-the-zaria-art-society": {
      "practiceSlug": "sculpture-ceramics-and-pottery",
      "practiceTitle": "Sculpture, Ceramics and Pottery",
      "questionCount": 28
    }
  },
  "MUS": {
    "notation-clefs-notes-and-time-signatures": {
      "practiceSlug": "rudiments-and-theory-of-music",
      "practiceTitle": "Rudiments and Theory of Music",
      "questionCount": 36
    },
    "scales-key-signatures-and-intervals": {
      "practiceSlug": "rudiments-and-theory-of-music",
      "practiceTitle": "Rudiments and Theory of Music",
      "questionCount": 36
    },
    "triads-cadences-and-four-part-harmony": {
      "practiceSlug": "rudiments-and-theory-of-music",
      "practiceTitle": "Rudiments and Theory of Music",
      "questionCount": 36
    },
    "musical-terms-dynamics-and-structural-forms": {
      "practiceSlug": "rudiments-and-theory-of-music",
      "practiceTitle": "Rudiments and Theory of Music",
      "questionCount": 36
    },
    "characteristics-and-organological-classification": {
      "practiceSlug": "rudiments-and-theory-of-music",
      "practiceTitle": "Rudiments and Theory of Music",
      "questionCount": 36
    },
    "western-music-eras-and-composers": {
      "practiceSlug": "western-art-music-and-history",
      "practiceTitle": "Western Art Music Periods and Composers",
      "questionCount": 14
    },
    "nigerian-art-and-popular-music-traditions": {
      "practiceSlug": "contemporary-african-and-popular-music",
      "practiceTitle": "Popular Music, Highlife and Modern African Art Music",
      "questionCount": 33
    }
  },
  "ARA": {
    "sentence-structures-components": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "modifiers-inna-and-kana-families-an-nawasikh": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "the-four-grammatical-cases-al-i-rab": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "number-systems-countables-al-adad-wa-al-ma-dud": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "triliteral-roots-and-derived-verb-forms-awzan-al-fi-l": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "derived-nouns-participles-and-broken-plurals": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    },
    "major-literary-epochs-and-masterpieces": {
      "practiceSlug": "arabic-grammar-nahw",
      "practiceTitle": "النحو العربي وقواعد الإعراب (Arabic Grammar / Nahw)",
      "questionCount": 20
    }
  },
  "FRN": {
    "articles-and-adjective-rules": {
      "practiceSlug": "french-grammar-parts-of-speech",
      "practiceTitle": "French Grammar and Parts of Speech",
      "questionCount": 60
    },
    "personal-adverbial-and-relative-pronouns": {
      "practiceSlug": "french-grammar-parts-of-speech",
      "practiceTitle": "French Grammar and Parts of Speech",
      "questionCount": 60
    },
    "verbal-tenses-and-agreement-rules": {
      "practiceSlug": "verb-tenses-and-conjugation",
      "practiceTitle": "Verb Tenses and Conjugation",
      "questionCount": 11
    },
    "essential-idiomatic-expressions-with-avoir-and-faire": {
      "practiceSlug": "french-grammar-parts-of-speech",
      "practiceTitle": "French Grammar and Parts of Speech",
      "questionCount": 60
    },
    "false-friends-les-faux-amis": {
      "practiceSlug": "french-grammar-parts-of-speech",
      "practiceTitle": "French Grammar and Parts of Speech",
      "questionCount": 60
    },
    "phonetics-and-silent-letters": {
      "practiceSlug": "pronunciation-and-phonetics",
      "practiceTitle": "Pronunciation, Phonetics and Syllabification",
      "questionCount": 23
    },
    "francophone-culture-and-civilization": {
      "practiceSlug": "french-and-francophone-culture-literature",
      "practiceTitle": "Francophone Civilization, Culture and Literature",
      "questionCount": 32
    }
  },
  "HAU": {
    "tsarin-sauti-phonology-and-tone-system": {
      "practiceSlug": "hausa-phonology-and-sound-systems",
      "practiceTitle": "Fasahar Sauti da Furunci (Phonology & Sound Systems)",
      "questionCount": 20
    },
    "rabe-raben-kalmomi-da-ginin-jimla-grammar-and-syntax": {
      "practiceSlug": "hausa-grammar-and-parts-of-speech",
      "practiceTitle": "Nahawun Hausa da Kalmomi (Grammar & Parts of Speech)",
      "questionCount": 85
    },
    "adabin-baka-oral-literature": {
      "practiceSlug": "hausa-literature-prose-poetry-and-drama",
      "practiceTitle": "Adabin Hausa: Zube, Waka da Wasan Kwaikwayo (Literature)",
      "questionCount": 16
    },
    "rubutaccen-adabi-written-literature": {
      "practiceSlug": "hausa-grammar-and-parts-of-speech",
      "practiceTitle": "Nahawun Hausa da Kalmomi (Grammar & Parts of Speech)",
      "questionCount": 85
    },
    "bukukuwan-rayuwa-life-cycle-customs": {
      "practiceSlug": "hausa-grammar-and-parts-of-speech",
      "practiceTitle": "Nahawun Hausa da Kalmomi (Grammar & Parts of Speech)",
      "questionCount": 85
    },
    "sarautun-gargajiya-da-sana-o-i-chieftaincy-hierarchy-crafts": {
      "practiceSlug": "hausa-culture-traditions-and-customs",
      "practiceTitle": "Al'adu, Gargajiya da Sunaye (Culture, Traditions & Names)",
      "questionCount": 14
    }
  },
  "IGB": {
    "as-s-na-fonoloji-language-phonology": {
      "practiceSlug": "translation-and-vocabulary",
      "practiceTitle": "Ntụgharị Asụsụ na Okwu Ọhụrụ (Translation & Vocabulary)",
      "questionCount": 30
    },
    "ag-mag-oral-written-literature": {
      "practiceSlug": "igbo-literature-and-prescribed-texts",
      "practiceTitle": "Agụmagụ Igbo na Ederede (Literature & Authors)",
      "questionCount": 18
    },
    "omenala-na-ekoloji-culture-traditions": {
      "practiceSlug": "igbo-culture-customs-and-institutions",
      "practiceTitle": "Omenala, Emume na Nkwenye (Culture & Customs)",
      "questionCount": 44
    },
    "igbo-numeration-and-counting": {
      "practiceSlug": "igbo-numeration-and-counting",
      "practiceTitle": "Ọnụọgụgụ na Mkpụrụọgụgụ (Numeration & Counting)",
      "questionCount": 32
    }
  },
  "YOR": {
    "ede-ati-fonoloji-language-phonology": {
      "practiceSlug": "yoruba-reading-comprehension",
      "practiceTitle": "Àyọkà àti Òye Kíkà (Reading Comprehension)",
      "questionCount": 20
    },
    "litireso-oral-written-literature": {
      "practiceSlug": "yoruba-oral-literature-and-poetry",
      "practiceTitle": "Lítíréṣọ̀ Alohùn: Oríkì, Ìjálá, Ewì àti Alárìnjó (Oral Literature & Poetry)",
      "questionCount": 10
    },
    "asa-ati-isese-culture-institutions-worldview": {
      "practiceSlug": "yoruba-culture-customs-and-institutions",
      "practiceTitle": "Àṣà, Ìṣe, Ẹ̀sìn Ìbílẹ̀ àti Ìgbéyàwó Yorùbá (Culture, Customs & Institutions)",
      "questionCount": 11
    }
  }
};

export function getPracticeTopicForStudyTopic(subjectCode: string, studyTopicSlug: string): StudyPracticeTopicTarget | null {
  const code = subjectCode.toUpperCase();
  const subMap = STUDY_TO_PRACTICE_MAP[code] || (code === "ARB" ? STUDY_TO_PRACTICE_MAP["ARA"] : null);
  if (!subMap) return null;
  return subMap[studyTopicSlug] || subMap[studyTopicSlug.toLowerCase()] || null;
}

export function buildPracticeUrl(
  subjectCode: string,
  studyTopicSlug?: string,
  options?: {
    count?: number;
    autoStart?: boolean;
    returnUrl?: string;
  }
): string {
  const params = new URLSearchParams();
  const code = subjectCode.toUpperCase();
  params.set("subject", code);

  if (studyTopicSlug) {
    const target = getPracticeTopicForStudyTopic(code, studyTopicSlug);
    if (target?.practiceSlug) {
      params.set("topic", target.practiceSlug);
    } else {
      params.set("topic", studyTopicSlug);
    }
    params.set("studySubject", code);
    params.set("studyTopic", studyTopicSlug);
    const returnUrl =
      options?.returnUrl ||
      `/study?subject=${encodeURIComponent(code)}&topic=${encodeURIComponent(studyTopicSlug)}`;
    params.set("returnUrl", returnUrl);
  }

  const count = options?.count ?? 5;
  params.set("count", String(count));

  if (options?.autoStart !== false) {
    params.set("autostart", "true");
  }

  return "/practice/?" + params.toString();
}

export function getStudyNoteUrl(
  subjectCode?: string,
  topicSlugOrTitle?: string,
  studyTopicSlug?: string,
  studySubjectCode?: string
): string {
  const subj = (studySubjectCode || subjectCode || "ENG").toUpperCase();
  if (studyTopicSlug) {
    return `/study/?subject=${encodeURIComponent(subj)}&topic=${encodeURIComponent(studyTopicSlug)}`;
  }
  if (topicSlugOrTitle) {
    const cleanSlug = topicSlugOrTitle.toLowerCase().trim();
    const cleanTarget = topicSlugOrTitle.toLowerCase().replace(/[-_()]/g, " ").trim();

    const studySub = (rawStudyData as Array<{ code: string; topics: Array<{ slug: string; title: string }> }>).find(
      (s) => s.code.toUpperCase() === subj
    );
    if (studySub && Array.isArray(studySub.topics)) {
      // 1. Direct slug match in study topics
      const bySlug = studySub.topics.find((t) => t.slug.toLowerCase() === cleanSlug);
      if (bySlug) return `/study/?subject=${encodeURIComponent(subj)}&topic=${encodeURIComponent(bySlug.slug)}`;

      // 2. High-specificity subject-aware domain heuristics (covers top tested JAMB sections)
      if (subj === "ENG") {
        if (cleanTarget.includes("novel") || cleanTarget.includes("lekki") || cleanTarget.includes("headmaster")) {
          return `/study/?subject=ENG&topic=the-prescribed-reading-text`;
        }
        if (cleanTarget.includes("comprehension") || cleanTarget.includes("passage")) {
          return `/study/?subject=ENG&topic=reading-comprehension-mastery`;
        }
        if (cleanTarget.includes("cloze")) {
          return `/study/?subject=ENG&topic=the-cloze-passage`;
        }
        if (cleanTarget.includes("lexis") || cleanTarget.includes("structure") || cleanTarget.includes("concord")) {
          return `/study/?subject=ENG&topic=lexical-and-grammatical-concord`;
        }
        if (cleanTarget.includes("antonym")) {
          return `/study/?subject=ENG&topic=antonyms`;
        }
        if (cleanTarget.includes("synonym")) {
          return `/study/?subject=ENG&topic=synonyms`;
        }
        if (cleanTarget.includes("stress")) {
          return `/study/?subject=ENG&topic=word-stress`;
        }
        if (cleanTarget.includes("consonant")) {
          return `/study/?subject=ENG&topic=consonant-sounds-and-silent-letters`;
        }
        if (cleanTarget.includes("vowel")) {
          return `/study/?subject=ENG&topic=vowel-sounds`;
        }
        if (cleanTarget.includes("idiom") || cleanTarget.includes("figurative")) {
          return `/study/?subject=ENG&topic=sentence-interpretation-and-idioms`;
        }
      }

      // 3. Exact or substring title match
      const byTitle = studySub.topics.find((t) => {
        const titleLower = t.title.toLowerCase();
        return titleLower.includes(cleanTarget) || cleanTarget.includes(titleLower);
      });
      if (byTitle) return `/study/?subject=${encodeURIComponent(subj)}&topic=${encodeURIComponent(byTitle.slug)}`;

      // 4. Keyword matching
      const keywords = cleanTarget.split(" ").filter((w) => w.length > 3 && !["the", "and", "for", "with", "from"].includes(w));
      const byKeyword = studySub.topics.find((t) => {
        const titleLower = t.title.toLowerCase();
        return keywords.some((kw) => titleLower.includes(kw));
      });
      if (byKeyword) return `/study/?subject=${encodeURIComponent(subj)}&topic=${encodeURIComponent(byKeyword.slug)}`;
    }

    // 5. Syllabus bridge reverse lookup
    const subMap = STUDY_TO_PRACTICE_MAP[subj] || (subj === "ARB" ? STUDY_TO_PRACTICE_MAP["ARA"] : null);
    if (subMap) {
      for (const [sSlug, target] of Object.entries(subMap)) {
        if (target.practiceSlug && target.practiceSlug.toLowerCase() === cleanSlug) {
          return `/study/?subject=${encodeURIComponent(subj)}&topic=${encodeURIComponent(sSlug)}`;
        }
      }
    }
  }
  return `/study/?subject=${encodeURIComponent(subj)}`;
}
