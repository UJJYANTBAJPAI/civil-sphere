const subjectsData = {
  history: {
    id: "history",
    name: "History",
    description: "Ancient, Medieval and Modern Indian History.",
    chapters: [
      {
        id: "ancient-history",
        title: "Ancient History",
        description: "Indus Valley Civilization, Vedic Age, Buddhism & Jainism.",
        syllabus: [
          "Prehistoric Period: Palaeolithic, Mesolithic, Neolithic and Chalcolithic.",
          "Indus Valley Civilization: Major sites, town planning, economy, and decline.",
          "Vedic Period: Early & Later Vedic ages, socio-religious life, literature.",
          "Rise of Mahajanapadas and Magadha Empire.",
          "Buddhism and Jainism: Teachings, councils, and contribution to art/culture.",
          "Mauryan Empire: Chandragupta, Ashoka's Dhamma, administration, and art.",
          "Post-Mauryan and Gupta Age: Administrative system, literature, science, and golden era."
        ],
        content: "Ancient Indian History forms a critical foundation for the UPSC exam. Focus areas include the architectural layouts of Harappa and Mohenjo-daro, the philosophical shifts during the Upanishadic era, and the cultural synthesis under the Guptas. Always trace the evolution of socio-economic setups, trade routes, and coinages across dynasties."
      },
      {
        id: "medieval-history",
        title: "Medieval History",
        description: "Delhi Sultanate, Mughal Empire, and Bhakti Movement.",
        syllabus: [
          "Early Medieval Period: Tripartite struggle, Chola administration and maritime trade.",
          "Delhi Sultanate: Slave, Khilji, Tughlaq, Sayyid, and Lodi dynasties.",
          "Sultanate Administration: Iqta system, market reforms (Alauddin Khilji), and architecture.",
          "Vijayanagar and Bahmani Kingdoms: Administrative systems, foreign travelers' accounts.",
          "Bhakti and Sufi Movements: Key saints (Kabir, Nanak, Mirabai), principles, and impact.",
          "Mughal Empire: Babur to Aurangzeb, Mansabdari system, land revenue reforms (Todar Mal).",
          "Mughal Art & Architecture: Evolution of monuments, painting styles, and literary works."
        ],
        content: "Medieval Indian History connects ancient traditions with modern trends. Focus on administrative institutions like the Mansabdari system, revenue divisions like Zabti, and the Chola local self-government. Pay high attention to temple architecture (Dravida vs Nagara) and Indo-Islamic architecture monuments."
      },
      {
        id: "modern-history",
        title: "Modern History",
        description: "Freedom Struggle & Independence.",
        syllabus: [
          "Decline of Mughals and Rise of Autonomous States.",
          "Expansion and Consolidation of British Rule (1757-1857).",
          "Economic Impact of British Rule: Land revenue systems, drain of wealth, deindustrialization.",
          "Revolt of 1857: Causes, key centers, leaders, reasons for failure, and aftermath.",
          "Socio-Religious Reform Movements: Raja Ram Mohan Roy, Jyotirao Phule, Swami Vivekananda.",
          "Indian National Congress: Moderate phase (1885-1905) vs. Extremist phase (1905-1915).",
          "Gandhian Era: Non-Cooperation, Civil Disobedience, Quit India Movements.",
          "Revolutionary Nationalists, Partition, and Integration of Indian States."
        ],
        content: "Modern History has the highest weightage among history segments. Analyze the constitutional experiments (Acts of 1909, 1919, 1935), peasant and tribal uprisings (Santhal, Munda), and the role of vernacular newspapers in raising nationalist consciousness. Make detailed timelines of events from 1857 to 1947."
      },
      {
        id: "important-wars",
        title: "Important Wars",
        description: "Major Battles in Indian History.",
        syllabus: [
          "Ancient Battles: Battle of the Ten Kings, Kalinga War, Battle of Hydaspes.",
          "Medieval Battles: Tarain (I & II), Panipat (I, II, III), Talikota, Haldighati.",
          "Anglo-Mysore and Anglo-Maratha Wars: Treaties, military tactics, consequences.",
          "Carnatic Wars: Anglo-French rivalry in India, Treaty of Aix-la-Chapelle.",
          "Plassey (1757) and Buxar (1764): Establishment of British political hegemony.",
          "Anglo-Sikh Wars: Annexation of Punjab, Treaty of Lahore."
        ],
        content: "Understanding wars is not about memorizing troop sizes, but analyzing the geopolitical causes, military strategy changes, and the treaties signed post-conflict. For example, the Battle of Buxar granted Diwani rights of Bengal, Bihar, and Odisha to the East India Company, turning a trading company into a sovereign administrative power."
      }
    ]
  },
  geography: {
    id: "geography",
    name: "Geography",
    description: "Indian and World Geography Notes.",
    chapters: [
      {
        id: "physical-geography",
        title: "Physical Geography",
        description: "Mountains, Plateaus, Rivers, Climatology.",
        syllabus: [
          "Geomorphology: Interior of the Earth, Plate Tectonics, Earthquakes, Volcanoes.",
          "Climatology: Atmosphere structure, heat budget, planetary winds, cyclones, El Nino.",
          "Oceanography: Ocean relief, temperature, salinity, ocean currents, tides.",
          "Biogeography: Soil profiles, world vegetation zones, biomes."
        ],
        content: "Physical geography concepts require clear visualization. Make sure to master pressure belts, atmospheric circulation cells (Hadley, Ferrel, Polar), wave dynamics, and landforms created by rivers, glaciers, and wind erosion."
      },
      {
        id: "indian-geography",
        title: "Indian Geography",
        description: "States, Climate, Soil, Resources & Vegetation.",
        syllabus: [
          "Physiographic Divisions: Himalayas, Peninsular Plateau, Northern Plains, Coasts & Islands.",
          "Drainage System: Himalayan rivers vs. Peninsular rivers, river valley projects.",
          "Indian Monsoon: Mechanism, onset, retreat, and role of Jet Streams and IOD.",
          "Resources and Agriculture: Mineral distribution, soil types, cropping patterns, irrigation."
        ],
        content: "Focus on mapping rivers, their tributaries, national parks located on them, and the distribution of critical metallic and non-metallic minerals (Manganese, Iron Ore, Coal, Bauxite) across major cratons."
      },
      {
        id: "world-geography",
        title: "World Geography",
        description: "Continents, Oceans, Climatic Zones.",
        syllabus: [
          "Major Mountain Ranges, Deserts, Plains, and Rivers of the World.",
          "Global Climatic Regions: Mediterranean, Equatorial, Monsoon, Taiga, Tundra.",
          "International Straits, Canals, and Maritime Trade Routes.",
          "Major Industrial Clusters and Agricultural Zones globally."
        ],
        content: "World geography questions are closely linked to current events. Keep track of geographical features in news (e.g., Red Sea, Black Sea, Bab-el-Mandeb, Strait of Hormuz). Practice identifying trans-national geographical features."
      },
      {
        id: "maps",
        title: "Maps",
        description: "Important UPSC Mapping Locations.",
        syllabus: [
          "Indian Mapping: Mountain passes, river channels, Ramsar sites, Biosphere reserves.",
          "World Mapping: Disputed boundaries, major seas, choke points, capital cities.",
          "Mapping of important industrial, mineral, and cultural heritage sites."
        ],
        content: "Mapping requires active practice. Draw blank maps of India and the world. Mark the Tropic of Cancer, Standard Meridian, important passes (Sela, Nathu La, Zoji La), and locations of major ongoing global conflicts."
      }
    ]
  },
  economy: {
    id: "economy",
    name: "Economy",
    description: "Indian Economy for UPSC Preparation.",
    chapters: [
      {
        id: "gdp",
        title: "GDP & National Income",
        description: "Gross Domestic Product, GNP, NNP concepts.",
        syllabus: [
          "Concepts of National Income: GDP, NDP, GNP, NNP at Factor Cost vs. Market Price.",
          "Methods of calculating GDP: Value Added, Expenditure, and Income methods.",
          "Real GDP vs. Nominal GDP, GDP Deflator, Purchasing Power Parity (PPP).",
          "Sectors of the Economy: Primary, Secondary, Tertiary, and emerging Quaternary/Quinary."
        ],
        content: "Focus on the transition of India's GDP calculation base year and methodology (GVA at basic prices). Understand how nominal GDP is adjusted for inflation using the deflator to compute real growth rates."
      },
      {
        id: "inflation",
        title: "Inflation",
        description: "Inflation & Price Index.",
        syllabus: [
          "Types of Inflation: Demand-pull, Cost-push, Structural, Core, and Head-line inflation.",
          "Measurement: Wholesale Price Index (WPI) vs. Consumer Price Index (CPI).",
          "Effects of Inflation on different classes (debtors, creditors, savings).",
          "Monetary Policy Committee (MPC) guidelines, Repo rate, Reverse Repo, SDF, MSF."
        ],
        content: "Study the composition and weightages of items in CPI and WPI (e.g., food & beverages having high weight in CPI). Master how the Reserve Bank of India manages liquidity using quantitative tools to maintain inflation within the target band (4% +/- 2%)."
      },
      {
        id: "budget",
        title: "Budget",
        description: "Union Budget Notes.",
        syllabus: [
          "Constitutional provisions: Article 112 (Annual Financial Statement).",
          "Structure of the Budget: Revenue Account vs. Capital Account.",
          "Deficit Metrics: Fiscal Deficit, Revenue Deficit, Primary Deficit, Effective Revenue Deficit.",
          "FRBM Act: Targets, escape clauses, and debt-to-GDP ratios."
        ],
        content: "Analyze the budgetary allocations, revenue receipts (tax vs non-tax), capital expenditures, and borrowing dependencies. Focus on the concept of crowd-out, fiscal consolidation, and capital asset creation."
      },
      {
        id: "economic-survey",
        title: "Economic Survey",
        description: "Latest Economic Survey Insights.",
        syllabus: [
          "Analysis of macro-economic indicators of the preceding fiscal year.",
          "Sectoral analysis: Agriculture, Services, Industry, External Sector.",
          "Policy recommendations, reforms, and future growth projections."
        ],
        content: "The Economic Survey provides official government perspectives and analytical themes. Pay close attention to themes like public digital infrastructure, private investment trends, exports, and sustainable development goals."
      }
    ]
  },
  environment: {
    id: "environment",
    name: "Environment",
    description: "Ecology, Biodiversity and Climate Change.",
    chapters: [
      {
        id: "national-parks",
        title: "National Parks",
        description: "All National Parks.",
        syllabus: [
          "Wildlife Protection Act, 1972: Categorization of protected areas.",
          "National Parks vs. Wildlife Sanctuaries vs. Biosphere Reserves.",
          "Key National Parks: Location, endemic flora & fauna, major rivers passing through."
        ],
        content: "Focus on the geographic location, vegetation type, and key species of major parks. (e.g., Kaziranga - One-horned Rhino, Keibul Lamjao - Sangai deer, Namdapha - Flying squirrel). Make mapping cards for major reserves."
      },
      {
        id: "tiger-reserves",
        title: "Tiger Reserves",
        description: "Project Tiger.",
        syllabus: [
          "Project Tiger (1973): Structure, funding, and NTCA role.",
          "Core-buffer strategy, M-STrIPES monitoring system.",
          "Tiger Census methodology, latest population trends, and newly added reserves."
        ],
        content: "Memorize the list of recent tiger reserves. Focus on corridor connectivity, human-wildlife conflict resolution, and the significance of Tx2 international award winning reserves."
      },
      {
        id: "ramsar-sites",
        title: "Ramsar Sites",
        description: "Wetlands of India.",
        syllabus: [
          "Ramsar Convention (1971): Classification of wetlands.",
          "Montreux Record: Wetlands under threat (Loktak lake, Keoladeo National Park).",
          "Ecological functions of wetlands, conservation programs in India."
        ],
        content: "Know the geographic coordinates and ecological details of recently designated Ramsar sites. Understand the criteria used for declaring a wetland a Ramsar site of international importance."
      },
      {
        id: "climate-change",
        title: "Climate Change",
        description: "UNFCCC & COP Meetings.",
        syllabus: [
          "UNFCCC (1992), Kyoto Protocol, Paris Agreement (COP21) - NDC targets.",
          "Major Greenhouse Gases, Global Warming Potential, carbon sinks.",
          "Recent COPs: Key outcomes, initiatives (e.g., ISA, Coalition for Disaster Resilient Infrastructure)."
        ],
        content: "Pay high attention to India's updated Panchamrit targets (non-fossil fuel capacity, carbon intensity reduction, net zero by 2070). Focus on international carbon markets and climate finance definitions."
      }
    ]
  },
  "science-tech": {
    id: "science-tech",
    name: "Science & Technology",
    description: "Latest Science and Technology Notes.",
    chapters: [
      {
        id: "space-tech",
        title: "Space Technology",
        description: "ISRO Space Missions.",
        syllabus: [
          "Orbits: LEO, MEO, GEO, GSO, Sun-Synchronous orbits.",
          "Launch Vehicles: PSLV, GSLV, GSLV Mk III (LVM3), SSLV, Reusable launchers.",
          "Major Missions: Chandrayaan series, Gaganyaan, Aditya-L1, Shukrayaan, NISAR."
        ],
        content: "Understand basic orbital dynamics, fuel types (solid, liquid, cryogenic), and the payloads of major exploratory missions. Focus on commercial arms of ISRO (NSIL) and private space sector reforms."
      },
      {
        id: "defense-tech",
        title: "Defense Technology",
        description: "Defense Systems.",
        syllabus: [
          "Integrated Guided Missile Development Program (IGMDP): Prithvi, Agni, Trishul, Nag, Akash.",
          "Submarines & Aircraft Carriers: INS Vikrant, Arihant class, Project 75.",
          "Fighter aircraft, stealth technologies, radar systems (NETRA, Swathi)."
        ],
        content: "Focus on Indigenization of defense. Study the classification of missiles (Ballistic vs Cruise, Ramjet vs Scramjet engines) and various air defense shields (S-400, Iron Dome, NASAMS)."
      },
      {
        id: "ai",
        title: "Artificial Intelligence",
        description: "AI & Machine Learning.",
        syllabus: [
          "AI, Machine Learning, Deep Learning, Generative AI (LLMs).",
          "Applications of AI in Healthcare, Agriculture, Security, Governance.",
          "Ethical concerns, algorithmic bias, deepfakes, copyright issues, and regulations."
        ],
        content: "UPSC focuses on the application, policy and regulatory aspects of technology. Study India's National Strategy for AI (AI for All) and global initiatives like GPAI (Global Partnership on AI)."
      },
      {
        id: "biotechnology",
        title: "Biotechnology",
        description: "Genetics & Biotech.",
        syllabus: [
          "Recombinant DNA Technology, Cloning, Gene therapy.",
          "CRISPR-Cas9 gene editing, Three-parent baby, stem cell applications.",
          "GM Crops: Bt Cotton, Bt Brinjal, GM Mustard status in India."
        ],
        content: "Understand the biological mechanisms of gene editing, the regulatory framework in India (GEAC under MoEFCC), and the difference between somatic and germline gene therapy."
      }
    ]
  },
  "international-relations": {
    id: "international-relations",
    name: "International Relations",
    description: "International Organizations and Foreign Policy.",
    chapters: [
      {
        id: "UN",
        title: "United Nations",
        description: "UN and its Agencies.",
        syllabus: [
          "UN Charter, General Assembly, Security Council (UNSC) reforms, Veto power.",
          "Specialized agencies: UNESCO, WHO, IMF, World Bank, WTO.",
          "UN Peacekeeping Operations, India's contribution, and geopolitical challenges."
        ],
        content: "Analyze the need for UNSC expansion, G4 proposals, Coffee Club opposition, and WTO's dispute settlement mechanism crisis. Link these with India's diplomatic standpoints."
      },
      {
        id: "G20",
        title: "G20",
        description: "Group of Twenty.",
        syllabus: [
          "Origin, members, working tracks (Sherpa track, Financial track).",
          "New Delhi Leaders' Declaration: Key outcomes, inclusion of African Union.",
          "Geopolitical consensus, debt restructuring, biofuel alliance."
        ],
        content: "Study G20's role in global financial governance, global south leadership, and India's push for multilateralism. Know all the member countries (19 countries + EU + AU)."
      },
      {
        id: "BRICS",
        title: "BRICS",
        description: "BRICS Countries.",
        syllabus: [
          "Origin, summits, expansion (new member additions).",
          "New Development Bank (NDB), Contingent Reserve Arrangement (CRA).",
          "Dedollarization trends, local currency trade mechanisms."
        ],
        content: "Analyze BRICS as a counterweight to Western-led financial systems. Understand the challenges of coordination among members (especially India-China bilateral relations) and the goals of expansion."
      },
      {
        id: "QUAD",
        title: "QUAD",
        description: "QUAD Security Dialogue.",
        syllabus: [
          "Origin, member nations (India, US, Japan, Australia), key principles.",
          "Indo-Pacific strategy, maritime domain awareness, critical technologies.",
          "Comparison with AUKUS, and Chinese concerns on containment."
        ],
        content: "Understand the distinction between QUAD (non-military, plurilateral cooperation) and military alliances. Focus on the Malabar exercise, Vaccine Partnership, and supply chain resilience initiative."
      }
    ]
  },
  constitution: {
    id: "constitution",
    name: "Polity & Constitution",
    description: "Explore all Parts, Articles, Schedules and Amendments.",
    chapters: [
      {
        id: "preamble",
        title: "Preamble",
        description: "The Preamble to the Constitution of India.",
        syllabus: [
          "Source, date of adoption, key keywords: Sovereign, Socialist, Secular, Democratic, Republic.",
          "Ideals: Justice (Social, Economic, Political), Liberty, Equality, Fraternity.",
          "Is Preamble a part of the Constitution? (Berubari vs. Kesavananda Bharati cases).",
          "Amendability of the Preamble (42nd Amendment inclusions)."
        ],
        content: "The Preamble is the key to open the minds of the makers of the Constitution. Understand how it sets up the basic identity of the Indian polity and is used by the Supreme Court to interpret ambiguous constitutional provisions."
      },
      {
        id: "fundamental-rights",
        title: "Fundamental Rights",
        description: "Part III (Articles 12-35).",
        syllabus: [
          "Concept of rights, classification of Fundamental Rights (Articles 14 to 32).",
          "Article 13: Judicial Review, definition of 'law'.",
          "Exceptions to Fundamental Rights, suspension during National Emergency (Articles 358 & 359).",
          "Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto."
        ],
        content: "Fundamental Rights are justiciable and defendable by the Supreme Court. Memorize the text of Articles 14, 19, and 21. Distinguish between rights available to citizens only (Articles 15, 16, 19, 29, 30) and those available to all persons."
      },
      {
        id: "directive-principles",
        title: "Directive Principles",
        description: "Part IV (Articles 36-51).",
        syllabus: [
          "Origin (Irish Constitution), non-justiciable nature but fundamental in governance.",
          "Classification: Socialistic, Gandhian, Liberal-Intellectual principles.",
          "Conflict between Fundamental Rights and DPSP (Champakam Dorairajan to Minerva Mills)."
        ],
        content: "DPSP represents the socio-economic goals of a welfare state. Focus on Uniform Civil Code (Article 44), separation of judiciary from executive (Article 50), and promotion of international peace (Article 51)."
      },
      {
        id: "fundamental-duties",
        title: "Fundamental Duties",
        description: "Part IVA (Article 51A).",
        syllabus: [
          "Origin (USSR), Swaran Singh Committee recommendations.",
          "List of 11 Fundamental Duties, non-justiciable nature.",
          "Verma Committee on legal provisions for enforcing duties."
        ],
        content: "Fundamental Duties serve as a reminder to citizens of their responsibilities. Note that the 11th duty (education for children aged 6-14) was added by the 86th Constitutional Amendment Act, 2002."
      },
      {
        id: "schedules",
        title: "Schedules",
        description: "The 12 Schedules.",
        syllabus: [
          "Overview of Schedules 1 to 12.",
          "5th and 6th Schedules: Administration of Scheduled and Tribal Areas.",
          "7th Schedule: Union, State, and Concurrent Lists, residuary powers.",
          "10th Schedule: Anti-Defection Law, 52nd Amendment, 91st Amendment."
        ],
        content: "Understand the details of the 5th schedule (Tribal Advisory Councils) vs 6th schedule (Autonomous District Councils in Assam, Meghalaya, Tripura, Mizoram) and the role of the Governor in scheduled areas."
      },
      {
        id: "amendments",
        title: "Amendments",
        description: "Constitutional Amendments.",
        syllabus: [
          "Article 368: Procedure for amendment, types of majorities.",
          "Basic Structure Doctrine: Evolution and elements.",
          "Important Amendments: 24th, 42nd, 44th, 73rd, 74th, 97th, 101st (GST), 103rd (EWS), 105th."
        ],
        content: "Review the amendment processes: Simple majority, Special majority of Parliament, and Special majority + ratification by half of state legislatures. Memorize the major changes brought by the 42nd (Mini-Constitution) and 44th Amendments."
      },
      {
        id: "articles-1-395",
        title: "Articles 1-395",
        description: "Key Articles Guide.",
        syllabus: [
          "Executive: Articles 52-78, 153-167.",
          "Legislature: Articles 79-122, 168-212.",
          "Judiciary: Articles 124-147, 214-231.",
          "Emergency provisions: Articles 352, 356, 360."
        ],
        content: "While you don't need to memorize every single article, you must know key articles relating to the President's pardon (72), Ordinance powers (123, 213), Money Bills (110), Special powers of Rajya Sabha (249, 312), and Constitutional remedies (32, 226)."
      },
      {
        id: "case-laws",
        title: "Important Case Laws",
        description: "Major Judicial Precedents.",
        syllabus: [
          "Shankari Prasad and Sajjan Singh cases: Parliament's power to amend FR.",
          "Golaknath case (1967): Fundamental rights cannot be amended.",
          "Kesavananda Bharati case (1973): Basic Structure Doctrine.",
          "Minerva Mills (1980), SR Bommai (Article 356), Puttaswamy (Right to Privacy)."
        ],
        content: "Judicial cases trace the dynamic balance between Parliamentary sovereignty and Judicial supremacy in India. Always quote these cases in descriptive answers to back your arguments on federalism, emergency, and rights."
      }
    ]
  },
  "current-affairs": {
    id: "current-affairs",
    name: "Current Affairs",
    description: "Daily, Weekly and Monthly Current Affairs.",
    chapters: [
      {
        id: "july-15",
        title: "15 July 2026",
        description: "Daily Current Affairs Analysis.",
        syllabus: [
          "National News: New bills introduced in Parliament.",
          "Economy: RBI retail inflation trends.",
          "International: Bilateral trade summits in Southeast Asia.",
          "Science: ISRO launch schedules for the next quarter."
        ],
        content: "Daily current affairs require linking static knowledge with current events. For example, if a new bill is introduced, analyze its constitutional validity under legislative powers (Seventh Schedule) and potential impact on federalism."
      },
      {
        id: "july-14",
        title: "14 July 2026",
        description: "Important Events Compilation.",
        syllabus: [
          "Polity: Supreme Court ruling on the right to privacy in the digital age.",
          "Environment: New Ramsar sites declared in Tamil Nadu.",
          "Defense: Joint military exercise of India and France."
        ],
        content: "Analyze the environmental significance of newly designated Ramsar sites. Note the endangered species found in those wetlands, and review the guidelines of the Wetland Conservation Rules, 2017."
      },
      {
        id: "july-13",
        title: "13 July 2026",
        description: "Government Schemes Updates.",
        syllabus: [
          "Schemes: Progress of PM-KUSUM scheme for agricultural solarization.",
          "Bilateral: India-Middle East-Europe Economic Corridor (IMEC) negotiations.",
          "Technology: AI deployment guidelines in public service delivery."
        ],
        content: "For government schemes, pay close attention to: nodal ministry, target beneficiaries, funding pattern (centrally sponsored vs central sector), and key pillars of implementation."
      },
      {
        id: "monthly-compilation",
        title: "Monthly Compilation",
        description: "Complete Monthly Magazine.",
        syllabus: [
          "Consolidated Polity & Governance monthly updates.",
          "Economic developments and banking sector reforms.",
          "Environmental issues, biodiversity protection bills, and space missions.",
          "International summits, indexes, reports, and bilateral treaties."
        ],
        content: "Use monthly compilations for revision. Create summary mindmaps for major themes, and cross-reference current events with UPSC syllabus topics to write holistic GS answers."
      }
    ]
  },
  ncert: {
    id: "ncert",
    name: "NCERT Notes",
    description: "Class 6 to Class 12 NCERT Notes.",
    chapters: [
      {
        id: "class-6",
        title: "Class 6 Notes",
        description: "History (Our Pasts I), Geography (The Earth Our Habitat), Civics.",
        syllabus: [
          "History: What, Where, How and When? Earliest cities, kingdoms, Ashoka, buildings, paintings.",
          "Geography: Earth in solar system, globes, latitudes, longitudes, motions, maps, domains.",
          "Civics: Diversity, Government, Panchayati Raj, Rural/Urban administration & livelihoods."
        ],
        content: "Class 6 NCERTs lay the groundwork. Focus on terms (like Diwan, Janapadas, Sabha) and basic physical geography concepts like seasons, rotation, and revolution."
      },
      {
        id: "class-7",
        title: "Class 7 Notes",
        description: "History (Our Pasts II), Geography (Our Environment), Civics.",
        syllabus: [
          "History: New Kings/Kingdoms, Delhi Sultans, Mughals, Tribes, Devotional Paths.",
          "Geography: Inside our Earth, changes, air, water, natural vegetation & wildlife.",
          "Civics: Equality in democracy, State government, Gender, Media, Markets."
        ],
        content: "Understand the medieval state administration, ocean currents, wind circulation, and the functioning of state-level legislative assemblies."
      },
      {
        id: "class-8",
        title: "Class 8 Notes",
        description: "History (Our Pasts III), Geography (Resources & Development), Civics.",
        syllabus: [
          "History: Trade to territory, ruling countryside, tribals, 1857, women & reform.",
          "Geography: Resources, land, soil, water, agriculture, industries, human resources.",
          "Civics: Constitution, Secularism, Parliament, Judiciary, Marginalization."
        ],
        content: "Class 8 notes introduce colonial economic policies, resources categorization, and basic structures of the Indian judicial system."
      },
      {
        id: "class-9",
        title: "Class 9 Notes",
        description: "History, Geography, Economics, Civics.",
        syllabus: [
          "History: French Revolution, Socialism in Europe, Nazism, Forest Society.",
          "Geography: India size & location, physical features, drainage, climate, population.",
          "Economics: Story of Palampur, people as resource, poverty, food security.",
          "Civics: What is democracy? Constitutional design, Electoral politics, Democratic rights."
        ],
        content: "Master the physical divisions of India, core economic concepts (Poverty line, PDS, buffer stock), and global historical struggles for rights."
      },
      {
        id: "class-10",
        title: "Class 10 Notes",
        description: "History, Geography, Economics, Civics.",
        syllabus: [
          "History: Rise of Nationalism in Europe, Nationalism in India, Making of Global World.",
          "Geography: Resources, forests, water, agriculture, minerals, manufacturing, lifelines.",
          "Economics: Development, sectors of economy, money & credit, globalization.",
          "Civics: Power sharing, federalism, gender/caste/religion, political parties."
        ],
        content: "Nationalism in India is highly important (Satyagraha, Rowlatt Act, Khilafat). Study federal power-sharing models, money creation, and sectors of the domestic economy."
      },
      {
        id: "class-11",
        title: "Class 11 Notes",
        description: "History, Geography, Economics, Polity.",
        syllabus: [
          "Polity: Indian Constitution at Work, Political Theory.",
          "Geography: Fundamentals of Physical Geography, India Physical Environment.",
          "Economics: Indian Economic Development (1947-1990, reforms since 1991)."
        ],
        content: "Class 11 NCERTs are the most critical source for UPSC. Pay extreme attention to the chapters on climatology, geomorphology, constitutional amendments, and the 1991 LPG reforms."
      },
      {
        id: "class-12",
        title: "Class 12 Notes",
        description: "History (Themes in Indian History I, II, III), Micro/Macro Economics.",
        syllabus: [
          "History: Harappan archaeology, caste & class, bhakti-sufi, colonial cities, partition.",
          "Economics: National Income, money and banking, balance of payments, open economy.",
          "Polity: Contemporary World Politics, Politics in India since Independence."
        ],
        content: "Focus on Macroeconomics (calculating income, fiscal policy multiplier) and Themes in Indian History (archaeological findings, travelers' writings)."
      }
    ]
  },
  downloads: {
    id: "downloads",
    name: "Downloads",
    description: "Download Important UPSC PDFs.",
    chapters: [
      {
        id: "ncert-notes",
        title: "NCERT Notes",
        description: "Class 6-12 consolidated notes.",
        syllabus: ["Comprehensive compilation of Social Science, History, Polity, Geography and Economics NCERT chapters."],
        content: "NCERTs are the base. Access all consolidated notes categorized by class and subject here."
      },
      {
        id: "constitution-pdf",
        title: "Indian Constitution",
        description: "Complete Constitution PDF.",
        syllabus: ["Complete Articles 1 to 395, Schedules, and all Constitutional Amendments up to the latest date."],
        content: "Download the bare act along with critical commentaries and landmark judgments."
      },
      {
        id: "current-affairs-july",
        title: "Current Affairs",
        description: "Monthly Compilation.",
        syllabus: ["Complete study notes for July 2026 national events, economic reviews, and climate targets."],
        content: "A monthly compilation covering GS-I, GS-II, GS-III, and GS-IV papers."
      },
      {
        id: "pyq-compilation",
        title: "Previous Year Questions",
        description: "UPSC GS Prelims PYQ compilation.",
        syllabus: ["Last 10 years of UPSC Civil Services Examination Prelims General Studies Paper I questions with detailed answers."],
        content: "Analyzing PYQs is the key to understanding UPSC's questioning patterns. Study these to refine your focus."
      }
    ]
  }
};

module.exports = subjectsData;
