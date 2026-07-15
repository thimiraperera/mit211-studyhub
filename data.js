/* ============================================================
   MIT211 STUDY HUB — lecture content data
   Structured from the official MIT211 lecture slide decks.
   ============================================================ */

const LECTURES = [

// ============================================================
// LECTURE 1
// ============================================================
{
  lectureNumber: 1,
  title: "Introduction to Information Technology and Digital Ecosystems",
  learningOutcomes: [
    "Define Information Technology",
    "Distinguish IT from IS and Computer Science",
    "Explain the concept of digital ecosystems",
    "Understand the role of IT in modern organizations",
    "Identify key components of IT infrastructure",
    "Explain the effect of ICT on everyday life"
  ],
  keyTerms: [
    { term: "Information Technology (IT)", definition: "Information and Communication Technologies which enable society to create, collect, consolidate, communicate, manage, and process information in multimedia and various digital formats for different purposes, using telecommunication technologies.", simple: "All the tech — computers, phones, internet — that helps us create, store and share information." },
    { term: "ICT", definition: "Information and Communication Technology — the broad field encompassing computers, communications equipment, and related services, including telephones, cellular networks, satellite communication and broadcasting media.", simple: "IT's full name when you also count phones, TV, radio and satellites." },
    { term: "Digital Ecosystem", definition: "A network of interconnected digital technologies, organizations, users, and digital platforms/services that work together (e.g. the Apple, Google, or Amazon ecosystems).", simple: "A web of apps, devices, companies and people that all plug into each other, like Google's world of Search+Gmail+Android+Maps." },
    { term: "Information Systems (IS)", definition: "The field focused on the organizational use of IT — how businesses apply technology to their operations.", simple: "How a company actually PUTS tech to use to get work done." },
    { term: "Computer Science (CS)", definition: "The field focused on algorithms and computation — the theory and logic behind how software and computers work.", simple: "The math and logic that makes computers tick." },
    { term: "IT Infrastructure", definition: "The combined hardware, software, networks, data resources, and IT services that work together to support organizational activities.", simple: "All the building blocks — machines, programs, cables/wifi, data and support — that keep the tech running." },
    { term: "Conceptual Age", definition: "The 21st-century era where 'concept workers' (creative, right-brain thinkers) are increasingly valued, following the Agricultural, Industrial and Information Ages (from Daniel Pink's 'A Whole New Mind').", simple: "Today's era, where creativity and big-picture thinking matter as much as facts and figures." },
    { term: "E-Government", definition: "The use of ICT to enable more efficient, cost-effective, and participatory government — facilitating convenient services, greater public access to information, and more accountability.", simple: "Doing government stuff (tax, ID, permits) online instead of standing in a queue." },
    { term: "Digital Divide", definition: "The gap between people/communities who have good access to modern ICT and those who don't, raised as both an educational and social/cultural issue of ICT.", simple: "Not everyone has equal access to the internet and devices — some people get left behind." },
    { term: "Knowledge Workers", definition: "Workers characteristic of the 20th-century Information Age, whose value comes from handling and processing information.", simple: "People whose job is mainly to think with and manage information (not farm or work a factory line)." },
    { term: "E-Commerce", definition: "Buying and selling goods using the internet; helps boost the economy by making buying/selling easier and faster for customers, suppliers and employees.", simple: "Shopping and selling stuff online." }
  ],
  sections: [
    {
      heading: "What is Information Technology?",
      bullets: [
        "IT = Information and Communication Technologies that let society create, collect, consolidate, communicate, manage and process information in multimedia/digital formats using telecommunication technologies.",
        "Broad field: computers, communications equipment, and their associated services.",
        "Includes telephone, cellular networks, satellite communication, broadcasting media, and other communication forms.",
        "IT enables organizations to operate efficiently and make informed decisions."
      ]
    },
    {
      heading: "Evolution of Information Technology",
      bullets: [
        "Agricultural Age (18th century) — Farmers.",
        "Industrial Age (19th century) — Factory workers.",
        "Information Age (20th century) — Knowledge workers.",
        "Conceptual Age (21st century) — Concept workers (per Daniel Pink's 'A Whole New Mind').",
        "Later computing eras: Mainframe computing (1960s–70s) → Personal computing (1980s–90s) → Internet era (1990s–2000s) → Mobile computing (2000s–2010s) → Cloud and AI era (today).",
        "Google, Amazon, and Microsoft are built on modern IT infrastructure."
      ],
      example: "Analog technologies (old telephones, tape) use light/sound waves directly; digital technology converts everything into a universal binary model — this shift underlies the whole evolution from analog to digital."
    },
    {
      heading: "IT vs Information Systems vs Computer Science",
      bullets: [
        "Information Technology → focuses on technology infrastructure.",
        "Information Systems → focuses on organizational use of IT.",
        "Computer Science → focuses on algorithms and computation.",
        "MIT-style programs typically integrate all three perspectives."
      ]
    },
    {
      heading: "Components of IT Infrastructure",
      bullets: [
        "Hardware — physical machines/devices.",
        "Software — the programs that run on hardware.",
        "Networks — the connections that link devices together.",
        "Data resources — the information stored and used.",
        "IT services — the support and services around all of the above.",
        "These 5 components work together to support organizational activities."
      ]
    },
    {
      heading: "Digital Ecosystems",
      bullets: [
        "A digital ecosystem = interconnected digital technologies + organizations/users + digital platforms and services.",
        "Examples: Apple ecosystem, Google ecosystem, Amazon ecosystem.",
        "IT in modern organizations is used to: automate operations, communicate globally, analyze data, deliver digital services."
      ]
    },
    {
      heading: "Uses of ICT across sectors",
      bullets: [
        "Education — communication between teachers/learners, delivery of course materials, educational administration, online library services; students use the internet for study materials, notes, assignments, and discussion groups; researchers/administrators use ICT too; universities manage courses online.",
        "Banking — ICT runs the entire banking system including electronic banking; customers get 24/7 transactions; businesses save time with online banking; administrators control the banking system via ICT ('nerve center' of global banking).",
        "E-Commerce — buying/selling via the internet; boosts the economy; customers connect with suppliers, suppliers track transactions, employees communicate with customers for inquiries.",
        "Health — hospital & pharmacy management systems; efficient exchange of info between health professionals; transfer of patient records; scans/ultrasounds/ECGs use ICT for diagnosis; patients access disease/medicine info online.",
        "Agriculture — regulatory policy & governance, agricultural extension/advisory services, enhanced market access, environmentally sustainable agriculture, early warning systems (EWS) for disaster management, food safety & traceability.",
        "Government (E-Government) — more efficient/cost-effective/participatory government; convenient services; greater public access to information; more government accountability.",
        "Transportation — ICT converges with mobile networks for next-gen transport; connects transport facility, transport mode and humans in real time; GPS/Navigation, informational signage, Advanced Driver's Assistance (ADAS), sensors, Advanced Traveler Information systems; airline/train/shipping booking systems."
      ]
    },
    {
      heading: "Case Study: Amazon",
      bullets: [
        "Amazon uses a complex digital ecosystem including cloud computing, logistics systems, and AI.",
        "Discussion prompt: what technologies enable Amazon's operations?",
        "Discussion prompt: how does IT create competitive advantage?"
      ]
    },
    {
      heading: "Effect of ICT on Everyday Life",
      bullets: [
        "Positive impacts: accessibility to information (knowledge bases, archives, instant messaging/VoIP); leisure and entertainment opportunities; making social relationships; new/improved educational environments; new business relationships (communication, information management, security); new tools used in new ways.",
        "Negative impacts: job loss (economic + social consequences, loss of status/self-esteem); reduced personal interaction and privacy issues; reduced physical activity (obesity, heart disease, diabetes); organizational issues (cost, security, structural changes); education issues (digital divide, plagiarism); social/cultural issues (digital divide, ethical issues, misleading info); issues from AI's effect on the human brain."
      ]
    }
  ],
  importantFacts: [
    "4 Ages of IT evolution: Agricultural (18th c.) → Industrial (19th c.) → Information (20th c.) → Conceptual (21st c.)",
    "5 computing eras: Mainframe (1960s-70s) → Personal (1980s-90s) → Internet (1990s-2000s) → Mobile (2000s-2010s) → Cloud & AI (today)",
    "5 components of IT infrastructure: Hardware, Software, Networks, Data resources, IT services",
    "3 related-but-different fields: IT (infrastructure), IS (organizational use), CS (algorithms/computation)",
    "7 sectors of ICT use discussed: Education, Banking, E-Commerce, Health, Agriculture, Government, Transportation"
  ],
  quizQuestions: [
    { type: "mcq", question: "Which of the following best defines Information Technology?", options: ["Only the study of algorithms", "ICT that enables society to create, collect, communicate and process information using telecommunication technologies", "Only computer hardware manufacturing", "The organizational use of computers only"], answer: "ICT that enables society to create, collect, communicate and process information using telecommunication technologies", explanation: "IT is defined broadly as ICT enabling creation, collection, consolidation, communication, management and processing of information via telecommunication technologies." },
    { type: "mcq", question: "In the IT vs IS vs CS comparison, what is the primary focus of Information Systems?", options: ["Technology infrastructure", "Organizational use of IT", "Algorithms and computation", "Hardware manufacturing"], answer: "Organizational use of IT", explanation: "Information Systems focuses on how organizations apply/use IT, not the infrastructure itself or the algorithms." },
    { type: "mcq", question: "Which age comes immediately after the Industrial Age in the evolution of IT?", options: ["Conceptual Age", "Agricultural Age", "Information Age", "Mobile Age"], answer: "Information Age", explanation: "The order is Agricultural → Industrial → Information → Conceptual." },
    { type: "truefalse", question: "The 5 key components of IT infrastructure are Hardware, Software, Networks, Data resources, and IT services.", options: ["True","False"], answer: "True", explanation: "These are exactly the 5 elements listed as IT infrastructure components." },
    { type: "truefalse", question: "A digital ecosystem only refers to a single company's software products.", options: ["True","False"], answer: "False", explanation: "A digital ecosystem is a broader network of interconnected technologies, organizations, users and platforms — e.g. the whole Apple, Google or Amazon ecosystem." },
    { type: "mcq", question: "In the Amazon case study, which technologies were highlighted as part of its digital ecosystem?", options: ["Cloud computing, logistics systems, and AI", "Only social media marketing", "Print advertising and radio", "Only its warehouse buildings"], answer: "Cloud computing, logistics systems, and AI", explanation: "The case study specifically calls out cloud computing, logistics systems and AI as part of Amazon's complex digital ecosystem." },
    { type: "fillblank", question: "E-Government uses ICT to enable more efficient, cost-effective, and _____ government.", answer: "participatory", explanation: "The slides define E-Government as enabling efficient, cost-effective, and participatory government." },
    { type: "mcq", question: "Which sector's ICT use includes GPS/Navigation, ADAS, and airline/train booking systems?", options: ["Agriculture", "Transportation", "Health", "Banking"], answer: "Transportation", explanation: "Transportation ICT uses include GPS/Navigation, informational signage, ADAS, sensors, and booking systems for airlines/trains/shipping." },
    { type: "mcq", question: "Which of these is listed as a NEGATIVE impact of ICT on everyday life?", options: ["New business relationships", "Opportunities for leisure and entertainment", "Reduced physical activity leading to obesity/heart disease/diabetes", "Accessibility to information"], answer: "Reduced physical activity leading to obesity/heart disease/diabetes", explanation: "Reduced physical activity (with health consequences like obesity, heart disease and diabetes) is listed under Negative Impacts; the others are Positive Impacts." },
    { type: "truefalse", question: "According to the lecture, MIT-style programs typically integrate IT, IS, and CS perspectives together.", options: ["True","False"], answer: "True", explanation: "The slide explicitly states MIT programs typically integrate all three perspectives." },
    { type: "fillblank", question: "In agriculture, ICT is used for regulatory policy, advisory services, enhanced market access, sustainable agriculture, early warning systems, and food safety & _____.", answer: "traceability", explanation: "Food safety & traceability is one of the six agriculture-related ICT uses listed." }
  ],
  flashcards: [
    { front: "Define Information Technology (IT).", back: "ICT that enables society to create, collect, consolidate, communicate, manage and process information in digital formats using telecommunication technologies." },
    { front: "What does IT focus on, vs IS, vs CS?", back: "IT = technology infrastructure. IS = organizational use of IT. CS = algorithms and computation." },
    { front: "Name the 4 'Ages' in the evolution of IT.", back: "Agricultural (18th c.) → Industrial (19th c.) → Information (20th c.) → Conceptual (21st c.)." },
    { front: "Name the 5 computing eras.", back: "Mainframe (60s-70s) → Personal (80s-90s) → Internet (90s-2000s) → Mobile (2000s-2010s) → Cloud & AI (today)." },
    { front: "What are the 5 components of IT infrastructure?", back: "Hardware, Software, Networks, Data resources, IT services." },
    { front: "What is a digital ecosystem? Give 3 examples.", back: "Interconnected digital technologies + organizations/users + platforms/services. Examples: Apple, Google, Amazon ecosystems." },
    { front: "What 4 things do organizations use IT for?", back: "Automate operations, communicate globally, analyze data, deliver digital services." },
    { front: "What is E-Government?", back: "Using ICT to make government more efficient, cost-effective and participatory — more convenient services, more public access, more accountability." },
    { front: "Name 3 positive impacts of ICT on everyday life.", back: "Any 3 of: accessibility to information, leisure/entertainment, social relationships, better education, new business relationships, new tools." },
    { front: "Name 3 negative impacts of ICT on everyday life.", back: "Any 3 of: job loss, reduced personal interaction/privacy issues, reduced physical activity, organizational issues, education issues (digital divide/plagiarism), social/cultural issues, AI's effect on the brain." },
    { front: "What technologies power Amazon's digital ecosystem (case study)?", back: "Cloud computing, logistics systems, and AI." }
  ],
  mnemonic: "Remember the 4 Ages with: 'Farm → Factory → Files → Feelings' (Agricultural → Industrial → Information → Conceptual — we went from growing crops, to running machines, to managing data, to valuing creativity). And for IT Infrastructure's 5 parts, picture 'Happy Squirrels Never Drop Snacks' → Hardware, Software, Networks, Data, Services.",
  summary: "Information Technology is the broad field of tech (hardware, software, networks, data, services) that lets us create, manage and share information — distinct from Information Systems (using IT in organizations) and Computer Science (algorithms). IT has evolved through the Agricultural → Industrial → Information → Conceptual ages, now powers 'digital ecosystems' like Apple/Google/Amazon, and touches nearly every sector of life (education, banking, health, agriculture, government, transport) — bringing big benefits but also real downsides like job loss and the digital divide."
},

// ============================================================
// LECTURE 2
// ============================================================
{
  lectureNumber: 2,
  title: "Data, Information, Knowledge and Digital Resources",
  learningOutcomes: [
    "Define data, information, knowledge, and Wisdom/Intelligence",
    "Understand data quality and the metrics of data quality",
    "Explain the Information Lifecycle",
    "Explain types of information and data-driven decision making",
    "Explain the measures of data quality"
  ],
  keyTerms: [
    { term: "Data", definition: "Raw facts and figures that, on their own, have no meaning. Can be any alphanumeric characters — text, numbers, symbols.", simple: "Random numbers/letters that mean literally nothing until you do something with them." },
    { term: "Information", definition: "Data that has been processed within a context to give it meaning; an aggregation of data that makes decision-making easier. Processing/analysis = calculations/comparisons.", simple: "Data + context + some processing (adding, sorting, comparing) = something you can actually use." },
    { term: "Knowledge", definition: "The collection of information, facts and skills a person has gained through learning or experience; it allows individuals to understand and interpret the world, and becomes embedded in documents, routines, processes, practices and norms.", simple: "Information + your own experience = actually understanding what it means and what to do about it." },
    { term: "Wisdom / Intelligence", definition: "The ability to learn, understand, and apply knowledge and skills to solve problems and adapt to new situations.", simple: "Using your knowledge to make genuinely good decisions/judgment calls." },
    { term: "DIKW Pyramid", definition: "A model showing the 4-level hierarchy: Data (collect/observe) → Information (process/organize) → Knowledge (understand/apply) → Wisdom (judge/decide, values-based decisions).", simple: "A ladder from raw facts at the bottom up to wise decisions at the top." },
    { term: "Information Lifecycle", definition: "The stages information passes through: Creation, Storage, Access, Distribution, and Archiving and Disposal.", simple: "Info is born, saved, used, shared, then eventually filed away or deleted." },
    { term: "Operational Information", definition: "Information used for day-to-day operations, such as transaction records and operational reports.", simple: "The everyday nuts-and-bolts info a business needs to function today." },
    { term: "Tactical Information", definition: "Information that supports management in short- to medium-term decision-making, like performance metrics and budget reports.", simple: "Info managers use to make this-month/this-quarter decisions." },
    { term: "Strategic Information", definition: "Information that aids long-term planning and decision-making, such as market analysis and business forecasts.", simple: "Big-picture info for years-ahead planning." },
    { term: "Data Quality Metrics", definition: "Measures used to quantify data quality, often concerning accuracy, completeness and other parameters, helping organizations assess whether data meets their needs.", simple: "A checklist/scorecard for how 'good' a dataset really is." },
    { term: "Accuracy (data quality)", definition: "The extent to which data is correct, reliable, and free from errors — data should represent the real-world value it's supposed to show.", simple: "Is the data actually right?" },
    { term: "Completeness (data quality)", definition: "All required data must be available; incomplete data can lead to misinterpretation or errors in analysis, and missing values should be identified and handled.", simple: "Is anything missing?" },
    { term: "Consistency (data quality)", definition: "The uniformity of data as it moves across networks and applications — the same data values stored in different locations should not conflict.", simple: "Does the same fact say the same thing everywhere it's stored?" },
    { term: "Timeliness (data quality)", definition: "Data should be up-to-date for the purpose it serves; stale/outdated data can mislead decision-making.", simple: "Is the data still fresh, not stale?" },
    { term: "Validity (data quality)", definition: "Data should be collected according to defined business rules/parameters and conform to the right format and range.", simple: "Does it follow the correct format/rules (e.g. a real date, not a fake one)?" },
    { term: "Uniqueness (data quality)", definition: "There should be no duplicate entries within the dataset unless intentional; duplicates can skew results and mislead conclusions.", simple: "No accidental copies of the same record." },
    { term: "Relevance (data quality)", definition: "Data should be relevant to the task at hand; unnecessary data increases storage/processing time and can introduce noise.", simple: "Is this data actually useful for what we're trying to do?" },
    { term: "Reliability (data quality)", definition: "Data should come from trusted, credible sources, ensuring it can be depended on for accuracy and consistency.", simple: "Did it come from a source you can trust?" },
    { term: "Integrity (data quality)", definition: "The relationships between data across datasets are correctly maintained — e.g. foreign keys in relational databases should correctly link to ensure referential integrity.", simple: "Do all the linked records connect up properly?" },
    { term: "Accessibility (data quality)", definition: "Data should be easily accessible and retrievable in formats that support its use, while maintaining security and privacy standards.", simple: "Can the right people actually get to the data when they need it?" },
    { term: "Traceability (data quality)", definition: "It should be possible to trace data back to its origin/source, ensuring transparency about how/where it was collected or modified.", simple: "Can you follow the data's paper trail back to where it came from?" },
    { term: "Security (data quality)", definition: "Protecting data from unauthorized access or corruption — sensitive data should have encryption, access controls, and audit trails.", simple: "Is the data locked down from people who shouldn't see it?" },
    { term: "ETL Tools", definition: "Extract, Transform, Load tools used for cleansing & transaction processing of operational and external data before it enters a data warehouse.", simple: "The tools that clean and prep raw data before it's stored properly." },
    { term: "Data Warehouse", definition: "A central database (fed by ETL tools from operational and external data, linked to metadata) that feeds multiple data marts for reporting/analysis.", simple: "The big central storage tank that all the company's data flows into." },
    { term: "Data Mart", definition: "A subset of the data warehouse, accessed via query tools, that feeds reporting/analysis/OLAP/data mining tools to produce interactive, ad-hoc, and static reports.", simple: "A smaller, focused slice of the data warehouse for a specific team or purpose." }
  ],
  sections: [
    {
      heading: "Data → Information → Knowledge → Wisdom",
      bullets: [
        "Data: raw facts/figures with no inherent meaning (e.g. 'Yes, No, Yes...', '42, 63, 96...', '111192, 111234').",
        "None of these data sets mean anything until given a CONTEXT and PROCESSED into usable form.",
        "Information: data processed within a context to give it meaning — an aggregation of data that makes decision-making easier. Processing/Analysis = Calculations/Comparisons.",
        "Knowledge: derived from information the same way information is derived from data; becomes embedded in documents, routines, processes, practices and norms; it's the collection of information/facts/skills gained through learning or experience.",
        "Wisdom/Intelligence: the ability to learn, understand and apply knowledge/skills to solve problems and adapt to new situations."
      ],
      example: "Market research: raw data 'Yes, Yes, No, Yes...' → context 'responses to: would you buy brand X at price Y?' → processed into a % → Information. A Marketing Manager then uses that % (Knowledge/Wisdom) to decide whether to raise or lower the price."
    },
    {
      heading: "Worked examples of Data → Information",
      bullets: [
        "Example 1 (survey): Raw data = Yes/No responses → Context = market research question → Processing = count yes/no → Information = %, presentable as a chart.",
        "Example 2 (marks): Raw data = 42,63,96,74,56,86 → Context = find the highest mark → Processing = sort ascending/descending → Information = ordered list, 96 is the highest.",
        "Example 3 (electric meter): Raw data = two meter readings (231193, 231235) → Context = previous & current readings → Processing = subtract → Information = 42 units used (then × price/unit = bill)."
      ]
    },
    {
      heading: "From Information to Knowledge (applying it)",
      bullets: [
        "A Marketing Manager could use the % information to decide whether to raise or lower the price of Y.",
        "A teacher could analyze exam-mark results to determine the gold medal winner of a course.",
        "Looking at the pattern of a customer's previous electric bills may reveal an abnormally low reading — suggesting they are tampering with the meter."
      ]
    },
    {
      heading: "DIKW Pyramid",
      bullets: [
        "Data (bottom): raw facts, numbers, observations, measurements — 'Collect, Observe'. Answers what/when/where/who once processed.",
        "Information: processed data, organized facts — 'Process, Organize'. Data transformed into structured, contextual format.",
        "Knowledge: applied information + experience — 'Understand, Apply'. Creates actionable insights, answers 'how'.",
        "Wisdom (top): judgment, values-based decisions — 'Judge, Decide'. Knowledge guided by values/principles for strategic choices, answers 'why'."
      ]
    },
    {
      heading: "Information Lifecycle",
      bullets: [
        "Creation: the process of generating new data or information.",
        "Storage: how information is saved/organized for future access (e.g. databases, cloud storage).",
        "Access: the ability to retrieve and use information when needed.",
        "Distribution: sharing information internally within an organization or externally with stakeholders.",
        "Archiving and Disposal: safely storing or discarding information no longer needed, considering data privacy and compliance."
      ],
      example: "Customer Order Processing: Creation (order placed online with customer/product/payment details) → Storage (order saved in a database, organized by order ID/customer/date) → Access (staff confirm payment, check inventory, prep shipping) → Distribution (order confirmation & shipping info emailed to customer) → Archiving (fulfilled order moved to an archive system for future reference/audits) → Disposal (after the retention period, archived data is securely deleted/destroyed per compliance rules)."
    },
    {
      heading: "Types of Information",
      bullets: [
        "Operational Information: day-to-day operations — transaction records, operational reports.",
        "Tactical Information: short-to-medium term management decisions — performance metrics, budget reports.",
        "Strategic Information: long-term planning/decision-making — market analysis, business forecasts."
      ]
    },
    {
      heading: "Data Quality Metrics — overview",
      bullets: [
        "Data quality metrics quantify data quality — accuracy, completeness, and other parameters.",
        "They help organizations assess the value of their data and whether it meets their needs.",
        "7 headline measures highlighted in the diagram: Accuracy, Completeness, Consistency, Validity, Timeliness, Uniqueness, Relevance — plus Reliability, Integrity, Accessibility, Traceability, and Security covered individually."
      ]
    },
    {
      heading: "The 11 Measures of Data Quality (with examples)",
      bullets: [
        "Accuracy — data represents the real-world value correctly. E.g. a customer's address must be current or deliveries fail.",
        "Completeness — all required data present. E.g. a form missing a phone number blocks SMS verification.",
        "Consistency — same value doesn't conflict across locations. E.g. a customer's age recorded as 35 in one region and 38 in another confuses algorithms.",
        "Timeliness — data is current. E.g. a stock trading system using hour-old prices could cause financial losses.",
        "Validity — correct format/range per business rules. E.g. date-of-birth field must use a valid format and not allow future dates or impossible years like 1900.",
        "Uniqueness — no unintended duplicates. E.g. the same customer registered twice due to a misspelling confuses marketing.",
        "Relevance — data useful to the task. E.g. including a customer's spouse's name in a purchasing-trend dataset just adds noise.",
        "Reliability — from trusted/credible sources. E.g. official company revenue reports are more reliable than an unverified blog.",
        "Integrity — relationships between datasets stay correctly linked. E.g. a student record must correctly link to course records or grade/attendance reporting breaks.",
        "Accessibility — easily retrievable while staying secure. E.g. a marketing analyst shouldn't be blocked by needlessly complex permissions.",
        "Traceability — can be traced back to its origin. E.g. an e-commerce platform tracking which warehouse a product came from and when it sold, for audits.",
        "Security — protected from unauthorized access/corruption. E.g. a healthcare org encrypts patient data and uses role-based access control."
      ]
    },
    {
      heading: "Organizational Data Resources",
      bullets: [
        "Organizations store large volumes of data: customer data, financial data, operational data.",
        "These are considered strategic assets."
      ]
    },
    {
      heading: "Data-Driven Decision Making (architecture)",
      bullets: [
        "Operational Data + External data → cleansing & transaction via ETL Tools → Data Warehouse Database (linked to Metadata).",
        "Data Warehouse feeds multiple Data Marts via query tools.",
        "Data Marts feed Reporting/Analysis/OLAP/Data Mining Tools.",
        "Output presentation: Interactive reports, Ad-hoc reports, Static reports."
      ]
    }
  ],
  importantFacts: [
    "DIKW order (bottom to top): Data → Information → Knowledge → Wisdom",
    "Information Lifecycle has 5 stages: Creation, Storage, Access, Distribution, Archiving & Disposal",
    "3 Types of Information: Operational, Tactical, Strategic",
    "11 measures of data quality: Accuracy, Completeness, Consistency, Timeliness, Validity, Uniqueness, Relevance, Reliability, Integrity, Accessibility, Traceability, Security (12 if you count Security separately as listed)",
    "Processing/Analysis = Calculations/Comparisons (the key formula for turning data into information)",
    "3 categories of organizational data: Customer data, Financial data, Operational data — all strategic assets"
  ],
  quizQuestions: [
    { type: "mcq", question: "In the DIKW pyramid, what sits directly above 'Information'?", options: ["Data", "Knowledge", "Wisdom", "Intelligence Metrics"], answer: "Knowledge", explanation: "The DIKW order from bottom to top is Data → Information → Knowledge → Wisdom." },
    { type: "truefalse", question: "Data has inherent meaning even without context or processing.", options: ["True","False"], answer: "False", explanation: "The slides state raw data has no meaning until given a CONTEXT and PROCESSED into usable form." },
    { type: "mcq", question: "What formula do the slides give for turning data into information?", options: ["Storage + Access", "Processing/Analysis = Calculations/Comparisons", "Creation + Disposal", "Accuracy + Completeness"], answer: "Processing/Analysis = Calculations/Comparisons", explanation: "The lecture explicitly defines processing/analysis as calculations/comparisons applied to raw data." },
    { type: "mcq", question: "Which data quality measure is illustrated by a customer's address being outdated, causing failed deliveries?", options: ["Accuracy", "Uniqueness", "Traceability", "Relevance"], answer: "Accuracy", explanation: "Accuracy means data should correctly represent the real-world value — an outdated address fails this test." },
    { type: "mcq", question: "A customer's age being recorded as 35 in one region and 38 in another is an example of a failure in which data quality measure?", options: ["Consistency", "Timeliness", "Security", "Validity"], answer: "Consistency", explanation: "Consistency requires the same data value to not conflict across different storage locations." },
    { type: "fillblank", question: "The 5 stages of the Information Lifecycle are: Creation, Storage, Access, Distribution, and Archiving and _____.", answer: "Disposal", explanation: "The final stage of the Information Lifecycle is 'Archiving and Disposal'." },
    { type: "mcq", question: "Which type of information supports short-to-medium term management decisions like budget reports?", options: ["Operational Information", "Tactical Information", "Strategic Information", "Archived Information"], answer: "Tactical Information", explanation: "Tactical information supports short-to-medium term management decisions (e.g. performance metrics, budget reports); Operational is day-to-day, Strategic is long-term." },
    { type: "truefalse", question: "A stock trading system relying on stock prices from an hour ago is a good example of good 'Timeliness'.", options: ["True","False"], answer: "False", explanation: "Using hour-old prices is stale/outdated data — a FAILURE of timeliness, which requires data to be up to date." },
    { type: "mcq", question: "Ensuring a student's course enrollment correctly links to their student record (so grades/attendance report correctly) is an example of which data quality measure?", options: ["Integrity", "Uniqueness", "Reliability", "Accessibility"], answer: "Integrity", explanation: "Integrity is about relationships between data across datasets being correctly maintained (referential integrity)." },
    { type: "mcq", question: "In the Data-Driven Decision Making diagram, what tools first process Operational Data and External data before they enter the Data Warehouse?", options: ["OLAP tools", "ETL Tools (cleansing & transaction)", "Query tools", "Data mining tools"], answer: "ETL Tools (cleansing & transaction)", explanation: "Operational and external data pass through ETL (Extract, Transform, Load) tools for cleansing & transaction before reaching the Data Warehouse." },
    { type: "fillblank", question: "Organizations store large volumes of customer, financial, and operational data, which are considered _____ assets.", answer: "strategic", explanation: "The slides state these data resources are considered strategic assets." },
    { type: "truefalse", question: "Knowledge is derived from information in the same way information is derived from data.", options: ["True","False"], answer: "True", explanation: "This is stated directly in the Knowledge slide — each layer of the DIKW pyramid is derived from the one below it." }
  ],
  flashcards: [
    { front: "What is Data?", back: "Raw facts/figures with no meaning on their own (text, numbers, symbols)." },
    { front: "What is Information?", back: "Data processed within a context to give it meaning — makes decision-making easier." },
    { front: "What is Knowledge?", back: "Information + facts + skills gained through learning/experience — lets you understand and interpret." },
    { front: "What is Wisdom/Intelligence?", back: "The ability to learn, understand and apply knowledge/skills to solve problems and adapt to new situations." },
    { front: "What's the DIKW order from bottom to top?", back: "Data → Information → Knowledge → Wisdom." },
    { front: "Name the 5 stages of the Information Lifecycle.", back: "Creation, Storage, Access, Distribution, Archiving and Disposal." },
    { front: "Name the 3 Types of Information.", back: "Operational (day-to-day), Tactical (short/medium-term management), Strategic (long-term planning)." },
    { front: "What does 'Accuracy' mean for data quality?", back: "Data correctly represents the real-world value it's supposed to show, free from errors." },
    { front: "What does 'Completeness' mean for data quality?", back: "All required data is present — no important missing values." },
    { front: "What does 'Consistency' mean for data quality?", back: "The same data value doesn't conflict across different storage locations/systems." },
    { front: "What does 'Timeliness' mean for data quality?", back: "Data is up-to-date for the purpose it serves — not stale." },
    { front: "What does 'Validity' mean for data quality?", back: "Data follows the correct format/range per defined business rules." },
    { front: "What does 'Uniqueness' mean for data quality?", back: "No unintended duplicate records in the dataset." },
    { front: "What does 'Integrity' mean for data quality?", back: "Relationships between datasets are correctly maintained (e.g. foreign keys linking correctly)." },
    { front: "What does 'Traceability' mean for data quality?", back: "You can trace the data back to its origin/source." },
    { front: "What is a Data Warehouse?", back: "A central database (fed by ETL tools) that supplies multiple data marts for reporting and analysis." },
    { front: "What is ETL?", back: "Extract, Transform, Load — the tools/process that cleanse and prep raw data before it enters a data warehouse." }
  ],
  mnemonic: "For DIKW, remember: 'Dumb facts Inform Knowledgeable Wisdom' — Data is dumb on its own, gets Informed with context, becomes Knowledge with experience, and finally becomes Wisdom when you use good judgment. For the data quality measures, just ask: is it TRUE? — Timely, Reliable, Unique, Exact (accurate/complete/consistent/valid/relevant/secure/traceable/accessible/has integrity) — basically, would you trust this data with your bank account?",
  summary: "Raw Data becomes useful Information once it's given context and processed (calculated/compared); Information becomes Knowledge once a person applies experience to interpret it; and Knowledge becomes Wisdom when it's used to make good judgment calls — this is the DIKW pyramid. Information itself has a lifecycle (created, stored, accessed, distributed, then archived/disposed of) and comes in operational, tactical or strategic flavors. Because organizations treat data as a strategic asset, they judge it against quality measures like accuracy, completeness, consistency, timeliness, validity, uniqueness, relevance, reliability, integrity, accessibility, traceability and security — all flowing through ETL tools into data warehouses and marts to support data-driven decisions."
}

];

// Will be populated with lectures 3-15 after the extraction workflow completes.
if (typeof window !== "undefined") window.LECTURES = LECTURES;
