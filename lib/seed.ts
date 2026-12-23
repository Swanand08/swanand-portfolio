import { schema, github, type Entry } from "./content";
export const seed: Entry[] = [];
function add(
  section: Entry["section"],
  id: string,
  title: string,
  body: string,
  label = "",
  extra: Partial<Entry> = {},
) {
  seed.push(
    schema.parse({
      section,
      id,
      title,
      body,
      label,
      order: seed.length + 1,
      published: true,
      ...extra,
    }),
  );
}
add(
  "profile",
  "intro",
  "Swanand Nalawade",
  "I build AI applications and embedded systems, from multi-agent software to real-time signal processing.",
  "Engineer. Athlete. Leader.",
  { status: "Open to opportunities" },
);
add(
  "skills",
  "software",
  "Software & AI",
  "I build full-stack applications that connect language models, retrieval and computer vision to interfaces people can use.",
  "Applied AI · Full stack",
  {
    track: "software",
    stack:
      "Python, Java, JavaScript, SQL, React, Next.js, FastAPI, REST, LangGraph, RAG, ChromaDB, MySQL, SQLite, OpenCV, MediaPipe",
  },
);
add(
  "skills",
  "hardware",
  "Electronics & hardware",
  "I work from sensor signals to embedded decisions, with a focus on signal processing, microcontrollers and digital design.",
  "Embedded systems · DSP",
  {
    track: "hardware",
    stack:
      "Embedded C/C++, ESP32, Arduino, STM32, 8051, UART, I²C, SPI, ADC, PWM, IoT, MATLAB, VHDL, Multisim, oscilloscope, logic analyzer",
  },
);
function project(
  id: string,
  title: string,
  track: Entry["track"],
  status: string,
  role: string,
  stack: string,
  label: string,
  body: string,
  flow: string,
  repo = "",
  featured = false,
) {
  add("projects", id, title, body, label, {
    track,
    status,
    role,
    stack,
    flow,
    link: repo.startsWith("https") ? repo : repo ? github + "/" + repo : "",
    featured,
  });
}
project(
  "launchpad",
  "LaunchPad AI",
  "software",
  "Built",
  "Solo developer",
  "Python, FastAPI, LangGraph, Next.js, ChromaDB",
  "From a startup idea to a structured business and engineering plan.",
  "A founder’s product choices affect engineering, funding and marketing. I wanted those decisions to share context. I built a manager that routes work across eight specialisms, from research and product through architecture, development, QA, finance, marketing and investor relations.\nI split uploaded material into searchable chunks in ChromaDB. The API streams progress while the graph runs. Users can sign in and print individual reports to PDF. The resulting plans still need human review.",
  "Idea + documents > Retrieval > Agent graph > Reports",
  "Launchpad-AI-Multi-Agent-Startup-Builder",
  true,
);
project(
  "ecg",
  "ECG signal acquisition",
  "hardware",
  "Prototype",
  "Signal acquisition & DSP",
  "Arduino Uno, AD8232, Embedded C, Python, SciPy",
  "Turning a single-lead ECG signal into a live trace and beat intervals.",
  "Electrical interference and baseline drift make a raw signal hard to read. I paired an AD8232 with an Arduino Uno and processed the samples in Python. High-pass and low-pass stages target 0.5–40 Hz. The 50 Hz notch runs only when the sample rate exceeds 100 Hz.\nR peaks give the intervals between successive beats. The dashboard estimates BPM and flags preliminary slow or fast rhythms. The repository also supports simulated input. This engineering prototype has no clinical validation.",
  "Electrodes > AD8232 > Arduino > Filtering > R peaks & BPM",
  "ECG-SIGNAL-ACQUISATION-AND-DISEASE-DETECTION-SYSTEM",
  true,
);
project(
  "gurukul",
  "Gurukul AI",
  "software",
  "Built",
  "Solo developer",
  "React, JavaScript, Gemini API",
  "A study companion that schedules practice around what a learner forgets.",
  "A correct answer today says little about recall next week. I used a forgetting curve to bring topics back for review and built a model of topic mastery.\nThe diagnostic and teaching screens use Gemini. Misconception cards make a wrong answer useful, and questions vary in difficulty using Bloom’s taxonomy.",
  "Diagnostic > Topic model > Adaptive practice > Review queue",
  "gurukul-ai",
);
project(
  "traffic",
  "Adaptive traffic lights",
  "hardware",
  "Prototype",
  "Team lead · Three engineers",
  "ESP32, Embedded C++, IR sensors",
  "Adjusting signal timing to the vehicles waiting at a junction.",
  "A fixed cycle can keep one lane waiting while another is empty. I led our team of three, wired the sensors and wrote the embedded logic that translates vehicle detection into timing decisions.\nWe tested the controller as a hardware prototype. Road deployment would require separate safety and traffic validation.",
  "IR sensing > ESP32 > Timing logic > Signal output",
);
project(
  "mednav",
  "MedNav",
  "software",
  "Hackathon prototype",
  "Frontend & UX · Team of three",
  "React, Tailwind, FastAPI, Gemini",
  "Making estimated procedure costs and urgent flags easier to navigate.",
  "At the TenzorX hackathon, I built the search and results interface and coordinated the API contract with two teammates. They handled intent extraction, cost estimates and hospital ranking.\nI designed a Red SOS screen that interrupts the routine results flow when the backend raises a high-risk flag. The prototype is for demonstration only and cannot provide medical advice.",
  "Symptom input > Team API > Cost view or emergency alert",
  "Med-Nav",
);
project(
  "synergia",
  "Synergia",
  "all",
  "In development",
  "Final-year team project",
  "MuJoCo, Multi-robot systems",
  "How can robots with different capabilities share a physical task?",
  "Our question is how a team of robots could turn an instruction into a set of jobs and decide when they need help from one another. We completed the literature survey and began building the simulation environment.\nNext we want to test capability-aware allocation and coalition formation for cooperative manipulation in MuJoCo.",
  "Instruction > Subtasks > Allocation > Cooperative action",
);
project(
  "forge",
  "Forge",
  "software",
  "In development",
  "Team contributor · Authentication & UI",
  "Next.js, TypeScript, Supabase, Express, Prisma, PostgreSQL",
  "A gym assistant for people training without a personal coach.",
  "I contributed to the Google sign-in flow, dashboard, quick logging, camera interface and progress pages. The team has separate routes for workouts, nutrition and progress.\nOur goal is to make exercise form easier to understand. The camera screen is an interface in progress. Reliable form feedback remains a goal.",
  "Sign in > Dashboard > Workout log > Progress",
  "https://github.com/Atharvaj146/Forge-AI-Gym-Assistant",
);
add(
  "experience",
  "iit",
  "IIT Bombay",
  "As a project intern, I worked on thermographic image processing in MATLAB, from preprocessing and region segmentation to spatial filtering, FFT analysis and feature extraction. Comparing the same region in the image and frequency domains helped me understand which features to carry into our risk rules. The team is seeking a publication venue.",
  "Oct 2025 – Mar 2026",
  { role: "Project Intern", related: "research" },
);
add(
  "experience",
  "opti",
  "Optifocus Pvt. Ltd.",
  "I built Python components using OpenCV and MediaPipe for a real-time vision feature and worked with the engineering team from prototype through functional release.",
  "Sep 2025 – Feb 2026",
  { role: "Software Intern", track: "software" },
);
add(
  "research",
  "thermography",
  "Early Detection of Diabetic Foot Using Thermography and Image Processing",
  "During my project internship at IIT Bombay, I contributed to a MATLAB pipeline for studying thermal patterns. We isolated regions of interest, extracted spatial and frequency-domain features and used rules to distinguish four risk tiers.",
  "Digital signal processing",
  {
    status: "The team is seeking a suitable publication venue.",
    flow: "Preprocessing > Segmentation > Features > Risk rules",
  },
);
add(
  "about",
  "roots",
  "Growing up in Satara",
  "My father’s Army posting took our family to Nashik, where I was born. I grew up in Satara. Watching him work toward a career in the police after his Army service gave me an early example of how to start again. My father’s discipline shaped my idea of work. I’m usually quiet in a new room. Give me a team, a deadline or a football and that changes.",
  "Maharashtra",
);
add(
  "about",
  "choice",
  "Why electronics?",
  "I didn’t want to choose between writing code and building circuits. Electronics and telecommunication gave me a way to do both. Hackathons with friends made me curious about AI, and my first semester of second year was when engineering began to click.",
  "Pune",
);
add(
  "journey",
  "origin",
  "An Army posting in Nashik",
  "I was born in Nashik and grew up in Satara. My father served in the Army. Later, I watched him work toward joining the police. His willingness to begin again has stayed with me.",
  "Early years",
);
add(
  "journey",
  "school",
  "School and the training ground",
  "By Class 6, I was fitting football around my schoolwork. At PACANGAN FOOTBALL CLUB, three years went by without a tournament win. In 2019 I wore Satara colours at the U14 state championship.",
  "Class 6 · Satara",
);
add(
  "journey",
  "ssc",
  "Sadhana English Medium School",
  "I topped my Class 10 with 95.20% while training for football in Satara.",
  "2021 · SSC",
);
add(
  "journey",
  "hsc",
  "LSK Junior College",
  "I finished Class 12 with 76.83%. I had hoped for more. A strong CET performance helped me move forward.",
  "2023 · HSC",
);
add(
  "journey",
  "degree",
  "PVG’s College of Engineering and Technology, Pune",
  "B.E. in Electronics and Telecommunication Engineering · CGPA 8.6 · Expected graduation June 2027.",
  "2023 – 2027",
);
add(
  "journey",
  "turn",
  "When engineering clicked",
  "I chose ENTC because I wanted to write software and work with circuits. In second year the two started to fit together. Hackathons with friends introduced me to AI and the challenge of building something useful under a deadline.",
  "Second year",
);
add(
  "journey",
  "practice",
  "Two ways of seeing an image",
  "In the same academic year I worked on real-time computer vision at Optifocus and thermographic signal processing with IIT Bombay.",
  "2025 – 2026",
);
add(
  "journey",
  "final-year",
  "From one controller to a team of robots",
  "My final-year team is exploring cooperative robotics with Synergia.",
  "2026 – 2027",
);
add(
  "journey",
  "future",
  "What I want to build next",
  "I’m finishing Synergia and contributing to Forge while captaining the college team and working with EDC. I want to learn in industry before building an international company. If I fall ten times, I want the courage to get up an eleventh.",
  "Looking ahead",
);
add(
  "leadership",
  "team",
  "PVGCOET football captain",
  "I captain our college side. Missing the final Maharashtra U20 selection taught me how much a teammate needs support after a difficult result.",
  "Third and fourth year",
);
add(
  "football",
  "begin",
  "Three seasons without a title",
  "Watching Neymar and Cristiano Ronaldo got me playing. At PACANGAN FOOTBALL CLUB in Satara, I went three years without winning a tournament. I kept coming back to train.",
  "Class 6 · Player",
);
add(
  "football",
  "jalgaon",
  "Wearing Satara colours",
  "I represented Satara at the Sub-Junior U-14 Boys State Championship in Jalgaon. Rebels Football Club in Bangalore selected me, but I couldn’t continue with the residential programme.",
  "2019 · Player",
);
add(
  "football",
  "home",
  "Training at home",
  "COVID interrupted the years when I wanted the most time on the pitch. Fitness work at home kept me connected to the game.",
  "Lockdown · Player",
);
add(
  "football",
  "camp",
  "The last cut",
  "I went to Maharashtra’s U-20 national squad selection camp representing Satara. I reached the top 30 and missed the final 20. A year later I represented Satara again at the Senior Men’s State Championship in Jalna.",
  "Years 1–2 · Player",
);
add(
  "football",
  "captain",
  "Captaining PVGCOET",
  "In my third and fourth years, I took responsibility for the college team. As captain I have to think about how the whole team responds after a setback.",
  "Years 3–4 · Captain",
);
add(
  "football",
  "official",
  "The other side of the whistle",
  "Refereeing gave me some of my earliest earnings in sport. I’ve trained and qualified in football, futsal and teqball through WIFA, FAI and Teqball India.",
  "Officiating · Referee",
);
add(
  "football",
  "futsal",
  "Futsal in Nashik",
  "I officiated at national-level events in Nashik, including the 7th Open Senior Futsal National Championship.",
  "October 2023 · Referee",
);
add(
  "football",
  "teqball",
  "Teqball India",
  "I completed the Level II referee workshop in Mumbai. I’ve officiated at national championships and Indian team selection events.",
  "January 2025 · Referee",
);
add(
  "leadership",
  "arjuna",
  "Team Arjuna",
  "I led our team to first place at Avishkar DevClash at Zeal College of Engineering & Research in Pune.",
  "Hackathon · April 2026",
);
add(
  "leadership",
  "edc",
  "EDC PVGCOET",
  "I want to build an international company one day. Working with the entrepreneurship cell gives me a place to explore what it takes to bring people and ideas together.",
  "Joint General Secretary",
);
add(
  "leadership",
  "tesa",
  "TESA",
  "College sport connects my work in the department to my experience as a player and referee.",
  "Sports Head",
);
add(
  "leadership",
  "ted",
  "TEDxPVGCOET",
  "I’m also part of the team curating ideas for our campus TEDx event.",
  "Curation Team Member",
);
add(
  "achievements",
  "devclash",
  "Avishkar DevClash",
  "I led Team Arjuna to first place at Zeal College of Engineering & Research, Pune.",
  "Winner · April 2026",
);
add(
  "achievements",
  "yukta",
  "E-Cell Yukta Business Hackathon",
  "Our business pitch won at EMPULSE 2026, Cummins College of Engineering for Women, Pune.",
  "Winner · 2026",
);
add(
  "achievements",
  "mccia",
  "MCCIA AI Hackathon",
  "We placed in the top ten at the Maharashtra Chamber of Commerce, Industries and Agriculture hackathon.",
  "Top 10 · April 2026",
);
add(
  "achievements",
  "drawing",
  "Drawing grade examinations",
  "I passed Maharashtra’s Elementary examination in 2018 with grade B and Intermediate in 2019 with grade A.",
  "2018 – 2019",
);
add(
  "beyond-engineering",
  "rest",
  "Away from the desk",
  "I like demanding workouts, quiet stretches on a trek and taking my time over a snooker shot. Drawing was one of my first ways of getting an idea out of my head.",
  "Travel · Fitness · Drawing",
);
add(
  "now",
  "building",
  "Robotics and training tools",
  "My team is building the MuJoCo environment for Synergia. I’m also working on Forge and preparing for placements in software and electronics.",
  "Final year",
);
add(
  "now",
  "learning",
  "On my workbench",
  "I’m strengthening data structures in Java and learning Vivado and MicroWind alongside my engineering coursework.",
  "Learning",
);
add(
  "vision",
  "industry",
  "Learn in industry",
  "After graduation I want to spend about two years on an engineering team, learning how products hold up in everyday use.",
  "After graduation",
);
add(
  "vision",
  "higher",
  "Study abroad",
  "I’d like to explore international higher education once I know which engineering problems I want to pursue in depth.",
  "Next",
);
add(
  "vision",
  "business",
  "Build an international company",
  "My first attempt at freelancing fell short of what I hoped. In five years I want a strong footing in industry and the beginnings of a business. I’m still exploring which industry to build in.",
  "Long term",
);
project(
  "packright",
  "PackRight",
  "software",
  "Hackathon prototype",
  "Procurement logic & dashboard",
  "Python, pandas, Streamlit, Plotly, Gemini",
  "Finding potential material shortages before a production order stalls.",
  "A factory can have plenty of stock on paper and still run out of the one material a job needs. At the MCCIA hackathon, I worked on the procurement logic and dashboard so the quantities behind each recommendation were easier to follow.\nThe pipeline standardizes units before calculating material requirements from production orders. It compares those requirements with inventory, flags shortages and considers substitutes before preparing a purchasing report. The demo runs on simulated factory data.",
  "Orders and stock > Unit conversion > Material forecast > Shortage checks > Purchase report",
  "mccia-hackathon",
);
project(
  "atomquest",
  "AtomQuest",
  "software",
  "Prototype",
  "Goal review & escalation workflows",
  "JavaScript, Express, SQLite, Gemini, node-cron",
  "Helping employees and managers turn broad objectives into measurable goals.",
  "An objective like “improve delivery” leaves the team guessing about what to measure. I worked on a goal form that pairs targets with units and gives feedback before a manager reviews the plan.\nEmployees, managers and administrators have separate views. A scheduled job checks for late submissions and records escalation attempts. The demo includes simulated deadlines and fallback suggestions so the review process can be explored without live integrations.",
  "Draft goals > Quality checks > Manager review > Quarterly check-ins",
  "atomberg-atomquest",
);
for (const [id, related, title] of [
  ["48", "profile", "Swanand Nalawade in a dark suit"],
  ["12", "football", "Number six under the floodlights"],
  ["10", "football", "Taking the ball forward"],
  ["26", "football", "With a trophy at sunset"],
  ["63", "football", "On the futsal court as an official"],
  ["72", "beyond-engineering", "On the trail above the valley"],
  ["84", "beyond-engineering", "A pause in the hills"],
  ["89", "beyond-engineering", "At the snooker table"],
  ["50", "ecg", "Arduino and AD8232 sensor wiring"],
  ["51", "ecg", "VitalSync prototype dashboard"],
  ["57", "mednav", "MedNav search interface"],
  ["14", "football", "In college colours with the squad"],
  ["22", "football", "The team together at sunset"],
  ["25", "football", "At a railway platform"],
  ["60", "football", "Meeting the captains before kick-off"],
  ["62", "football", "With fellow officials at the futsal nationals"],
  ["69", "football", "Teqball referee training in Mumbai"],
  ["6", "leadership", "With the EDC team at Venturers"],
  ["8", "leadership", "The people behind our entrepreneurship cell"],
  ["31", "achievements", "On stage at EMPULSE 2026"],
  ["32", "achievements", "After our winning pitch at Cummins College"],
  ["39", "achievements", "Our team at MCCIA Trade Tower"],
  ["43", "achievements", "At the internal Smart India Hackathon"],

  ["40", "packright", "Presenting our inventory dashboard"],
  ["54", "ecg", "The live trace on the test bench"],
  ["55", "ecg", "Arduino Uno connected to the breadboard"],
  ["75", "about", "A break on the trail"],
  ["77", "beyond-engineering", "On a morning run"],
  ["82", "beyond-engineering", "Outside Kedarnath temple"],
  ["83", "beyond-engineering", "A mountain stream along the trail"],
  ["86", "beyond-engineering", "Above the hills at Rajgad"],
]) {
  add("media", id, title, title, related, {
    related,
    source: "Owner archive #" + id,
  });
}
for (const [id, related, title, date] of [
  ["29", "achievements", "DevClash winner · Avishkar 2026", "2026-04"],
  ["30", "achievements", "Business Hackathon winner · EMPULSE 2026", "2026"],
  ["35", "achievements", "MCCIA AI Hackathon · Participation", "2026-04-30"],
  [
    "45",
    "experience",
    "IIT Bombay · Project internship certificate",
    "2026-05-31",
  ],
  ["68", "football", "Teqball India · Level II referee workshop", "2025-01-11"],
])
  add("media", id, title, title, "Certificate", {
    related,
    date,
    source: "Owner archive #" + id,
  });
for (const [id, related, title] of [
  ["52", "forge", "Forge"],
  ["53", "gurukul", "Gurukul AI"],
  ["56", "launchpad", "LaunchPad AI"],
])
  add("media", id, title + " project logo", title, "Logo", {
    related,
    source: "Owner archive #" + id,
  });
for (const track of ["software", "hardware"] as const)
  add(
    "resume",
    track + "-cv",
    track === "software" ? "Software & AI" : "Electronics & hardware",
    "Original résumé · PDF",
    "",
    { track },
  );
