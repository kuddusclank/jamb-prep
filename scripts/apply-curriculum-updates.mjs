import fs from 'fs';
import path from 'path';

const studyDataPath = path.resolve('jambprep/src/lib/study/study-data.json');
const rawData = fs.readFileSync(studyDataPath, 'utf8');
const studyData = JSON.parse(rawData);

// 1. Update Mathematics (MTH)
const mth = studyData.find(s => s.code === 'MTH');
if (mth) {
  const existingGap = mth.topics.find(t => t.slug === 'fractions-decimals-and-approximations');
  if (!existingGap) {
    const fractionsTopic = {
      id: 'mth-00-fractions-decimals-and-approximations',
      slug: 'fractions-decimals-and-approximations',
      title: 'Fractions, Decimals, Percentages & Approximations',
      order: 1,
      readingTimeMinutes: 5,
      subtopics: [
        'Fractions and Recurring Decimals',
        'Percentages, Profit and Loss',
        'Standard Form and Scientific Notation',
        'Significant Figures and Decimal Approximations'
      ],
      content: "- **Types of Fractions & Operations:**\n  - *Proper Fraction:* Numerator $<$ Denominator (e.g., $\\frac{3}{7}$).\n  - *Improper Fraction:* Numerator $\\ge$ Denominator (e.g., $\\frac{9}{4} = 2\\frac{1}{4}$).\n  - *Multiplication & Division Rule:* $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{ad}{bc}$.\n- **Converting Recurring Decimals to Rational Fractions ($p/q$):**\n  - Let $x = 0.\\overline{36} = 0.363636\\dots$\n  - Multiply by $10^2 = 100$: $100x = 36.363636\\dots$\n  - Subtract: $100x - x = 36 \\implies 99x = 36 \\implies x = \\frac{36}{99} = \\frac{4}{11}$.\n- **Standard Form (Scientific Notation):**\n  - Written as $A \\times 10^n$ where $1 \\le A < 10$ and $n$ is an integer.\n  - Example: $0.000458 = 4.58 \\times 10^{-4}$; $3,450,000 = 3.45 \\times 10^6$.\n- **Significant Figures (s.f.) & Decimal Places (d.p.):**\n  - Non-zero digits are always significant.\n  - Leading zeros are NEVER significant: $0.00405$ has $3$ s.f. ($4, 0, 5$).\n  - Trailing zeros after a decimal point ARE significant: $2.500$ has $4$ s.f.\n  - *Rounding Rule:* If the next digit is $\\ge 5$, round up (+1); if $< 5$, round down (leave unchanged).\n- **Percentages, Profit, Loss & Error Calculations:**\n  - *Percentage Profit / Loss:* $\\frac{\\text{Profit or Loss}}{\\text{Cost Price (CP)}} \\times 100\\%$.\n  - *Percentage Error:* $\\frac{|\\text{Recorded Value} - \\text{True Value}|}{\\text{True Value}} \\times 100\\%$.\n  - *Simple Interest:* $I = \\frac{P \\times R \\times T}{100}$, where $A = P + I$."
    };
    mth.topics.unshift(fractionsTopic);
    // Renumber orders
    mth.topics.forEach((t, i) => {
      t.order = i + 1;
    });
    mth.totalTopics = mth.topics.length;
    console.log('MTH updated: totalTopics =', mth.totalTopics);
  }
}

// 2. Update Commerce (COM)
const com = studyData.find(s => s.code === 'COM');
if (com) {
  const existingGap = com.topics.find(t => t.slug === 'marketing-and-sales-promotion');
  if (!existingGap) {
    const marketingTopic = {
      id: 'com-10-marketing-and-sales-promotion',
      slug: 'marketing-and-sales-promotion',
      title: 'Marketing Mix, Advertising and Sales Promotion',
      order: 10,
      readingTimeMinutes: 6,
      subtopics: [
        'The 4 Ps of Marketing Mix',
        'Product Life Cycle and Pricing Strategies',
        'Types of Advertising and Media Channels',
        'Sales Promotion Tactics and Market Segmentation'
      ],
      content: "- **Marketing vs. Selling:**\n  - *Selling:* Focuses on seller needs; converting goods into cash.\n  - *Marketing:* Customer-centric; identifying, anticipating, and satisfying consumer requirements profitably through research, product development, pricing, distribution, and promotion.\n- **The 4 Ps of Marketing Mix:**\n  1. **Product:** Design, branding, packaging, trademarks, quality, warranties, and after-sales service.\n     - *Product Life Cycle (PLC):* Introduction $\\to$ Growth $\\to$ Maturity $\\to$ Decline.\n  2. **Price:** Monetary valuation placed on a good or service.\n     - *Strategies:* Market Skimming (initial high price for early adopters), Penetration Pricing (low entry price to capture market share), Cost-Plus (unit cost + markup), Psychological Pricing (₦4,999 vs ₦5,000).\n  3. **Place (Distribution):** Moving goods from producer to final consumer (direct vs. indirect channels with wholesalers and retailers).\n  4. **Promotion:** Communication mix: Advertising, Sales Promotion, Personal Selling, and Public Relations (PR).\n- **Advertising:**\n  - Non-personal, paid promotion by an identified sponsor.\n  - *Types:* Informative (educating the market), Persuasive / Competitive (brand superiority), Reminder (maintaining brand awareness), Institutional / Corporate (promoting company goodwill and trust).\n  - *Media:* Newspapers, trade magazines, television (audio-visual impact), radio (widest rural penetration), billboards, digital/social media.\n- **Sales Promotion:**\n  - Short-term incentives to stimulate immediate buying (free samples, coupons, BOGOF, trade discounts, competitions, point-of-sale displays).\n  - *Key Exam Distinction:* Advertising builds **long-term brand equity and reputation**, while sales promotion triggers a **short-term sales surge**.\n- **Personal Selling & Public Relations:**\n  - *Personal Selling:* Direct oral presentation to prospects; high cost per contact, instant feedback.\n  - *Public Relations (PR):* Building and sustaining positive mutual goodwill between a firm and its various publics."
    };
    com.topics.push(marketingTopic);
    com.topics.forEach((t, i) => { t.order = i + 1; });
    com.totalTopics = com.topics.length;
    console.log('COM updated: totalTopics =', com.totalTopics);
  }
}

// 3. Update Geography (GEO)
const geo = studyData.find(s => s.code === 'GEO');
if (geo) {
  const geoGaps = [
    {
      id: 'geo-09-surveying-and-map-techniques',
      slug: 'surveying-and-map-techniques',
      title: 'Surveying Instruments and Map Making Techniques',
      order: 9,
      readingTimeMinutes: 5,
      subtopics: [
        'Principles of Land Surveying',
        'Survey Instruments (Gunter Chain, Theodolite, Compass)',
        'Traversing, Leveling and Benchmarks',
        'Aerial Photogrammetry and Remote Sensing / GIS'
      ],
      content: "- **Fundamentals of Land Surveying:**\n  - The measurement of dimensions, positions, and elevations of surface features on Earth.\n  - *Main Methods:*\n    - **Chain Surveying:** Simple linear measurement using steel tape or Gunter's chain ($66\\text{ ft} = 100\\text{ links}$); suitable for small, open flat land without angular measurement.\n    - **Prismatic Compass Surveying:** Measures magnetic bearings and angles of traverse legs.\n    - **Plane Table Surveying:** Field observation and map plotting executed concurrently in the field.\n    - **Leveling:** Determination of relative heights and vertical benchmark differences.\n- **Key Surveying Instruments & Functions:**\n  - **Gunter's Chain / Steel Tape:** Measures linear ground distances.\n  - **Prismatic Compass:** Reads magnetic bearings and azimuth angles.\n  - **Ranging Poles / Rods:** Wooden or steel rods painted in alternating red and white bands to mark stations and sight straight survey lines.\n  - **Arrows / Pins:** Steel pins used to record the count of completed chain lengths on the ground.\n  - **Optical Square / Cross Staff:** Lays out perpendicular ($90^\\circ$) offsets from a baseline.\n  - **Abney Level / Clinometer:** Measures slope gradient and elevation angles of topographic features.\n  - **Theodolite:** High-precision optical instrument for measuring both horizontal and vertical angles.\n  - **Dumpy Level & Leveling Staff:** Measures precise differential ground levels.\n  - **Plumb Bob:** Suspends a weighted point to center instruments vertically over ground stations.\n- **Remote Sensing and Geographic Information Systems (GIS):**\n  - *Photogrammetry:* Aerial photography with stereoscopic overlap enabling 3D relief contouring.\n  - *Satellite Imagery & GIS:* Captures, stores, manipulates, and displays georeferenced spatial data."
    },
    {
      id: 'geo-10-soils-and-soil-properties',
      slug: 'soils-and-soil-properties',
      title: 'Soils, Soil Formation & Conservation',
      order: 10,
      readingTimeMinutes: 5,
      subtopics: [
        'Soil Composition & Jenny Equation',
        'Soil Horizons (O, A, B, C, R)',
        'Soil Texture and Ferralitic Laterites',
        'Erosion Control and Conservation Methods'
      ],
      content: "- **Soil Composition:** Mineral matter ($45\\%$), Organic matter / Humus ($5\\%$), Soil water ($25\\%$), Soil air ($25\\%$).\n- **Factors of Soil Formation ($S = f(P, C, O, R, T)$):**\n  - **Parent Material (P):** Governs initial mineral composition and texture.\n  - **Climate (C):** Temperature and rainfall regulate weathering rates and biological decomposition.\n  - **Organisms (O):** Plants and microbes supply organic humus.\n  - **Relief (R):** Steep slopes produce thin eroded soils; valleys collect deep fertile alluvium.\n  - **Time (T):** Maturity of pedogenic horizon development over centuries.\n- **The Soil Profile:**\n  - **Horizon O:** Fresh and decaying leaf litter.\n  - **Horizon A (Topsoil / Zone of Eluviation):** Humus-rich; leached of soluble minerals.\n  - **Horizon B (Subsoil / Zone of Illuviation):** Accumulation of leached clay, iron, and aluminum oxides.\n  - **Horizon C:** Partially weathered parent bedrock fragments.\n  - **Horizon R:** Unaltered solid bedrock.\n- **Soil Types & Properties:**\n  - *Sand:* Large particles ($>0.02\\text{ mm}$), high porosity and drainage, low nutrient retention.\n  - *Clay:* Microscopic particles ($<0.002\\text{ mm}$), high water-holding capacity, poorly aerated, prone to waterlogging.\n  - *Loam:* Balanced sand, silt, and clay; ideal agricultural soil.\n  - *Laterites:* Deeply leached reddish tropical soils rich in iron and aluminum sesquioxides; harden into brick-like crusts on exposure.\n- **Soil Conservation:**\n  - Contour plowing, terracing, strip cropping, crop rotation with nitrogen-fixing legumes, shelterbelts (windbreaks in northern Nigeria), mulching, and afforestation."
    },
    {
      id: 'geo-11-ecosystems-and-biomes',
      slug: 'ecosystems-and-biomes',
      title: 'Ecosystems, Biomes & Environmental Interdependence',
      order: 11,
      readingTimeMinutes: 5,
      subtopics: [
        'Abiotic and Biotic Components',
        'Food Chains, Trophic Levels and 10% Rule',
        'Major World Biomes (Rainforest, Savanna, Desert, Tundra)',
        'Desertification and Global Warming'
      ],
      content: "- **Ecosystem Components:**\n  - *Abiotic:* Sunlight, temperature, water, atmospheric gases, soil minerals, and pH.\n  - *Biotic:* Producers (green plants performing photosynthesis), Consumers (herbivores, carnivores, omnivores), and Decomposers (bacteria and fungi recycling nutrients).\n- **Trophic Dynamics & Energy Flow:**\n  - *Food Chain:* Linear energy sequence (Grass $\\to$ Grasshopper $\\to$ Frog $\\to$ Snake $\\to$ Hawk).\n  - *Food Web:* Interconnected network of multiple food chains in a biological community.\n  - *Energy Pyramid & 10% Rule:* Only approx. $10\\%$ of energy transfers to the next trophic level; $90\\%$ is dissipated as metabolic heat.\n- **Major Terrestrial Biomes:**\n  - *Tropical Rainforest (Selva):* Multi-layered dense canopy, high rainfall ($>2,000\\text{ mm}$), buttress roots, lianas, highest biodiversity.\n  - *Savanna Grassland:* Wet and dry seasons; tall grasses, drought-resistant baobab and acacia; home to large grazing herbivores.\n  - *Hot Desert:* Extreme temperatures, $<250\\text{ mm}$ rain, xerophytic vegetation (succulents, spines).\n  - *Temperate Grasslands:* Steppes, Prairies, Pampas, Veld.\n  - *Tundra & Taiga:* Sub-arctic boreal conifer forests (Taiga) and frozen permafrost lichens/mosses (Tundra).\n- **Environmental Concerns:**\n  - *Desertification:* Encroaching arid conditions in the Sahel due to overgrazing, deforestation, and climate shifts.\n  - *Global Warming & Climate Change:* Anthropogenic emissions of greenhouse gases ($\\text{CO}_2, \\text{CH}_4$) trapping thermal radiation."
    },
    {
      id: 'geo-12-agriculture-and-pastoral-farming',
      slug: 'agriculture-and-pastoral-farming',
      title: 'Agriculture and Pastoral Farming Systems',
      order: 12,
      readingTimeMinutes: 6,
      subtopics: [
        'Agricultural Systems in West Africa',
        'Crop Ecological Zones of Nigeria',
        'Nomadic Pastoralism and Transhumance',
        'The Tsetse Fly Belt Limit and Livestock'
      ],
      content: "- **Farming Systems in West Africa:**\n  - *Subsistence Farming:* Small acreage, traditional hoes and cutlasses, family consumption.\n  - *Shifting Cultivation / Bush Fallow:* Rotational farming allowing abandoned plots to regain natural fertility over fallow periods.\n  - *Plantation Agriculture:* Monoculture of export cash crops (oil palm, rubber, cocoa); capital-intensive.\n  - *Terrace Agriculture:* Mountain slope farming (Kofyar, Mambilla) to prevent erosion.\n  - *Irrigation Farming:* Dry-season river basin schemes (Bakolori, Kano River, Chad Basin).\n- **Ecological Crop Belts in Nigeria:**\n  - *Southern Forest Belt:* Cocoa (Ondo, Osun), Oil Palm (Imo, Edo), Rubber (Edo, Delta), Timber, Cassava, Yam.\n  - *Middle Belt (Food Basket):* Yams (Benue/Kogi), Benniseed, Soya beans, Sorghum, Cassava.\n  - *Northern Savanna Belt:* Groundnuts (Kano pyramids), Cotton, Sorghum (Guinea corn), Millet, Cowpeas, Onions, Rice.\n- **Livestock & Pastoralism:**\n  - *Nomadic Pastoralism:* Seasonal movement of herds in search of pasture and water.\n  - *Transhumance:* Seasonal movement between highland pastures (wet season) and river valleys (dry season).\n  - *The Tsetse Fly Belt Factor:* Cattle rearing is restricted to northern latitudes ($>9^\\circ\\text{N}$) because humid southern forests harbor the **Tsetse fly (*Glossina*)**, vector of fatal bovine trypanosomiasis (nagana). Dwarf Muturu and Ndama cattle possess natural trypanotolerance in the south.\n  - *Commercial Ranching:* Modern dairy/beef cattle operations (Obudu and Mambilla highlands)."
    }
  ];

  for (const gap of geoGaps) {
    if (!geo.topics.find(t => t.slug === gap.slug)) {
      geo.topics.push(gap);
    }
  }
  geo.topics.forEach((t, i) => { t.order = i + 1; });
  geo.totalTopics = geo.topics.length;
  console.log('GEO updated: totalTopics =', geo.totalTopics);
}

// 4. Update Igbo (IGB)
const igb = studyData.find(s => s.code === 'IGB');
if (igb) {
  const existingGap = igb.topics.find(t => t.slug === 'igbo-numeration-and-counting');
  if (!existingGap) {
    const numerationTopic = {
      id: 'igb-04-onugugu-na-mkpuruogugu-numeration-counting',
      slug: 'igbo-numeration-and-counting',
      title: 'Ọnụọgụgụ na Mkpụrụọgụgụ (Igbo Numeration & Counting)',
      order: 4,
      readingTimeMinutes: 5,
      subtopics: [
        'Sistem Ọdịnala na nke Ugbu A',
        'Mkpụrụọgụgụ Ndị Isi (1 ruo 10)',
        'Ọnụọgụgụ Ndị Ọzọ (Iri, Narị, Puku, Nde, Ijeri)',
        'Ọnụọgụgụ Nhazi na Mkpirisi'
      ],
      content: "- **Sistem Ọgụgụ Ọdịnala na nke Ugbu A:**\n  - *Sistem Ọdịnala (Vigesimal — Base 20):* Na-agụ site n'ọgụ (iri abụọ). Ọmụmaatụ: $40 =$ ọgụ abụọ, $60 =$ ọgụ atọ.\n  - *Sistem nke Ugbu A (Decimal — Base 10):* Ọgụgụ ụkpụrụ SPILC maka mgbakọ na mwepụ.\n- **Mkpụrụọgụgụ Ndị Isi (1 ruo 10):**\n  - $1 =$ Otu, $2 =$ Abụọ, $3 =$ Atọ, $4 =$ Anọ, $5 =$ Ise, $6 =$ Isii, $7 =$ Asaa, $8 =$ Asatọ, $9 =$ Itoolu (Iteghete), $10 =$ Iri.\n- **Ọnụọgụgụ Ndị Ọzọ:**\n  - $11 =$ Iri na otu, $12 =$ Iri na abụọ, $15 =$ Iri na ise, $19 =$ Iri na itoolu.\n  - $20 =$ Iri abụọ, $30 =$ Iri atọ, $40 =$ Iri anọ, $50 =$ Iri ise, $90 =$ Iri itoolu.\n  - $100 =$ Narị (otu narị), $200 =$ Narị abụọ, $500 =$ Narị ise.\n  - $1,000 =$ Puku (otu puku), $2,000 =$ Puku abụọ, $10,000 =$ Puku iri.\n  - $1,000,000 =$ Nde (otu nde), $1,000,000,000 =$ Ijeri (otu ijeri).\n- **Ọnụọgụgụ Nhazi (Ordinal Numbers):**\n  - Ejiri mkpụrụokwu **\"nke\"** wee na-amalite:\n    - *Nke mbụ / nke izizi (1st)*, *Nke abụọ (2nd)*, *Nke atọ (3rd)*, *Nke iri (10th)*.\n- **Nkebi / Mkpirisi (Fractions):**\n  - $\\frac{1}{2} =$ Ọkara, $\\frac{1}{4} =$ Otu ụzọ n'ụzọ anọ, $\\frac{3}{4} =$ Ụzọ atọ n'ụzọ anọ.\n- **Mgbakọ na Mwepụ (Arithmetic):**\n  - *Mgbakọ (+):* Tụkwasị / Gbakọọ ($5 + 3 = 8 \\implies \\text{Ise gbakwunyere atọ na-enye asatọ}$).\n  - *Mwepụ (-):* Wepụ ($10 - 4 = 6 \\implies \\text{Wepụ anọ n'ime iri, ọ fọdụ isii}$).\n  - *Mmụba ($\\times$):* Mụbaa ($4 \\times 3 = 12 \\implies \\text{Anọ n'ụzọ atọ na-enye iri na abụọ}$).\n  - *Nkewa ($\\div$):* Kere / Kewa ($20 \\div 5 = 4 \\implies \\text{Kewa iri abụọ ụzọ ise, ọ bụrụ anọ}$)."
    };
    igb.topics.push(numerationTopic);
    igb.topics.forEach((t, i) => { t.order = i + 1; });
    igb.totalTopics = igb.topics.length;
    console.log('IGB updated: totalTopics =', igb.totalTopics);
  }
}

// 5. Update Literature in English (LIT) African Poetry topic
const lit = studyData.find(s => s.code === 'LIT');
if (lit) {
  const africanPoetry = lit.topics.find(t => t.slug === 'key-prescribed-african-poems' || t.id === 'lit-09-key-prescribed-african-poems');
  if (africanPoetry) {
    if (!africanPoetry.content.includes('The Panic of Growing Older')) {
      africanPoetry.subtopics = [
        'Piano and Drums (Okara)',
        'The Leader and the Led (Osundare)',
        'Black Woman (Senghor)',
        'The Panic of Growing Older (Peters)',
        'The Dining Table (Hallowell)'
      ];
      africanPoetry.content += `\n- **"The Panic of Growing Older" — Lenrie Peters:**\n  - *Theme:* Biological aging, the rapid flight of time, unfulfilled youthful ambitions, and human mortality.\n  - *Progression of the Ages:*\n    - Age 20: Peak youthful hopes, dreams of conquest, and limitless possibilities.\n    - Age 30: Reality sets in; first sharp recognition of compromises and missed potential.\n    - Age 40: Acceptance and resignation; burying personal ambitions in children and domestic stability.\n    - Age 50 and beyond: Physical decline, emotional decay, and resignation to mortality.\n  - *Tone & Diction:* Melancholic, surgical, stark, reflective; free verse using sharp medical imagery.\n- **"The Dining Table" — Gbanabam Hallowell:**\n  - *Theme:* The horrors, psychological mutilation, and dehumanization of the Sierra Leonean Civil War.\n  - *The Grotesque Extended Metaphor:*\n    - The dining table — an emblem of domestic fellowship, nourishment, and peaceful family life — is inverted into a bloody battlefield and morgue.\n    - Dining guests chew bullets, drink blood, and swallow silent terror under the specter of amputations and scorched-earth violence.\n  - *Tone & Mood:* Macabre, harrowing, bitter, traumatic; invokes searing pity and condemnation of war.`;
      console.log('LIT updated: African poems extended');
    }
  }
}

fs.writeFileSync(studyDataPath, JSON.stringify(studyData, null, 2), 'utf8');
console.log('Successfully wrote updated study-data.json!');
