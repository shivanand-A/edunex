const courseCatalog = [
  {
    title: "Design foundations",
    category: "Design",
    level: "Beginner",
    duration: "4 hours",
    lessons: 8,
    progress: 38,
    enrolled: true,
    description: "Learn the principles behind clear, thoughtful visuals.",
    art: "design",
    mark: "✧",
    studentCount: 42,
    classProgress: 74
  },
  {
    title: "Your first steps in coding",
    category: "Technology",
    level: "Beginner",
    duration: "6 hours",
    lessons: 12,
    progress: 61,
    enrolled: true,
    description: "Get comfortable with the building blocks of the web.",
    art: "tech",
    mark: "⌘",
    studentCount: 68,
    classProgress: 62
  },
  {
    title: "Build a business idea",
    category: "Business",
    level: "All levels",
    duration: "3 hours",
    lessons: 6,
    progress: 22,
    enrolled: true,
    description: "Turn an early idea into a practical plan for what comes next.",
    art: "business",
    mark: "↗",
    studentCount: 31,
    classProgress: 48
  },
  {
    title: "Build better habits",
    category: "Personal growth",
    level: "All levels",
    duration: "2 hours",
    lessons: 5,
    progress: 80,
    enrolled: true,
    description: "Create small routines that make room for what you value.",
    art: "wellbeing",
    mark: "◌",
    studentCount: 54,
    classProgress: 81
  },
  {
    title: "Writing that connects",
    category: "Personal growth",
    level: "All levels",
    duration: "2 hours",
    lessons: 5,
    progress: 0,
    enrolled: false,
    description: "Find your voice and make your message easier to understand.",
    art: "writing",
    mark: "✎",
    studentCount: 23,
    classProgress: 35
  },
  {
    title: "Make sense of data",
    category: "Technology",
    level: "Intermediate",
    duration: "5 hours",
    lessons: 10,
    progress: 0,
    enrolled: false,
    description: "Read, organize, and share information with confidence.",
    art: "data",
    mark: "▥",
    studentCount: 19,
    classProgress: 27
  },
  {
    title: "Practical AI literacy",
    category: "Technology",
    level: "Beginner",
    duration: "3 hours",
    lessons: 7,
    progress: 0,
    enrolled: false,
    description: "Understand how AI tools work and use them with care.",
    art: "tech",
    mark: "✦",
    studentCount: 36,
    classProgress: 32
  },
  {
    title: "Python for curious beginners",
    category: "Technology",
    level: "Beginner",
    duration: "7 hours",
    lessons: 10,
    progress: 0,
    enrolled: false,
    description: "Write your first programs and make small ideas come alive.",
    art: "tech",
    mark: "⌘",
    studentCount: 58,
    classProgress: 46
  },
  {
    title: "Data storytelling with charts",
    category: "Technology",
    level: "Intermediate",
    duration: "4 hours",
    lessons: 6,
    progress: 0,
    enrolled: false,
    description: "Turn information into clear visuals and memorable stories.",
    art: "data",
    mark: "▥",
    studentCount: 29,
    classProgress: 53
  },
  {
    title: "UX research essentials",
    category: "Design",
    level: "Beginner",
    duration: "4 hours",
    lessons: 6,
    progress: 0,
    enrolled: false,
    description: "Ask better questions and design around real people.",
    art: "design",
    mark: "⌕",
    studentCount: 34,
    classProgress: 57
  },
  {
    title: "Digital illustration basics",
    category: "Design",
    level: "Beginner",
    duration: "5 hours",
    lessons: 8,
    progress: 0,
    enrolled: false,
    description: "Explore shape, color, and composition in digital art.",
    art: "design",
    mark: "✎",
    studentCount: 27,
    classProgress: 41
  },
  {
    title: "Personal finance for students",
    category: "Business",
    level: "Beginner",
    duration: "3 hours",
    lessons: 5,
    progress: 0,
    enrolled: false,
    description: "Build a simple budget and make informed money choices.",
    art: "business",
    mark: "$",
    studentCount: 63,
    classProgress: 68
  },
  {
    title: "From idea to small business",
    category: "Business",
    level: "All levels",
    duration: "5 hours",
    lessons: 8,
    progress: 0,
    enrolled: false,
    description: "Test an idea, find your audience, and make a first plan.",
    art: "business",
    mark: "↗",
    studentCount: 24,
    classProgress: 39
  },
  {
    title: "Study systems that stick",
    category: "Personal growth",
    level: "All levels",
    duration: "2 hours",
    lessons: 5,
    progress: 0,
    enrolled: false,
    description: "Build a study routine that works with your real life.",
    art: "wellbeing",
    mark: "◌",
    studentCount: 51,
    classProgress: 71
  },
  {
    title: "Public speaking with confidence",
    category: "Communication",
    level: "Beginner",
    duration: "3 hours",
    lessons: 5,
    progress: 0,
    enrolled: false,
    description: "Share your ideas clearly in class and beyond.",
    art: "writing",
    mark: "◉",
    studentCount: 18,
    classProgress: 44
  },
  {
    title: "Climate science for curious minds",
    category: "Science",
    level: "Beginner",
    duration: "4 hours",
    lessons: 7,
    progress: 0,
    enrolled: false,
    description: "Explore climate systems and practical paths to change.",
    art: "science",
    mark: "☼",
    studentCount: 45,
    classProgress: 59
  },
  {
    title: "Everyday algebra",
    category: "Mathematics",
    level: "Beginner",
    duration: "3 hours",
    lessons: 6,
    progress: 0,
    enrolled: false,
    description: "Make equations feel more familiar, one step at a time.",
    art: "math",
    mark: "∑",
    studentCount: 72,
    classProgress: 64
  }
];

const quizQuestions = [
  {
    topic: "Mathematics",
    difficulty: 1,
    question: "Solve for x: 3x + 5 = 20",
    options: ["x = 3", "x = 5", "x = 8", "x = 15"],
    answer: 1,
    correct: "Exactly! Subtract 5 from both sides, then divide by 3.",
    deepExplanation: "Start by undoing addition: 20 − 5 = 15. Then divide each side by 3, so x = 5. Substitute 5 back into the original equation to check: 3(5) + 5 = 20."
  },
  {
    topic: "Mathematics",
    difficulty: 2,
    question: "Which expression is equivalent to 2(a + 4)?",
    options: ["2a + 4", "a + 8", "2a + 8", "6a"],
    answer: 2,
    correct: "That’s right. The 2 multiplies both terms inside the brackets.",
    deepExplanation: "Use the distributive property: multiply 2 by a and then by 4. That gives 2a + 8. A quick check with a = 1 gives 10 for both expressions."
  },
  {
    topic: "Mathematics",
    difficulty: 3,
    question: "If y = 4, what is the value of 2y²?",
    options: ["16", "24", "32", "64"],
    answer: 2,
    correct: "Correct. Square 4 first to get 16, then multiply by 2.",
    deepExplanation: "Exponents are evaluated before multiplication. First calculate 4² = 16, then multiply by 2 to get 32."
  },
  {
    topic: "Science",
    difficulty: 1,
    question: "Which gas do plants absorb from the air during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    answer: 1,
    correct: "Correct. Plants use carbon dioxide, water, and light to make sugars.",
    deepExplanation: "During photosynthesis, plants take in carbon dioxide through tiny leaf openings and use light energy to turn it and water into sugars. Oxygen is released as a by-product."
  },
  {
    topic: "Science",
    difficulty: 2,
    question: "What force pulls objects toward Earth?",
    options: ["Friction", "Magnetism", "Gravity", "Electricity"],
    answer: 2,
    correct: "Exactly. Gravity attracts objects with mass toward one another.",
    deepExplanation: "Gravity is the attraction between objects with mass. Earth’s large mass creates the pull we feel as weight and keeps the Moon in orbit."
  },
  {
    topic: "Science",
    difficulty: 3,
    question: "At sea level, pure water boils at approximately what temperature?",
    options: ["0°C", "50°C", "100°C", "150°C"],
    answer: 2,
    correct: "Right. At standard sea-level pressure, water boils at 100°C.",
    deepExplanation: "Boiling happens when a liquid’s vapor pressure matches the surrounding pressure. At standard sea-level pressure, pure water reaches this point at 100°C."
  },
  {
    topic: "Technology",
    difficulty: 1,
    question: "What does HTML mainly describe on a web page?",
    options: ["Its structure and content", "Its internet speed", "Its color palette", "Its database"],
    answer: 0,
    correct: "Correct. HTML gives a page its structure and meaning.",
    deepExplanation: "HTML uses elements such as headings, paragraphs, and navigation to describe the meaning and structure of a page. CSS controls appearance, while JavaScript adds behavior."
  },
  {
    topic: "Technology",
    difficulty: 2,
    question: "Which CSS property changes the color of text?",
    options: ["font-style", "color", "background", "border"],
    answer: 1,
    correct: "Yes. The color property sets the foreground text color.",
    deepExplanation: "In CSS, color controls the foreground color of text. The background-color property controls the surface behind it."
  },
  {
    topic: "Technology",
    difficulty: 3,
    question: "What extra protection does HTTPS provide?",
    options: ["A larger screen", "An encrypted connection", "Automatic backups", "A faster keyboard"],
    answer: 1,
    correct: "Exactly. HTTPS encrypts data sent between your browser and a website.",
    deepExplanation: "HTTPS uses TLS to encrypt traffic and verify the website’s identity, helping protect information as it travels across a network."
  },
  {
    topic: "Design",
    difficulty: 1,
    question: "What helps readers notice the most important part of a page first?",
    options: ["Visual hierarchy", "More decoration", "Smaller margins", "Longer paragraphs"],
    answer: 0,
    correct: "Correct. Visual hierarchy guides attention through size, contrast, and placement.",
    deepExplanation: "Visual hierarchy uses differences in size, weight, contrast, and position to show what matters first, second, and next."
  },
  {
    topic: "Design",
    difficulty: 2,
    question: "Where do complementary colors sit on a color wheel?",
    options: ["Next to each other", "Opposite each other", "Only in the center", "At random"],
    answer: 1,
    correct: "That’s right. Complementary colors sit opposite one another on the color wheel.",
    deepExplanation: "Opposite colors create strong contrast when placed together. Use that contrast thoughtfully so the interface stays comfortable to read."
  },
  {
    topic: "Design",
    difficulty: 3,
    question: "A usable interface should make common tasks feel…",
    options: ["Clear and straightforward", "Hidden and surprising", "Long and repetitive", "Different on every page"],
    answer: 0,
    correct: "Exactly. Good usability helps people complete tasks clearly and confidently.",
    deepExplanation: "Usability is about how effectively and comfortably people can reach their goals. Clear labels, predictable patterns, and useful feedback all help."
  }
];

const pageTitles = {
  overview: "Overview",
  courses: "My courses",
  quiz: "Training studio",
  assignments: "Assignments & exams",
  analytics: "Analytics",
  instructor: "Instructor studio",
  admin: "Admin console",
  live: "Live classes",
  certificates: "Certificates",
  premium: "EduNex Premium"
};

const assignments = [
  {
    title: "Weekly problem set: linear equations",
    course: "Algebra basics",
    type: "Problem set",
    dueDays: 1,
    dueTime: "11:59 PM",
    points: 20,
    status: "To do",
    instructions: "Solve the five equations in your course notes. Show the steps you used to isolate each variable, then explain one method in your own words.",
    response: ""
  },
  {
    title: "A color palette with a point of view",
    course: "Design foundations",
    type: "Creative assignment",
    dueDays: 3,
    dueTime: "5:00 PM",
    points: 30,
    status: "To do",
    instructions: "Create a small color palette for a place or feeling that matters to you. Describe your choices and explain how contrast helps guide attention.",
    response: ""
  },
  {
    title: "Semantic HTML check-in",
    course: "Your first steps in coding",
    type: "Practice submission",
    dueDays: -1,
    dueTime: "",
    points: 15,
    status: "Submitted",
    instructions: "Build a short page with a header, navigation, main content, and footer. In a few sentences, explain why semantic elements make a page easier to use.",
    response: "I used header, nav, main, and footer elements to describe each part of the page. This gives the content a clear structure for browsers and assistive technology."
  },
  {
    title: "One-page business idea",
    course: "Build a business idea",
    type: "Project",
    dueDays: 8,
    dueTime: "11:59 PM",
    points: 50,
    status: "Graded",
    score: 46,
    feedback: "Thoughtful work. Add one more concrete example to make your reasoning even clearer.",
    instructions: "Summarize who your idea helps, the problem it solves, and one small way you could test it. Keep it clear enough to share with a classmate.",
    response: "A neighborhood study club that pairs students for short, quiet study sessions. I would test the idea with one weekly meet-up and a simple sign-up form."
  }
];

const analyticsSeries = {
  week: {
    title: "Study time this week",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    minutes: [25, 40, 18, 52, 34, 15, 0]
  },
  month: {
    title: "Study time this month",
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    minutes: [118, 164, 132, 205]
  },
  term: {
    title: "Study time this term",
    labels: ["Aug", "Sep", "Oct", "Nov", "Dec"],
    minutes: [320, 405, 510, 460, 385]
  }
};

function readWorkspace() {
  try {
    const value = localStorage.getItem("edunex.workspace");
    return ["student", "instructor", "admin"].includes(value) ? value : "student";
  } catch (error) {
    return "student";
  }
}

function readTheme() {
  try {
    const value = localStorage.getItem("edunex.theme");
    return ["forest", "lavender", "night"].includes(value) ? value : "forest";
  } catch (error) {
    return "forest";
  }
}

function readFontSize() {
  try {
    const value = localStorage.getItem("edunex.fontSize");
    return ["small", "normal", "large"].includes(value) ? value : "normal";
  } catch (error) {
    return "normal";
  }
}

function readTextContrast() {
  try {
    return localStorage.getItem("edunex.textContrast") === "strong";
  } catch (error) {
    return false;
  }
}

function readLanguage() {
  try {
    return localStorage.getItem("edunex.language") === "ta" ? "ta" : "en";
  } catch (error) {
    return "en";
  }
}

function readPremiumStatus() {
  try {
    return localStorage.getItem("edunex.premiumPreview") === "active";
  } catch (error) {
    return false;
  }
}

function readBillingPeriod() {
  try {
    return localStorage.getItem("edunex.billingPeriod") === "yearly" ? "yearly" : "monthly";
  } catch (error) {
    return "monthly";
  }
}

const tamilTranslations = {
  "Language": "மொழி", "English": "ஆங்கிலம்", "Tamil": "தமிழ்", "Text size": "எழுத்தின் அளவு",
  "Small": "சிறியது", "Medium": "நடுத்தரம்", "Large": "பெரியது", "Stronger text": "அடர்ந்த எழுத்து",
  "On": "இயக்கு", "Off": "முடக்கு", "Theme": "தோற்றம்", "Forest": "பசுமை", "Lavender": "லாவெண்டர்", "Midnight": "நள்ளிரவு",
  "Good to see you.": "உங்களை மீண்டும் சந்திப்பதில் மகிழ்ச்சி.", "WELCOME BACK": "மீண்டும் வரவேற்கிறோம்",
  "Sign in": "உள்நுழை", "Create an account": "கணக்கை உருவாக்கு", "Create account": "கணக்கை உருவாக்கு",
  "Explore the demo": "மாதிரி தளத்தைப் பாருங்கள்", "New to EduNex?": "EduNex-க்கு புதியவரா?",
  "Already have an account?": "ஏற்கனவே கணக்கு உள்ளதா?", "Full name": "முழுப் பெயர்", "Username": "பயனர்பெயர்",
  "Email": "மின்னஞ்சல்", "Email or username": "மின்னஞ்சல் அல்லது பயனர்பெயர்", "Password": "கடவுச்சொல்",
  "Show": "காட்டு", "Hide": "மறை", "Secure sign-in": "பாதுகாப்பான உள்நுழைவு",
  "Passwords are never stored in plain text.": "கடவுச்சொற்கள் சாதாரண உரையாகச் சேமிக்கப்படுவதில்லை.",
  "YOUR NEXT CHAPTER STARTS HERE": "உங்கள் அடுத்த பயணம் இங்கே தொடங்குகிறது", "MAKE THIS SPACE YOURS": "இந்தக் கற்றல் இடத்தை உங்களுக்கானதாக மாற்றுங்கள்",
  "Start a learning space that feels like yours.": "உங்களுக்குப் பொருத்தமான கற்றல் இடத்தைத் தொடங்குங்கள்.",
  "Sign in and pick up right where your curiosity left off.": "உங்கள் கற்றலைத் தொடர உள்நுழையுங்கள்.",
  "By continuing, you agree to learn something new today.": "தொடர்வதன் மூலம், இன்று புதிதாக ஒன்றைக் கற்க ஒப்புக்கொள்கிறீர்கள்.",
  "LEARNING THAT MOVES WITH YOU": "உங்களுடன் வளர்கின்ற கற்றல்", "Learn at your pace.": "உங்கள் வேகத்தில் கற்கலாம்.",
  "Grow in your own direction.": "உங்கள் விருப்பமான பாதையில் வளருங்கள்.", "One thoughtful space for your courses, live classes, ideas, and next big breakthrough.": "உங்கள் பாடங்கள், நேரலை வகுப்புகள், யோசனைகள் மற்றும் அடுத்த பெரிய முன்னேற்றத்திற்கான ஒரே இடம்.",
  "Learning space": "கற்றல் இடம்", "Student workspace": "மாணவர் பகுதி", "Instructor preview": "ஆசிரியர் முன்னோட்டம்",
  "Admin preview": "நிர்வாகி முன்னோட்டம்", "Overview": "கண்ணோட்டம்", "Courses": "பாடநெறிகள்",
  "My courses": "எனது பாடநெறிகள்", "Assignments": "பணிகள்", "Analytics": "பகுப்பாய்வு", "Certificates": "சான்றிதழ்கள்",
  "Study plan": "படிப்புத் திட்டம்", "Learning dashboard": "கற்றல் முகப்பு", "Instructor studio": "ஆசிரியர் பகுதி",
  "Admin console": "நிர்வாகக் கட்டுப்பாடு", "Student": "மாணவர்", "Instructor": "ஆசிரியர்", "LEARN": "கற்க",
  "TEACHING, MADE A LITTLE EASIER": "கற்பித்தலை இன்னும் எளிதாக்குங்கள்", "EDUNEX PLATFORM OPERATIONS": "EduNex தளச் செயல்பாடுகள்",
  "Good morning,": "காலை வணக்கம்,", "Good afternoon,": "மதிய வணக்கம்,", "Good evening,": "மாலை வணக்கம்,",
  "Learner": "கற்பவர்", "Guest learner": "விருந்தினர் கற்பவர்", "Your learning rhythm": "உங்கள் கற்றல் பழக்கம்",
  "YOUR LEARNING RHYTHM": "உங்கள் கற்றல் பழக்கம்", "Your progress": "உங்கள் முன்னேற்றம்", "Your week is growing": "இந்த வாரம் உங்கள் முன்னேற்றம் தொடர்கிறது",
  "You learn best in small sessions.": "சிறிய நேரப் பயிற்சிகளில் நீங்கள் சிறப்பாகக் கற்கிறீர்கள்.",
  "You’re building a learning habit. Keep your momentum going with a lesson today.": "நீங்கள் கற்றல் பழக்கத்தை உருவாக்குகிறீர்கள். இன்று ஒரு பாடத்துடன் தொடருங்கள்.",
  "You’ve shown up on 4 of the last 7 days. A short study session today can keep the habit growing.": "கடந்த 7 நாட்களில் 4 நாட்கள் தொடர்ந்து கற்றுள்ளீர்கள். இன்று சிறிது நேரம் படிப்பது இந்தப் பழக்கத்தைத் தொடர உதவும்.",
  "A little progress today goes a long way. Here’s your learning snapshot.": "இன்றைய சிறிய முன்னேற்றமும் பெரிய பலன் தரும். இதோ உங்கள் கற்றல் நிலை.",
  "Your next 25 minutes are yours.": "அடுத்த 25 நிமிடங்கள் உங்களுக்காக.", "One lesson at a time": "ஒவ்வொரு முறையும் ஒரு பாடம்", "Start focus": "கவனப் பயிற்சியைத் தொடங்கு",
  "Focus sprint": "கவனப் பயிற்சி", "MINUTES LEFT": "மீதமுள்ள நிமிடங்கள்", "WEEKLY GOAL": "வார இலக்கு",
  "Daily study time": "தினசரி படிப்பு நேரம்", "Day streak": "தொடர் கற்றல் நாட்கள்", "This week": "இந்த வாரம்", "This month": "இந்த மாதம்", "This term": "இந்த பருவம்",
  "Keep building skills at a pace that works for you.": "உங்களுக்கு ஏற்ற வேகத்தில் திறன்களை வளர்த்துக் கொள்ளுங்கள்.",
  "YOUR PERSONAL CLASSROOM": "உங்களுக்கான தனிப்பட்ட வகுப்பறை", "Courses that fit your goals": "உங்கள் இலக்குகளுக்கேற்ற பாடநெறிகள்",
  "Courses to explore": "ஆராய வேண்டிய பாடநெறிகள்", "Explore all": "அனைத்தையும் பாருங்கள்", "All courses": "அனைத்து பாடநெறிகளும்",
  "All subjects": "அனைத்து பாடங்களும்", "All": "அனைத்தும்", "In progress": "நடப்பில் உள்ளது", "Not started": "தொடங்கவில்லை",
  "Search courses": "பாடநெறிகளைத் தேடுங்கள்", "Filter by subject": "பாடத்தின் அடிப்படையில் வடிகட்டு",
  "No courses match that search. Try a different title.": "இந்தத் தேடலுக்கு பாடநெறிகள் இல்லை. வேறு பெயரை முயற்சிக்கவும்.",
  "Start course": "பாடநெறியைத் தொடங்கு", "Continue course": "பாடநெறியைத் தொடரு", "Continue learning": "கற்றலைத் தொடரு",
  "Complete lessons to build your course progress.": "முன்னேற்றத்தை வளர்க்கப் பாடங்களை முடிக்கவும்.", "New course": "புதிய பாடநெறி", "Beginner": "தொடக்கநிலை", "Intermediate": "இடைநிலை", "All levels": "அனைத்து நிலைகளும்",
  "Design": "வடிவமைப்பு", "Technology": "தொழில்நுட்பம்", "Business": "வணிகம்", "Personal growth": "தனிமுன்னேற்றம்",
  "Science": "அறிவியல்", "Mathematics": "கணிதம்", "Communication": "தொடர்புத்திறன்",
  "Design foundations": "வடிவமைப்பின் அடிப்படைகள்", "Your first steps in coding": "நிரலாக்கத்தில் உங்கள் முதல் படிகள்",
  "Build a business idea": "வணிக யோசனையை உருவாக்குங்கள்", "Build better habits": "சிறந்த பழக்கங்களை உருவாக்குங்கள்",
  "Writing that connects": "மனங்களை இணைக்கும் எழுத்து", "Make sense of data": "தரவுகளைப் புரிந்துகொள்ளுங்கள்",
  "Practical AI literacy": "செயற்கை நுண்ணறிவு அறிமுகம்", "Python for curious beginners": "ஆர்வமுள்ள தொடக்கநிலையாளர்களுக்கான Python",
  "Data storytelling with charts": "விளக்கப்படங்கள் மூலம் தரவுக் கதை", "UX research essentials": "UX ஆய்வின் அடிப்படைகள்",
  "Digital illustration basics": "டிஜிட்டல் ஓவியத்தின் அடிப்படைகள்", "Personal finance for students": "மாணவர்களுக்கான தனிநபர் நிதி",
  "From idea to small business": "யோசனையிலிருந்து சிறு வணிகம் வரை", "Study systems that stick": "நிலையான படிப்பு முறைகள்",
  "Public speaking with confidence": "நம்பிக்கையுடன் மேடையில் பேசுதல்", "Climate science for curious minds": "ஆர்வமுள்ளவர்களுக்கான காலநிலை அறிவியல்",
  "Everyday algebra": "அன்றாட இயற்கணிதம்", "Learn the principles behind clear, thoughtful visuals.": "தெளிவான, கவனமான காட்சிகளுக்கான வடிவமைப்பு விதிகளைக் கற்றுக்கொள்ளுங்கள்.",
  "Get comfortable with the building blocks of the web.": "இணையத்தின் அடிப்படைக் கூறுகளைப் பயன்படுத்திப் பழகுங்கள்.",
  "Turn an early idea into a practical plan for what comes next.": "ஆரம்ப யோசனையை அடுத்த கட்டத்திற்கான நடைமுறைத் திட்டமாக மாற்றுங்கள்.",
  "Create small routines that make room for what you value.": "உங்களுக்கு முக்கியமானவற்றுக்காகச் சிறிய பழக்கங்களை உருவாக்குங்கள்.",
  "Find your voice and make your message easier to understand.": "உங்கள் குரலைக் கண்டறிந்து, கருத்தை எளிதாகப் புரியச் சொல்லுங்கள்.",
  "Read, organize, and share information with confidence.": "தகவல்களை நம்பிக்கையுடன் படித்து, ஒழுங்குபடுத்திப் பகிருங்கள்.",
  "Understand how AI tools work and use them with care.": "AI கருவிகள் எவ்வாறு செயல்படுகின்றன என்பதைப் புரிந்து கவனமாகப் பயன்படுத்துங்கள்.",
  "Assignments & exams": "பணிகள் மற்றும் தேர்வுகள்", "Keep track of due dates, submit your work, and see what you’ve completed.": "கடைசி தேதிகளை அறிந்து, பணிகளைச் சமர்ப்பித்து, முடித்தவற்றைப் பாருங்கள்.",
  "All assignments": "அனைத்துப் பணிகளும்", "All work": "அனைத்துப் பணிகளும்", "To do": "செய்ய வேண்டியது", "Submitted": "சமர்ப்பிக்கப்பட்டது", "Graded": "மதிப்பிடப்பட்டது",
  "Submit assignment": "பணியைச் சமர்ப்பி", "Assignment title": "பணியின் தலைப்பு", "Course title": "பாடநெறியின் பெயர்",
  "Course description": "பாடநெறி விளக்கம்", "Category": "வகை", "Publish course": "பாடநெறியை வெளியிடு", "Create a learning path": "கற்றல் பாதையை உருவாக்கு",
  "Analytics": "பகுப்பாய்வு", "See your habits, course progress, and the skills you’re building.": "உங்கள் பழக்கங்கள், பாடநெறி முன்னேற்றம் மற்றும் வளர்க்கும் திறன்களைப் பாருங்கள்.",
  "Learning analytics": "கற்றல் பகுப்பாய்வு", "Course progress": "பாடநெறி முன்னேற்றம்", "Avg. progress": "சராசரி முன்னேற்றம்",
  "Last quiz score": "கடைசி வினாடி வினா மதிப்பெண்", "Study time this week": "இந்த வாரப் படிப்பு நேரம்", "Weekly engagement": "வாராந்திர பங்கேற்பு",
  "Your completed learning, collected in one place.": "நீங்கள் முடித்த கற்றல் அனைத்தும் ஒரே இடத்தில்.", "Complete a course to unlock a certificate you can celebrate and share.": "சான்றிதழைப் பெற ஒரு பாடநெறியை முடித்து, உங்கள் வெற்றியைப் பகிருங்கள்.",
  "COURSE CERTIFICATE": "பாடநெறிச் சான்றிதழ்", "Awarded to": "பெறுபவர்", "Recent learners": "சமீபத்திய கற்பவர்கள்",
  "Join a session or catch up with your class schedule.": "வகுப்பில் இணையுங்கள் அல்லது உங்கள் வகுப்பு அட்டவணையைப் பாருங்கள்.", "Today’s sessions": "இன்றைய வகுப்புகள்", "UPCOMING ON YOUR CALENDAR": "உங்கள் அட்டவணையில் அடுத்து",
  "Join live class": "நேரலை வகுப்பில் சேருங்கள்", "Live classes": "நேரலை வகுப்புகள்", "View all": "அனைத்தையும் காண்க", "View courses": "பாடநெறிகளைக் காண்க",
  "Your AI tutor": "உங்கள் AI ஆசிரியர்", "Ask AI tutor": "AI ஆசிரியரிடம் கேளுங்கள்", "Ask your tutor": "ஆசிரியரிடம் கேளுங்கள்",
  "Hi there! I can help you review a topic, plan a study session, or explain a tricky idea. What are you learning today?": "வணக்கம்! பாடத்தை மீள்பார்க்கவும், படிப்பு நேரத்தைத் திட்டமிடவும், கடினமான கருத்தை விளக்கவும் உதவுகிறேன். இன்று என்ன கற்கிறீர்கள்?",
  "Plan a study session": "படிப்பு நேரத்தைத் திட்டமிடு", "Explain a concept": "ஒரு கருத்தை விளக்கு", "Practice for an exam": "தேர்வுக்குப் பயிற்சி செய்",
  "A high-level view of platform health and learning activity.": "தளத்தின் நிலை மற்றும் கற்றல் செயல்பாடுகளின் சுருக்கம்.", "Platform overview": "தளக் கண்ணோட்டம்", "System health": "அமைப்பு நிலை",
  "MongoDB connection": "MongoDB இணைப்பு", "Account service": "கணக்கு சேவை", "Checking database…": "தரவுத்தளத்தைச் சரிபார்க்கிறது…",
  "Waiting for MongoDB": "MongoDB-க்காகக் காத்திருக்கிறது", "MongoDB connected": "MongoDB இணைக்கப்பட்டது", "Database not connected": "தரவுத்தளம் இணைக்கப்படவில்லை",
  "Operational": "செயல்பாட்டில் உள்ளது", "Unavailable": "கிடைக்கவில்லை", "Last checked": "கடைசியாகச் சரிபார்த்தது",
  "Preview mode · Sample platform data is shown here. Admin access is not enabled on this account.": "முன்னோட்டம் · மாதிரி தளத் தரவு காட்டப்படுகிறது. இந்தக் கணக்கில் நிர்வாக அணுகல் இல்லை.",
  "Submissions in this preview are saved in this browser.": "முன்னோட்டத்தில் சமர்ப்பிப்புகள் இந்த உலாவியில் சேமிக்கப்படும்.", "Set your username": "பயனர்பெயரை அமை", "Sign in to your profile": "சுயவிவரத்தில் உள்நுழை",
  "You’re all caught up. Your next class is Organic Chemistry at 3:30 PM.": "அனைத்தையும் பார்த்துவிட்டீர்கள். உங்கள் அடுத்த வகுப்பு மாலை 3:30 மணிக்கு கரிம வேதியியல்.",
  "No work in this view. You’re all caught up.": "இங்கே பணிகள் இல்லை. அனைத்தையும் முடித்துவிட்டீர்கள்.", "Checking": "சரிபார்க்கிறது", "Today": "இன்று", "Just now": "இப்போது",
  "View class": "வகுப்பைக் காண்க", "Show password": "கடவுச்சொல்லைக் காட்டு", "Hide password": "கடவுச்சொல்லை மறை",
  "Use a password with at least 8 characters.": "குறைந்தது 8 எழுத்துகள் கொண்ட கடவுச்சொல்லைப் பயன்படுத்துங்கள்.",
  "Enter your full name to create your learning profile.": "கற்றல் சுயவிவரத்தை உருவாக்க முழுப் பெயரை உள்ளிடுங்கள்.",
  "Your username must be 3–20 letters, numbers, dots, underscores, or hyphens.": "பயனர்பெயர் 3–20 எழுத்துகள், எண்கள், புள்ளி, அடிக்கோடு அல்லது ஹைபனை கொண்டிருக்கலாம்.",
  "You’re making steady progress in": "நீங்கள் தொடர்ந்து முன்னேறுகிறீர்கள்:", "Keep your momentum going": "தொடர்ந்து முன்னேறுங்கள்",
  "Progress you can feel": "உணரக்கூடிய முன்னேற்றம்", "Small steps add up": "சிறிய படிகள் பெரிய பலன் தரும்", "You’ve got this.": "உங்களால் முடியும்.",
  "A brighter way": "புதிய ஒளிமிகு கற்றல்", "A learning nudge": "கற்றலுக்கான சிறு ஊக்கம்", "A NOTE FROM YOUR AI TUTOR": "உங்கள் AI ஆசிரியரிடமிருந்து ஒரு குறிப்பு",
  "Across 4 active courses": "4 செயலில் உள்ள பாடநெறிகளில்", "Active": "செயலில்", "Activity feed": "செயல்பாடுகள்",
  "Algebra basics": "இயற்கணித அடிப்படைகள்", "Already have a profile?": "ஏற்கனவே சுயவிவரம் உள்ளதா?", "ASSIGNMENT": "பணி",
  "Best time": "சிறந்த நேரம்", "1 class happening today": "இன்று 1 வகுப்பு நடைபெறுகிறது", "100 learners completed a course this week": "இந்த வாரம் 100 கற்பவர்கள் பாடநெறியை முடித்தனர்",
  "COURSES AND REVIEWS": "பாடநெறிகளும் மதிப்புரைகளும்", "Courses and reviews": "பாடநெறிகளும் மதிப்புரைகளும்", "Design critique: share your work": "வடிவமைப்பு மதிப்பாய்வு: உங்கள் பணியைப் பகிருங்கள்",
  "Feedback for learner": "கற்பவருக்கான கருத்து", "Getting started with JavaScript": "JavaScript-இல் தொடங்குதல்", "Here to help you learn": "உங்கள் கற்றலுக்கு உதவ இங்கே",
  "INSTRUCTOR COURSE BUILDER": "ஆசிரியர் பாடநெறி உருவாக்கி", "Introduction to data storytelling · 8 min ago": "தரவு கதைசொல்லல் அறிமுகம் · 8 நிமிடங்களுக்கு முன்",
  "Join Dr. A. Rao and your classmates for a guided review of reaction mechanisms and the questions you’ve been working on.": "வினைமுறை மாற்றங்களையும் நீங்கள் பயிற்சி செய்த கேள்விகளையும் டாக்டர் ஏ. ராவ் மற்றும் வகுப்புத் தோழர்களுடன் சேர்ந்து மீள்பாருங்கள்.",
  "Keep learning to earn more": "மேலும் கற்றுச் சான்றிதழ்களைப் பெறுங்கள்", "KEEP YOUR MOMENTUM": "உங்கள் வேகத்தைத் தொடருங்கள்",
  "LEARN TOGETHER, WHEREVER YOU ARE": "எங்கிருந்தாலும் ஒன்றாகக் கற்போம்", "LEARNERS NEED YOUR EYES": "கற்பவர்களின் பணிகளை மதிப்பாய்வு செய்யுங்கள்",
  "Lessons": "பாடங்கள்", "LIVE": "நேரலை", "Live class started": "நேரலை வகுப்பு தொடங்கியது", "LIVE SESSION": "நேரலை வகுப்பு",
  "MAKE A LITTLE SPACE": "சிறிது நேரம் ஒதுக்குங்கள்", "Milestone reached": "இலக்கை அடைந்தீர்கள்", "More sessions": "மேலும் அமர்வுகள்",
  "New course published": "புதிய பாடநெறி வெளியிடப்பட்டது", "New instructor joined": "புதிய ஆசிரியர் இணைந்தார்", "NICE WORK SO FAR": "இதுவரை சிறப்பாகச் செய்துள்ளீர்கள்",
  "No pressure. Every attempt is a chance to learn something new.": "அழுத்தம் வேண்டாம். ஒவ்வொரு முயற்சியும் புதிதாகக் கற்கும் வாய்ப்பு.",
  "One more day to reach your goal": "உங்கள் இலக்கை அடைய இன்னும் ஒரு நாள்", "One thing at a time. Pick a session and give your attention a place to land.": "ஒரு நேரத்தில் ஒரு செயல். ஒரு அமர்வைத் தேர்ந்தெடுத்து கவனத்துடன் கற்கத் தொடங்குங்கள்.",
  "ONLINE": "இணையத்தில்", "Organic Chemistry": "கரிம வேதியியல்", "Personal overview": "தனிப்பட்ட கண்ணோட்டம்",
  "PICK UP WHERE YOU LEFT OFF": "நீங்கள் நிறுத்திய இடத்திலிருந்து தொடருங்கள்", "Plan courses, support learners, and keep an eye on class progress.": "பாடநெறிகளைத் திட்டமிட்டு, கற்பவர்களுக்கு உதவி, வகுப்பு முன்னேற்றத்தைக் கண்காணியுங்கள்.",
  "PLATFORM PULSE": "தளத்தின் நிலை", "Preview tutor · Responses are sample guidance": "முன்னோட்ட ஆசிரியர் · பதில்கள் மாதிரி வழிகாட்டுதல்கள்",
  "PRACTICE MAKES PROGRESS": "பயிற்சி முன்னேற்றம் தரும்", "Recent platform events": "சமீபத்திய தள நிகழ்வுகள்", "RECENT PLATFORM EVENTS": "சமீபத்திய தள நிகழ்வுகள்",
  "Review queue": "மதிப்பாய்வு வரிசை", "Review submission": "சமர்ப்பிப்பை மதிப்பாய்வு செய்", "Save grade": "மதிப்பெண்ணைச் சேமி", "Score out of": "மொத்த மதிப்பெண்",
  "Short practice sessions help new ideas stick.": "சிறிய பயிற்சி அமர்வுகள் புதிய கருத்துகளை நினைவில் பதிய உதவும்.",
  "SHOWING YOUR RHYTHM": "உங்கள் கற்றல் பழக்கம்", "Sorted by due date": "கடைசி தேதிப்படி வரிசைப்படுத்தப்பட்டது", "STARTS SOON": "விரைவில் தொடங்கும்",
  "Steady beats": "தொடர்ச்சியே சிறந்தது", "Submitted just now": "இப்போது சமர்ப்பிக்கப்பட்டது", "THE COURSE PATH": "பாடநெறிப் பாதை",
  "UP NEXT": "அடுத்து", "View all users": "அனைத்து பயனர்களையும் காண்க", "YOUR EFFORT, MADE VISIBLE": "உங்கள் முயற்சியின் முன்னேற்றம்",
  "YOUR LEARNING, IN ONE PLACE": "உங்கள் கற்றல் அனைத்தும் ஒரே இடத்தில்", "YOUR NEXT LEARNING ADVENTURE": "உங்கள் அடுத்த கற்றல் பயணம்",
  "YOUR NEXT MILESTONE": "உங்கள் அடுத்த இலக்கு", "YOUR NEXT STEPS, ALL IN ONE PLACE": "அடுத்த படிகள் அனைத்தும் ஒரே இடத்தில்",
  "Your profile is stored in MongoDB. Your password is stored as a secure hash, never as plain text.": "உங்கள் சுயவிவரம் MongoDB-இல் சேமிக்கப்படுகிறது. கடவுச்சொல் பாதுகாப்பான குறியீடாகச் சேமிக்கப்படும்; சாதாரண உரையாக அல்ல.",
  "Your response": "உங்கள் பதில்", "YOUR TEACHING CALENDAR": "உங்கள் கற்பித்தல் அட்டவணை", "YOUR TEACHING SPACE": "உங்கள் கற்பித்தல் பகுதி",
  "YOUR WEEKLY FOCUS": "உங்கள் வாராந்திர கவனம்", "Warm up with a few questions on equations and variables. Your score stays on this device in this preview.": "சமன்பாடுகள் மற்றும் மாறிகள் குறித்த சில கேள்விகளுடன் பயிற்சியைத் தொடங்குங்கள். முன்னோட்ட மதிப்பெண் இந்தச் சாதனத்தில் சேமிக்கப்படும்.",
  "Web application": "இணையப் பயன்பாடு", "1 earned": "1 பெற்றது", "4 of 7 days active": "7 நாட்களில் 4 நாட்கள் செயல்பாடு",
  "Reading settings": "வாசிப்பு அமைப்புகள்", "Text size and contrast": "எழுத்தளவும் தெளிவும்", "Choose language": "மொழியைத் தேர்ந்தெடு",
  "Choose website theme": "தளத் தோற்றத்தைத் தேர்ந்தெடு", "Change theme": "தோற்றத்தை மாற்று", "Sign out": "வெளியேறு",
  "Notifications": "அறிவிப்புகள்", "Open navigation": "வழிசெலுத்தலைத் திற", "Choose a workspace": "பணியிடத்தைத் தேர்ந்தெடு",
  "Sign in or create profile": "உள்நுழையவும் அல்லது சுயவிவரம் உருவாக்கவும்", "Reset focus timer": "கவன நேரத்தை மீட்டமை",
  "Search courses": "பாடநெறிகளைத் தேடுங்கள்", "e.g. Jordan Lee": "உதா. குமார்", "At least 8 characters": "குறைந்தது 8 எழுத்துகள்",
  "you@example.com or username": "மின்னஞ்சல் அல்லது பயனர்பெயர்", "Use 3–20 letters, numbers, dots, underscores, or hyphens": "3–20 எழுத்துகள், எண்கள், புள்ளி, அடிக்கோடு அல்லது ஹைபனைப் பயன்படுத்துங்கள்",
  "Username must be 3–20 letters, numbers, dots, underscores, or hyphens.": "பயனர்பெயர் 3–20 எழுத்துகள், எண்கள், புள்ளி, அடிக்கோடு அல்லது ஹைபனை கொண்டிருக்கலாம்.",
  "Forest theme": "பசுமைத் தோற்றம்", "Lavender theme": "லாவெண்டர் தோற்றம்", "Midnight theme": "நள்ளிரவுத் தோற்றம்",
  "CELEBRATE HOW FAR YOU’VE COME": "நீங்கள் வந்தடைந்த தூரத்தைக் கொண்டாடுங்கள்", "Complete the course to earn your next certificate.": "அடுத்த சான்றிதழைப் பெற பாடநெறியை முடிக்கவும்.",
  "Coming up next": "அடுத்து வருவது", "COMMUNITY SNAPSHOT": "சமூகத்தின் கற்றல் நிலை", "CREATE A COURSE": "பாடநெறியை உருவாக்கு",
  "CURATED FOR YOUR NEXT STEP": "உங்கள் அடுத்த படிக்காகத் தேர்ந்தெடுக்கப்பட்டது", "Course performance": "பாடநெறி செயல்திறன்",
  "Courses and reviews": "பாடநெறிகளும் மதிப்புரைகளும்", "Day streak": "தொடர் கற்றல் நாட்கள்", "days": "நாட்கள்",
  "Design foundations · Office hours": "வடிவமைப்பின் அடிப்படைகள் · ஆலோசனை நேரம்", "Design foundations · With Maya Chen": "வடிவமைப்பின் அடிப்படைகள் · மாயா சென்னுடன்",
  "EN · 2026": "ஆங்கிலம் · 2026", "Explain a concept": "ஒரு கருத்தை விளக்கு", "Full name": "முழுப் பெயர்",
  "Foundations of": "அடிப்படைகள்:", "from last week": "கடந்த வாரத்திலிருந்து", "from your last quiz": "கடைசி வினாடி வினாவிலிருந்து",
  "IN 1H 30M": "1 மணி 30 நிமிடத்தில்", "Instructor · Joined yesterday": "ஆசிரியர் · நேற்று இணைந்தார்", "Introduction to data storytelling": "தரவு கதைசொல்லல் அறிமுகம்",
  "Live class · Today, 3:30 PM": "நேரலை வகுப்பு · இன்று மாலை 3:30", "Live class · Today, 3:30 PM": "நேரலை வகுப்பு · இன்று மாலை 3:30",
  "Organic Chemistry · Dr. A. Rao": "கரிம வேதியியல் · டாக்டர் ஏ. ராவ்", "Organic Chemistry · Q&A and review": "கரிம வேதியியல் · கேள்வி-பதில் மற்றும் மீள்பார்வை",
  "Preview tutor · Responses are sample guidance": "முன்னோட்ட ஆசிரியர் · பதில்கள் மாதிரி வழிகாட்டுதல்கள்", "Room 02 · 38 learners registered": "அறை 02 · 38 கற்பவர்கள் பதிவு செய்துள்ளனர்",
  "Room 04 · 142 learners registered": "அறை 04 · 142 கற்பவர்கள் பதிவு செய்துள்ளனர்", "Short practice sessions help new ideas stick.": "சிறிய பயிற்சி அமர்வுகள் புதிய கருத்துகளை நினைவில் பதிய உதவும்.",
  "Student · Joined Dec 1": "மாணவர் · டிசம்பர் 1 அன்று இணைந்தார்", "Student · Joined today": "மாணவர் · இன்று இணைந்தார்", "THU": "வியா", "FRI": "வெள்",
  "Your first steps in coding · With Sam Okafor": "நிரலாக்கத்தில் உங்கள் முதல் படிகள் · சாம் ஒகாஃபருடன்",
  "Your progress is strongest when you return to a course a few times each week. Try a 15-minute focus sprint between classes.": "ஒவ்வொரு வாரமும் பாடநெறிக்குத் திரும்பிப் படிப்பது உங்கள் முன்னேற்றத்தை வலுப்படுத்தும். வகுப்புகளுக்கு இடையில் 15 நிமிட கவனப் பயிற்சியை முயற்சிக்கவும்.",
  "Your response": "உங்கள் பதில்", "Your week is growing": "இந்த வாரம் உங்கள் முன்னேற்றம் தொடர்கிறது", "Organic Chemistry": "கரிம வேதியியல்",
  "＋ Create a course": "＋ பாடநெறியை உருவாக்கு", "Create a course": "பாடநெறியை உருவாக்கு", "Draft a course for your learners. It will appear in the student course catalog in this preview.": "கற்பவர்களுக்கான பாடநெறியை உருவாக்குங்கள். இது முன்னோட்டத்தில் மாணவர் பாடநெறிப் பட்டியலில் தோன்றும்.",
  "Quiz & practice": "வினாடி வினா மற்றும் பயிற்சி", "QUICK PRACTICE": "விரைவு பயிற்சி", "Short practice sessions help new ideas stick.": "சிறிய பயிற்சி அமர்வுகள் புதிய கருத்துகளை நினைவில் பதிய உதவும்.",
  "Courses that fit your goals": "உங்கள் இலக்குகளுக்கேற்ற பாடநெறிகள்", "Keep learning to earn more": "மேலும் கற்றுச் சான்றிதழ்களைப் பெறுங்கள்", "Your completed learning, collected in one place.": "நீங்கள் முடித்த கற்றல் அனைத்தும் ஒரே இடத்தில்.",
  "Your profile is stored in MongoDB. Your password is stored as a secure hash, never as plain text.": "உங்கள் சுயவிவரம் MongoDB-இல் சேமிக்கப்படுகிறது. கடவுச்சொல் பாதுகாப்பான குறியீடாகச் சேமிக்கப்படும்; சாதாரண உரையாக அல்ல.",
  "View all users": "அனைத்து பயனர்களையும் காண்க", "The class room preview is ready. Live video will connect when a class service is configured.": "வகுப்பறை முன்னோட்டம் தயார். வகுப்பு சேவை அமைக்கப்பட்டதும் நேரலை காணொளி இணைக்கப்படும்.",
  "The course was added for this visit, but browser storage is unavailable.": "பாடநெறி இந்த வருகைக்காகச் சேர்க்கப்பட்டது; உலாவி சேமிப்பிடம் கிடைக்கவில்லை.", "No written response was included.": "எழுத்துப்பூர்வமான பதில் சேர்க்கப்படவில்லை.",
  "Your review queue is clear. New submissions will appear here.": "மதிப்பாய்வுப் பணிகள் இல்லை. புதிய சமர்ப்பிப்புகள் இங்கே தோன்றும்.", "Enter a whole-number score within the assignment points.": "பணியின் மொத்த மதிப்பெண்களுக்குள் முழு எண்ணை உள்ளிடுங்கள்.",
  "Grade saved and added to the learner’s feedback.": "மதிப்பெண் சேமிக்கப்பட்டு கற்பவருக்கான கருத்தில் சேர்க்கப்பட்டது.", "A course with that title already exists.": "அந்தத் தலைப்பில் பாடநெறி ஏற்கனவே உள்ளது.",
  "Course published to the student preview.": "மாணவர் முன்னோட்டத்தில் பாடநெறி வெளியிடப்பட்டது.", "Welcome to EduNex,": "EduNex-க்கு வரவேற்கிறோம்,", "Welcome back,": "மீண்டும் வரவேற்கிறோம்,",
  "The class room preview is ready.": "வகுப்பறை முன்னோட்டம் தயார்.", "All systems operational": "அனைத்து அமைப்புகளும் செயல்படுகின்றன", "Backend offline": "பின்தளம் இணைப்பில் இல்லை",
  "Preview role only": "பணிப் பார்வை முன்னோட்டம்", "Database not connected": "தரவுத்தளம் இணைக்கப்படவில்லை", "Backend unavailable": "பின்தளம் கிடைக்கவில்லை",
  "Points": "மதிப்பெண்கள்", "Due date": "கடைசி தேதி", "Due today": "இன்று சமர்ப்பிக்கவும்", "Due tomorrow": "நாளை சமர்ப்பிக்கவும்", "Past due": "காலக்கெடு கடந்தது", "Reviewed": "மதிப்பாய்வு செய்யப்பட்டது",
  "Mon": "திங்கள்", "Tue": "செவ்வாய்", "Wed": "புதன்", "Thu": "வியாழன்", "Fri": "வெள்ளி", "Sat": "சனி", "Sun": "ஞாயிறு",
  "Monday": "திங்கள்", "Tuesday": "செவ்வாய்", "Wednesday": "புதன்", "Thursday": "வியாழன்", "Friday": "வெள்ளி", "Saturday": "சனி", "Sunday": "ஞாயிறு",
  "Week 1": "வாரம் 1", "Week 2": "வாரம் 2", "Week 3": "வாரம் 3", "Week 4": "வாரம் 4", "Aug": "ஆகஸ்ட்", "Sep": "செப்டம்பர்", "Oct": "அக்டோபர்", "Nov": "நவம்பர்", "Dec": "டிசம்பர்",
  "Write your first programs and make small ideas come alive.": "உங்கள் முதல் நிரல்களை எழுதி, சிறிய யோசனைகளைச் செயல்படுத்துங்கள்.",
  "Turn information into clear visuals and memorable stories.": "தகவல்களைத் தெளிவான காட்சிகளாகவும் நினைவில் நிற்கும் கதைகளாகவும் மாற்றுங்கள்.",
  "Ask better questions and design around real people.": "சிறந்த கேள்விகளைக் கேட்டு, உண்மையான பயனர்களுக்காக வடிவமைக்கவும்.",
  "Explore shape, color, and composition in digital art.": "டிஜிட்டல் கலையில் வடிவம், நிறம் மற்றும் அமைப்பை ஆராயுங்கள்.",
  "Build a simple budget and make informed money choices.": "எளிய வரவு செலவுத் திட்டம் அமைத்து, பணம் தொடர்பான தெளிவான முடிவுகளை எடுக்கவும்.",
  "Test an idea, find your audience, and make a first plan.": "யோசனையைச் சோதித்து, பயனர்களைக் கண்டறிந்து, முதல் திட்டத்தை உருவாக்குங்கள்.",
  "Build a study routine that works with your real life.": "உங்கள் அன்றாட வாழ்க்கைக்கு ஏற்ற படிப்பு முறையை உருவாக்குங்கள்.",
  "Share your ideas clearly in class and beyond.": "வகுப்பிலும் அதற்கு வெளியேயும் உங்கள் யோசனைகளைத் தெளிவாகப் பகிருங்கள்.",
  "Explore climate systems and practical paths to change.": "காலநிலை அமைப்புகளையும் மாற்றத்திற்கான நடைமுறை வழிகளையும் ஆராயுங்கள்.",
  "Make equations feel more familiar, one step at a time.": "ஒவ்வொரு படியாகப் பயிற்சி செய்து சமன்பாடுகளை எளிதாகப் புரிந்துகொள்ளுங்கள்.",
  "Solve for x: 3x + 5 = 20": "x-ஐக் காண்க: 3x + 5 = 20", "Exactly! Subtract 5 from both sides, then divide by 3.": "சரியாகக் கண்டீர்கள்! இரு பக்கங்களிலிருந்தும் 5-ஐக் கழித்து, 3-ஆல் வகுக்கவும்.",
  "Which expression is equivalent to 2(a + 4)?": "2(a + 4)-க்கு இணையான கோவை எது?", "That’s right. The 2 multiplies both terms inside the brackets.": "சரி. அடைப்புக்குறிக்குள் உள்ள இரு உறுப்புகளையும் 2-ஆல் பெருக்க வேண்டும்.",
  "If y = 4, what is the value of 2y²?": "y = 4 எனில், 2y²-ன் மதிப்பு என்ன?", "Correct. Square 4 first to get 16, then multiply by 2.": "சரி. முதலில் 4-ஐ வர்க்கப்படுத்தி 16 பெறுங்கள்; பிறகு 2-ஆல் பெருக்குங்கள்.",
  "Weekly problem set: linear equations": "வாரப் பயிற்சி: நேரியல் சமன்பாடுகள்", "A color palette with a point of view": "கருத்தை வெளிப்படுத்தும் வண்ணத் தொகுப்பு",
  "Semantic HTML check-in": "Semantic HTML பயிற்சி", "One-page business idea": "ஒரு பக்க வணிக யோசனை", "Problem set": "கணக்குப் பயிற்சி",
  "Creative assignment": "படைப்புப் பணி", "Practice submission": "பயிற்சி சமர்ப்பிப்பு", "Project": "திட்டம்",
  "Solve the five equations in your course notes. Show the steps you used to isolate each variable, then explain one method in your own words.": "பாடக் குறிப்புகளில் உள்ள ஐந்து சமன்பாடுகளையும் தீர்க்கவும். ஒவ்வொரு மாறியையும் தனியாக்கிய படிகளைக் காட்டி, ஒரு முறையை உங்கள் சொற்களில் விளக்குங்கள்.",
  "Create a small color palette for a place or feeling that matters to you. Describe your choices and explain how contrast helps guide attention.": "உங்களுக்கு முக்கியமான இடம் அல்லது உணர்வுக்கான சிறிய வண்ணத் தொகுப்பை உருவாக்குங்கள். உங்கள் தேர்வுகளையும், நிற வேறுபாடு கவனத்தை எவ்வாறு வழிநடத்துகிறது என்பதையும் விளக்குங்கள்.",
  "Build a short page with a header, navigation, main content, and footer. In a few sentences, explain why semantic elements make a page easier to use.": "தலைப்பு, வழிசெலுத்தல், முதன்மை உள்ளடக்கம், அடிக்குறிப்பு கொண்ட சிறிய வலைப்பக்கத்தை உருவாக்குங்கள். Semantic கூறுகள் பக்கத்தை எளிதாகப் பயன்படுத்த உதவுவது ஏன் என்பதை விளக்குங்கள்.",
  "Summarize who your idea helps, the problem it solves, and one small way you could test it. Keep it clear enough to share with a classmate.": "உங்கள் யோசனை யாருக்கு உதவுகிறது, எந்தப் பிரச்சினையைத் தீர்க்கிறது, அதைச் சோதிக்க ஒரு சிறிய வழி என்ன என்பதைச் சுருக்குங்கள். வகுப்புத் தோழருடன் பகிரும் அளவுக்குத் தெளிவாக எழுதுங்கள்.",
  "Thoughtful work. Add one more concrete example to make your reasoning even clearer.": "கவனமாகச் செய்துள்ளீர்கள். உங்கள் விளக்கத்தை இன்னும் தெளிவாக்க ஒரு குறிப்பிட்ட உதாரணத்தைச் சேர்க்கவும்.",
  "Progress is updated for this visit, but browser storage is unavailable.": "முன்னேற்றம் இந்த வருகைக்காகப் புதுப்பிக்கப்பட்டது; உலாவி சேமிப்பிடம் கிடைக்கவில்லை.",
  "Your submission is saved for this visit, but browser storage is unavailable.": "சமர்ப்பிப்பு இந்த வருகைக்காகச் சேமிக்கப்பட்டது; உலாவி சேமிப்பிடம் கிடைக்கவில்லை.",
  "Your profile is active for this visit, but browser storage is unavailable.": "சுயவிவரம் இந்த வருகைக்காகச் செயல்பாட்டில் உள்ளது; உலாவி சேமிப்பிடம் கிடைக்கவில்லை.",
  "Signed in for this visit; browser session storage is unavailable.": "இந்த வருகைக்காக உள்நுழைந்துள்ளீர்கள்; உலாவி அமர்வு சேமிப்பிடம் கிடைக்கவில்லை.",
  "EduNex could not complete your sign-in.": "EduNex-இல் உங்களை உள்நுழைக்க முடியவில்லை.", "Could not reach the EduNex account service.": "EduNex கணக்குச் சேவையை அணுக முடியவில்லை.",
  "Could not connect to the EduNex account service.": "EduNex கணக்குச் சேவையுடன் இணைக்க முடியவில்லை.", "Could not connect to EduNex.": "EduNex-உடன் இணைக்க முடியவில்லை.", "Session expired": "அமர்வு காலாவதியானது",
  "Added": "சேர்க்கப்பட்டது", "to your learning plan.": "உங்கள் கற்றல் திட்டத்தில்.", "Course complete! You earned a new milestone.": "பாடநெறி முடிந்தது! புதிய இலக்கை அடைந்துள்ளீர்கள்.",
  "Lesson complete. Nice progress!": "பாடம் முடிந்தது. நல்ல முன்னேற்றம்!", "Focus sprint complete. Great work!": "கவனப் பயிற்சி முடிந்தது. சிறப்பாகச் செய்தீர்கள்!",
  "Assignment submitted. Nice work!": "பணி சமர்ப்பிக்கப்பட்டது. சிறப்பாகச் செய்தீர்கள்!", "Grade saved and added to the learner’s feedback.": "மதிப்பெண் சேமிக்கப்பட்டு கற்பவருக்கான கருத்தில் சேர்க்கப்பட்டது.",
  "Signed in as": "உள்நுழைந்துள்ளீர்கள்:", "learners": "கற்பவர்கள்", "average completion.": "சராசரி நிறைவு.",
  "Could not connect to the EduNex account service.": "EduNex கணக்குச் சேவையுடன் இணைக்க முடியவில்லை.", "Could not complete the request.": "கோரிக்கையை நிறைவேற்ற முடியவில்லை.",
  "Completed": "முடிந்தது", "Resume": "தொடரவும்", "Start": "தொடங்கு", "minutes": "நிமிடங்கள்", "min": "நிமி.",
  "courses": "பாடநெறிகள்", "course": "பாடநெறி", "lessons": "பாடங்கள்", "lesson": "பாடம்", "complete": "முடிந்தது", "completed": "முடிக்கப்பட்டது", "correct": "சரி"
};

Object.assign(tamilTranslations, {
  "Training studio": "பயிற்சிக் கூடம்", "Adaptive learning": "தகவமைவு கற்றல்", "YOUR PERSONAL TRAINING LAB": "உங்களுக்கான பயிற்சிக் கூடம்",
  "Build skills that": "நிலைக்கும் திறன்களை", "stick.": "உருவாக்குங்கள்.", "Choose a subject": "ஒரு பாடத்தைத் தேர்ந்தெடுக்கவும்",
  "Adaptive": "தகவமைவு", "Speed round": "வேகச் சுற்று", "Deep review": "ஆழமான மீள்பார்வை", "Personal feedback": "தனிப்பட்ட கருத்து", "Two-minute sprint": "இரண்டு நிமிடப் பயிற்சி",
  "Detailed explanations": "விரிவான விளக்கங்கள்", "Correct answers raise the challenge; misses ease it.": "சரியான பதில்களுக்கு அடுத்த கேள்வி சவாலாகும்; தவறுகளுக்கு எளிதான கேள்வி வரும்.",
  "A two-minute sprint to sharpen recall.": "நினைவாற்றலை மேம்படுத்த இரண்டு நிமிடப் பயிற்சி.", "Step-by-step explanations connect each idea.": "ஒவ்வொரு கருத்தையும் படிப்படியான விளக்கங்கள் மூலம் புரிந்துகொள்ளுங்கள்.",
  "New session": "புதிய அமர்வு", "Quick practice": "விரைவு பயிற்சி", "All subjects": "அனைத்து பாடங்களும்",
  "Choose a subject and a practice style. EduNex adjusts the session to your pace and gives you useful feedback as you go.": "ஒரு பாடத்தையும் பயிற்சி முறையையும் தேர்ந்தெடுக்கவும். EduNex உங்கள் வேகத்திற்கேற்ப அமர்வை அமைத்து வழிகாட்டும் கருத்துகளை வழங்கும்.",
  "Not quite. Here is how to reason it through:": "முழுமையாக இல்லை. இதை இவ்வாறு சிந்தித்துப் பாருங்கள்:", "Nice work!": "சிறப்பாகச் செய்தீர்கள்!", "You finished": "நீங்கள் முடித்தது:", "training.": "பயிற்சி.",
  "answers correct": "பதில்கள் சரி", "See your results": "முடிவுகளைப் பாருங்கள்", "Next question": "அடுத்த கேள்வி", "Try again": "மீண்டும் முயற்சி செய்",
  "Make room for your": "உங்கள்", "next big leap.": "அடுத்த பெரிய முன்னேற்றத்திற்குத் தயாராகுங்கள்.", "EDUNEX PLUS": "EDUNEX பிளஸ்",
  "Get the space, guidance, and momentum to take your learning further.": "உங்கள் கற்றலை அடுத்த நிலைக்குக் கொண்டு செல்லும் இடம், வழிகாட்டுதல் மற்றும் ஊக்கத்தைப் பெறுங்கள்.",
  "Learn without limits": "வரம்பில்லாமல் கற்கலாம்", "Practice with a personal coach": "தனிப்பட்ட பயிற்சியாளருடன் பயிற்சி செய்யுங்கள்", "Celebrate every milestone": "ஒவ்வொரு இலக்கையும் கொண்டாடுங்கள்", "Explore plans": "திட்டங்களைப் பாருங்கள்",
  "A PLAN FOR EVERY LEARNER": "ஒவ்வொரு கற்பவருக்கும் ஒரு திட்டம்", "Choose your learning pace": "உங்கள் கற்றல் வேகத்தைத் தேர்ந்தெடுங்கள்", "Start free or unlock more ways to grow with Premium.": "இலவசமாகத் தொடங்குங்கள் அல்லது Premium மூலம் மேலும் வளருங்கள்.",
  "Monthly": "மாதாந்திரம்", "Yearly": "ஆண்டுதோறும்", "Save 30%": "30% சேமிப்பு", "START HERE": "இங்கே தொடங்குங்கள்", "Free": "இலவசம்", "forever": "என்றும்",
  "A bright start for curious minds.": "ஆர்வமுள்ளவர்களுக்கான சிறந்த தொடக்கம்.", "Current plan": "தற்போதைய திட்டம்", "FOR YOUR NEXT LEVEL": "உங்கள் அடுத்த நிலைக்காக", "MOST POPULAR": "மிகவும் பிரபலம்",
  "More focus, deeper practice, bigger possibilities.": "அதிக கவனம், ஆழமான பயிற்சி, பெரிய வாய்ப்புகள்.", "Available in this preview": "இந்த முன்னோட்டத்தில் கிடைக்கும்", "Active on this device": "இந்தச் சாதனத்தில் செயல்பாட்டில் உள்ளது",
  "Billed monthly · sample pricing": "மாதாந்திரக் கட்டணம் · மாதிரி விலை", "Billed yearly · sample pricing": "ஆண்டுக் கட்டணம் · மாதிரி விலை", "/ month": "/ மாதம்", "/ year": "/ ஆண்டு",
  "Start Premium preview": "Premium முன்னோட்டத்தைத் தொடங்கு", "Premium preview active": "Premium முன்னோட்டம் செயல்பாட்டில் உள்ளது", "Everything in Free": "இலவசத் திட்டத்தின் அனைத்தும்",
  "Deep Review training with guided explanations": "வழிகாட்டும் விளக்கங்களுடன் ஆழமான பயிற்சி", "Unlimited personalized practice sessions": "வரம்பில்லாத தனிப்பட்ட பயிற்சி அமர்வுகள்", "Advanced progress insights": "மேம்பட்ட முன்னேற்றப் பகுப்பாய்வு",
  "Downloadable course certificates": "பதிவிறக்கக்கூடிய பாடநெறிச் சான்றிதழ்கள்", "Priority learning support": "முன்னுரிமை கற்றல் உதவி", "Explore the course library": "பாடநெறி நூலகத்தைப் பாருங்கள்",
  "Practice with core training modes": "அடிப்படைப் பயிற்சி முறைகளைப் பயன்படுத்துங்கள்", "Track your learning progress": "கற்றல் முன்னேற்றத்தைக் கண்காணியுங்கள்", "Join community classes": "சமூக வகுப்புகளில் இணையுங்கள்",
  "Preview plan only. Checkout is not connected yet, and no payment will be taken.": "இது முன்னோட்டத் திட்டம் மட்டுமே. கட்டணச் சேவை இன்னும் இணைக்கப்படவில்லை; பணம் வசூலிக்கப்படாது.",
  "Practice with purpose": "நோக்கத்துடன் பயிற்சி செய்யுங்கள்", "Choose a training style that matches your energy and go deeper when you are ready.": "உங்கள் உற்சாகத்திற்கேற்ற பயிற்சியைத் தேர்ந்தெடுத்து, தயாரானபோது ஆழமாகக் கற்கவும்.",
  "See your growth clearly": "உங்கள் வளர்ச்சியைத் தெளிவாகப் பாருங்கள்", "Build a richer picture of your habits, strengths, and next steps.": "பழக்கங்கள், பலங்கள் மற்றும் அடுத்த படிகளைத் தெளிவாக அறியுங்கள்.",
  "Keep your momentum": "தொடர்ந்து முன்னேறுங்கள்", "Turn small learning sessions into skills you can use in real life.": "சிறிய கற்றல் அமர்வுகளை நிஜ வாழ்க்கையில் பயன்படும் திறன்களாக மாற்றுங்கள்.",
  "The Free plan is ready to explore.": "இலவசத் திட்டத்தைப் பயன்படுத்தலாம்.", "Premium preview activated on this device. No payment was taken.": "இந்தச் சாதனத்தில் Premium முன்னோட்டம் செயல்படுத்தப்பட்டது. எந்தக் கட்டணமும் வசூலிக்கப்படவில்லை.",
  "Deep Review is included with EduNex Premium.": "ஆழமான மீள்பார்வை EduNex Premium-இல் கிடைக்கும்.", "A brighter way": "புதிய ஒளிமிகு கற்றல்", "learn.": "கற்போம்.", "big things.": "பெரிய இலக்குகள்."
});

Object.assign(tamilTranslations, {
  "Which gas do plants absorb from the air during photosynthesis?": "ஒளிச்சேர்க்கையின்போது தாவரங்கள் காற்றிலிருந்து எந்த வாயுவை உறிஞ்சுகின்றன?",
  "What force pulls objects toward Earth?": "பொருட்களை பூமியை நோக்கி இழுக்கும் விசை எது?",
  "At sea level, pure water boils at approximately what temperature?": "கடல் மட்டத்தில் தூய நீர் தோராயமாக எந்த வெப்பநிலையில் கொதிக்கும்?",
  "What does HTML mainly describe on a web page?": "வலைப்பக்கத்தில் HTML முக்கியமாக எதை விவரிக்கிறது?",
  "Which CSS property changes the color of text?": "எழுத்தின் நிறத்தை மாற்றும் CSS பண்பு எது?",
  "What extra protection does HTTPS provide?": "HTTPS கூடுதலாக என்ன பாதுகாப்பை வழங்குகிறது?",
  "What helps readers notice the most important part of a page first?": "பக்கத்தின் முக்கியப் பகுதியை வாசகர்கள் முதலில் கவனிக்க எது உதவுகிறது?",
  "Where do complementary colors sit on a color wheel?": "நிறச் சக்கரத்தில் நிரப்பு நிறங்கள் எங்கே அமைந்திருக்கும்?",
  "A usable interface should make common tasks feel…": "பயன்படுத்த எளிய இடைமுகம் வழக்கமான பணிகளை எப்படியாக உணரச் செய்ய வேண்டும்?",
  "Oxygen": "ஆக்சிஜன்", "Carbon dioxide": "கார்பன் டைஆக்சைடு", "Nitrogen": "நைட்ரஜன்", "Hydrogen": "ஹைட்ரஜன்",
  "Friction": "உராய்வு", "Magnetism": "காந்த விசை", "Gravity": "ஈர்ப்பு விசை", "Electricity": "மின்சாரம்",
  "Its structure and content": "அதன் அமைப்பும் உள்ளடக்கமும்", "Its internet speed": "அதன் இணைய வேகம்", "Its color palette": "அதன் வண்ணத் தொகுப்பு", "Its database": "அதன் தரவுத்தளம்",
  "font-style": "எழுத்து பாணி", "color": "நிறம்", "background": "பின்னணி", "border": "எல்லை",
  "A larger screen": "பெரிய திரை", "An encrypted connection": "குறியாக்கப்பட்ட இணைப்பு", "Automatic backups": "தானியங்கி காப்புப்பிரதிகள்", "A faster keyboard": "வேகமான விசைப்பலகை",
  "Visual hierarchy": "காட்சி முன்னுரிமை", "More decoration": "மேலும் அலங்காரம்", "Smaller margins": "சிறிய ஓரங்கள்", "Longer paragraphs": "நீண்ட பத்திகள்",
  "Next to each other": "ஒன்றன் அருகில் ஒன்று", "Opposite each other": "ஒன்றுக்கொன்று எதிரில்", "Only in the center": "மையத்தில் மட்டும்", "At random": "சீரற்ற இடங்களில்",
  "Clear and straightforward": "தெளிவாகவும் எளிமையாகவும்", "Hidden and surprising": "மறைக்கப்பட்டும் ஆச்சரியமாகவும்", "Long and repetitive": "நீளமாகவும் மீண்டும் மீண்டும்", "Different on every page": "ஒவ்வொரு பக்கத்திலும் வேறுபட்டதாக",
  "Correct. Plants use carbon dioxide, water, and light to make sugars.": "சரி. தாவரங்கள் கார்பன் டைஆக்சைடு, நீர் மற்றும் ஒளியைப் பயன்படுத்தி சர்க்கரையை உருவாக்குகின்றன.",
  "Exactly. Gravity attracts objects with mass toward one another.": "சரியாகக் கண்டீர்கள். நிறையுள்ள பொருட்களை ஈர்ப்பு விசை ஒன்றையொன்று நோக்கி இழுக்கிறது.",
  "Right. At standard sea-level pressure, water boils at 100°C.": "சரி. கடல் மட்டத்தின் நிலையான அழுத்தத்தில் நீர் 100°C-இல் கொதிக்கிறது.",
  "Correct. HTML gives a page its structure and meaning.": "சரி. HTML பக்கத்திற்கு அமைப்பையும் பொருளையும் வழங்குகிறது.",
  "Yes. The color property sets the foreground text color.": "ஆம். color பண்பு எழுத்தின் முன்புற நிறத்தை அமைக்கிறது.",
  "Exactly. HTTPS encrypts data sent between your browser and a website.": "சரி. உங்கள் உலாவிக்கும் வலைத்தளத்திற்கும் இடையே அனுப்பப்படும் தரவை HTTPS குறியாக்குகிறது.",
  "Correct. Visual hierarchy guides attention through size, contrast, and placement.": "சரி. அளவு, நிற வேறுபாடு மற்றும் அமைப்பின் மூலம் காட்சி முன்னுரிமை கவனத்தை வழிநடத்துகிறது.",
  "That’s right. Complementary colors sit opposite one another on the color wheel.": "சரி. நிறச் சக்கரத்தில் நிரப்பு நிறங்கள் ஒன்றுக்கொன்று எதிரில் அமைந்திருக்கும்.",
  "Exactly. Good usability helps people complete tasks clearly and confidently.": "சரி. நல்ல பயன்பாட்டுத் திறன் பணிகளைத் தெளிவாகவும் நம்பிக்கையுடனும் முடிக்க உதவுகிறது.",
  "Start by undoing addition: 20 − 5 = 15. Then divide each side by 3, so x = 5. Substitute 5 back into the original equation to check: 3(5) + 5 = 20.": "முதலில் கூட்டலை நீக்குங்கள்: 20 − 5 = 15. பிறகு இரு பக்கங்களையும் 3-ஆல் வகுத்தால் x = 5. சரிபார்க்க 5-ஐ அசல் சமன்பாட்டில் இடுங்கள்: 3(5) + 5 = 20.",
  "Use the distributive property: multiply 2 by a and then by 4. That gives 2a + 8. A quick check with a = 1 gives 10 for both expressions.": "பங்கீட்டு விதியைப் பயன்படுத்துங்கள்: 2-ஐ a-ஆலும் 4-ஆலும் பெருக்கினால் 2a + 8 கிடைக்கும். a = 1 எனச் சரிபார்த்தால் இரு கோவைகளிலும் 10 கிடைக்கும்.",
  "Exponents are evaluated before multiplication. First calculate 4² = 16, then multiply by 2 to get 32.": "பெருக்குவதற்கு முன் அடுக்கைக் கணக்கிட வேண்டும். முதலில் 4² = 16; பிறகு 2-ஆல் பெருக்கினால் 32 கிடைக்கும்.",
  "During photosynthesis, plants take in carbon dioxide through tiny leaf openings and use light energy to turn it and water into sugars. Oxygen is released as a by-product.": "ஒளிச்சேர்க்கையின்போது இலைத் துளைகள் வழியாக கார்பன் டைஆக்சைடைப் பெற்று, ஒளி ஆற்றலைப் பயன்படுத்தி நீருடன் சேர்த்து சர்க்கரையாக்குகின்றன. ஆக்சிஜன் துணைப் பொருளாக வெளியேறுகிறது.",
  "Gravity is the attraction between objects with mass. Earth’s large mass creates the pull we feel as weight and keeps the Moon in orbit.": "நிறையுள்ள பொருட்களுக்கு இடையிலான ஈர்ப்பே ஈர்ப்பு விசை. பூமியின் பெரிய நிறை நம்மை ஈர்த்து, சந்திரனை அதன் சுற்றுப்பாதையில் வைத்திருக்கிறது.",
  "Boiling happens when a liquid’s vapor pressure matches the surrounding pressure. At standard sea-level pressure, pure water reaches this point at 100°C.": "ஒரு திரவத்தின் ஆவியழுத்தம் சுற்றியுள்ள அழுத்தத்துடன் சமமாகும்போது அது கொதிக்கிறது. கடல் மட்டத்தின் நிலையான அழுத்தத்தில் தூய நீர் 100°C-இல் கொதிக்கும்.",
  "HTML uses elements such as headings, paragraphs, and navigation to describe the meaning and structure of a page. CSS controls appearance, while JavaScript adds behavior.": "தலைப்புகள், பத்திகள், வழிசெலுத்தல் போன்ற கூறுகள் மூலம் பக்கத்தின் பொருளையும் அமைப்பையும் HTML விவரிக்கிறது. CSS தோற்றத்தையும் JavaScript செயல்பாடுகளையும் கட்டுப்படுத்துகின்றன.",
  "In CSS, color controls the foreground color of text. The background-color property controls the surface behind it.": "CSS-இல் color எழுத்தின் முன்புற நிறத்தைக் கட்டுப்படுத்துகிறது. background-color அதன் பின்னணிப் பரப்பின் நிறத்தைக் கட்டுப்படுத்துகிறது.",
  "HTTPS uses TLS to encrypt traffic and verify the website’s identity, helping protect information as it travels across a network.": "வலைப்பரிமாற்றத்தை குறியாக்கவும் தளத்தின் அடையாளத்தைச் சரிபார்க்கவும் HTTPS, TLS-ஐப் பயன்படுத்துகிறது. இதனால் வலையமைப்பில் செல்லும் தகவல்கள் பாதுகாக்கப்படுகின்றன.",
  "Visual hierarchy uses differences in size, weight, contrast, and position to show what matters first, second, and next.": "அளவு, எழுத்தின் தடிமன், நிற வேறுபாடு மற்றும் இடம் ஆகியவற்றின் வேறுபாடுகள் மூலம் எது முதலில் முக்கியம் என்பதை காட்சி முன்னுரிமை காட்டுகிறது.",
  "Opposite colors create strong contrast when placed together. Use that contrast thoughtfully so the interface stays comfortable to read.": "எதிரெதிர் நிறங்கள் ஒன்றாக இருக்கும்போது தெளிவான வேறுபாட்டை உருவாக்கும். படிக்க வசதியாக அந்த வேறுபாட்டை கவனமாகப் பயன்படுத்துங்கள்.",
  "Usability is about how effectively and comfortably people can reach their goals. Clear labels, predictable patterns, and useful feedback all help.": "பயனர்கள் தங்கள் இலக்கை எவ்வளவு எளிதாகவும் வசதியாகவும் அடைகிறார்கள் என்பதே பயன்பாட்டுத் திறன். தெளிவான பெயர்கள், பழக்கமான அமைப்புகள், பயனுள்ள கருத்துகள் உதவுகின்றன."
});

Object.assign(tamilTranslations, {
  "EduNex Premium": "EduNex பிரீமியம்", "Make your next leap": "உங்கள் அடுத்த முன்னேற்றம்", "Explore EduNex Premium": "EduNex பிரீமியத்தைப் பாருங்கள்",
  "YOUR NEXT CHAPTER": "உங்கள் அடுத்த பயணம்", "LEARN · PRACTICE · GROW": "கற்க · பயிற்சி · வளர", "Training lab": "பயிற்சிக் கூடம்",
  "Adaptive practice": "தகவமைவு பயிற்சி", "Personalized practice": "தனிப்பயன் பயிற்சி", "Premium features": "பிரீமியம் அம்சங்கள்",
  "Select a subject": "ஒரு பாடத்தைத் தேர்ந்தெடு", "Two minutes": "இரண்டு நிமிடங்கள்", "Start Premium preview": "பிரீமியம் முன்னோட்டத்தைத் தொடங்கு",
  "Clear and useful feedback": "தெளிவான பயனுள்ள கருத்துகள்", "Practice mode": "பயிற்சி முறை", "SESSION COMPLETE": "அமர்வு முடிந்தது",
  "A brighter way": "ஒளிமிகு கற்றல் வழி", "to": "", "big things.": "பெரிய இலக்குகள்.", "Make room for your": "உங்கள்",
  "Course image": "பாடநெறிப் படம்", "Start learning": "கற்கத் தொடங்கு", "Continue learning": "கற்றலைத் தொடரு",
  "Billing period": "கட்டணக் காலம்", "Choose a training mode": "பயிற்சி முறையைத் தேர்ந்தெடு", "Training mode": "பயிற்சி முறை",
  "MOST POPULAR": "மிகவும் பிரபலம்", "YOUR PERSONAL TRAINING LAB": "உங்களுக்கான பயிற்சிக் கூடம்", "Save 30%": "30% சேமிப்பு",
  "PLUS": "பிளஸ்", "UNLOCKED": "திறக்கப்பட்டது", "QUESTION": "கேள்வி", "Questions": "கேள்விகள்", "PRACTICE COMPLETE": "பயிற்சி முடிந்தது",
  "Foundation": "அடிப்படை", "Core": "இடைநிலை", "Challenge": "சவால்", "Level": "நிலை",
  "Free preview is active. No payment was taken.": "இலவச முன்னோட்டம் செயல்பாட்டில் உள்ளது. எந்தக் கட்டணமும் வசூலிக்கப்படவில்லை.",
  "The Free plan is ready to explore.": "இலவசத் திட்டத்தைப் பயன்படுத்தலாம்.", "Premium membership preview activated. No payment was taken.": "பிரீமியம் உறுப்பினர் முன்னோட்டம் செயல்படுத்தப்பட்டது. எந்தக் கட்டணமும் வசூலிக்கப்படவில்லை."
});

const tamilPhraseEntries = Object.entries(tamilTranslations)
  .filter(([source]) => source.length >= 4 && /[A-Za-z]/.test(source))
  .sort((left, right) => right[0].length - left[0].length);
const tamilPhrasePatterns = tamilPhraseEntries.map(([source, target]) => ({
  expression: new RegExp(`(^|[^A-Za-z])(${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?=$|[^A-Za-z])`, "gi"),
  target
}));

const storedProfile = readProfile();
let profile = storedProfile || null;
let activeWorkspace = readWorkspace();
let activeTheme = readTheme();
let activeFontSize = readFontSize();
let strongTextContrast = readTextContrast();
let activeLanguage = readLanguage();
let premiumPreviewActive = readPremiumStatus();
let billingPeriod = readBillingPeriod();
let trainingMode = "adaptive";
let trainingTopic = "Mathematics";
let sessionQuestions = [];
let trainingTimerSeconds = 120;
let trainingTimerInterval = null;
let isAuthenticated = false;
let authMode = "signin";
let activeView = "overview";
let activeFilter = "All";
let activeAssignmentFilter = "All";
let activeAnalyticsRange = "week";
let quizState = { questionIndex: 0, selected: null, score: 0, complete: false };
let toastTimer;
let accountMode = "create";
let openCourseIndex = null;
let openAssignmentIndex = null;
let focusMinutes = 25;
let focusRemaining = focusMinutes * 60;
let focusInterval = null;
let completedFocusSessions = storedFocusSessions();

restoreCustomCourses();
restoreCourseProgress();
restoreAssignments();

function readProfile() {
  try {
    const saved = localStorage.getItem("edunex.profile");
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

function restoreCourseProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("edunex.courseProgress") || "{}");
    courseCatalog.forEach((course) => {
      const entry = saved[course.title];
      if (!entry || typeof entry !== "object") return;
      const progress = Number(entry.progress);
      if (Number.isFinite(progress) && progress >= 0 && progress <= 100) {
        course.progress = progress;
        course.enrolled = Boolean(entry.enrolled);
      }
    });
  } catch (error) {
    // Keep the sample course progress when browser storage is unavailable.
  }
}

function persistCourseProgress() {
  try {
    const saved = {};
    courseCatalog.forEach((course) => {
      saved[course.title] = { progress: course.progress, enrolled: course.enrolled };
    });
    localStorage.setItem("edunex.courseProgress", JSON.stringify(saved));
  } catch (error) {
    showToast("Progress is updated for this visit, but browser storage is unavailable.");
  }
}

function restoreAssignments() {
  try {
    const saved = JSON.parse(localStorage.getItem("edunex.assignments") || "{}");
    assignments.forEach((assignment) => {
      const entry = saved[assignment.title];
      if (!entry || typeof entry !== "object") return;
      if (["To do", "Submitted", "Graded"].includes(entry.status)) assignment.status = entry.status;
      if (typeof entry.response === "string") assignment.response = entry.response;
      if (Number.isFinite(Number(entry.score))) assignment.score = Number(entry.score);
      if (typeof entry.feedback === "string") assignment.feedback = entry.feedback;
    });
  } catch (error) {
    // Sample assignment data remains available if browser storage is disabled.
  }
}

function persistAssignments() {
  try {
    const saved = {};
    assignments.forEach((assignment) => {
      saved[assignment.title] = {
        status: assignment.status,
        response: assignment.response,
        score: assignment.score,
        feedback: assignment.feedback
      };
    });
    localStorage.setItem("edunex.assignments", JSON.stringify(saved));
  } catch (error) {
    showToast("Your submission is saved for this visit, but browser storage is unavailable.");
  }
}

function saveProfile(nextProfile) {
  profile = nextProfile;
  try {
    localStorage.setItem("edunex.profile", JSON.stringify(nextProfile));
  } catch (error) {
    showToast("Your profile is active for this visit, but browser storage is unavailable.");
  }
  renderProfile();
}

function initialsFrom(value) {
  const parts = String(value || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GL";
  return parts.slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function restoreCustomCourses() {
  try {
    const saved = JSON.parse(localStorage.getItem("edunex.customCourses") || "[]");
    if (!Array.isArray(saved)) return;
    saved.forEach((entry) => {
      if (!entry || typeof entry.title !== "string" || typeof entry.description !== "string") return;
      if (courseCatalog.some((course) => course.title.toLowerCase() === entry.title.toLowerCase())) return;
      const category = ["Technology", "Design", "Business", "Personal growth", "Science", "Mathematics", "Communication"].includes(entry.category)
        ? entry.category
        : "Personal growth";
      const artByCategory = { Technology: "tech", Design: "design", Business: "business", "Personal growth": "wellbeing", Science: "science", Mathematics: "math", Communication: "writing" };
      const markByCategory = { Technology: "⌘", Design: "✧", Business: "↗", "Personal growth": "◌", Science: "☼", Mathematics: "∑", Communication: "◉" };
      courseCatalog.push({
        title: entry.title.slice(0, 70),
        category,
        level: "Beginner",
        duration: "3 hours",
        lessons: 5,
        progress: 0,
        enrolled: false,
        description: entry.description.slice(0, 220),
        art: artByCategory[category],
        mark: markByCategory[category],
        studentCount: 0,
        classProgress: 0,
        isCustom: true
      });
    });
  } catch (error) {
    // Leave the built-in catalog available if saved preview data is invalid.
  }
}

function persistCustomCourses() {
  try {
    const custom = courseCatalog.filter((course) => course.isCustom).map((course) => ({
      title: course.title,
      category: course.category,
      description: course.description
    }));
    localStorage.setItem("edunex.customCourses", JSON.stringify(custom));
  } catch (error) {
    showToast("The course was added for this visit, but browser storage is unavailable.");
  }
}

function applyTheme(theme, persist = true) {
  const themes = ["forest", "lavender", "night"];
  activeTheme = themes.includes(theme) ? theme : "forest";
  document.documentElement.dataset.theme = activeTheme;
  const selector = document.querySelector("#auth-theme-select");
  if (selector) selector.value = activeTheme;
  const cycleButton = document.querySelector("#theme-cycle");
  if (cycleButton) {
    const labels = { forest: "Forest theme", lavender: "Lavender theme", night: "Midnight theme" };
    cycleButton.title = labels[activeTheme];
    cycleButton.setAttribute("aria-label", "Current theme: " + labels[activeTheme] + ". Change theme.");
  }
  if (persist) {
    try {
      localStorage.setItem("edunex.theme", activeTheme);
    } catch (error) {
      // Theme remains active for this page if storage is unavailable.
    }
  }
}

function applyReadingPreferences(persist = true) {
  document.documentElement.dataset.fontSize = activeFontSize;
  document.documentElement.dataset.textContrast = strongTextContrast ? "strong" : "normal";
  document.querySelectorAll("[data-font-size-choice]").forEach((button) => {
    const selected = button.dataset.fontSizeChoice === activeFontSize;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("is-selected", selected);
  });
  document.querySelectorAll("[data-contrast-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(strongTextContrast));
    button.classList.toggle("is-enabled", strongTextContrast);
    const state = button.querySelector(".contrast-state");
    if (state) state.textContent = strongTextContrast ? "On" : "Off";
  });
  if (persist) {
    try {
      localStorage.setItem("edunex.fontSize", activeFontSize);
      localStorage.setItem("edunex.textContrast", strongTextContrast ? "strong" : "normal");
    } catch (error) {
      // Reading preferences remain active until the page is closed.
    }
  }
}

function closeReadingMenus() {
  document.querySelectorAll("[data-reading-menu]").forEach((menu) => {
    menu.hidden = true;
    const toggle = menu.parentElement.querySelector("[data-reading-toggle]");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  });
}

const translatedTextNodes = new WeakMap();
const translatedAttributes = new WeakMap();

function translateValue(value) {
  if (activeLanguage !== "ta") return value;
  const trimmed = value.trim();
  if (Object.prototype.hasOwnProperty.call(tamilTranslations, trimmed)) return preserveWhitespace(value, tamilTranslations[trimmed]);
  let match = trimmed.match(/^(\d+)\s+courses?$/i);
  if (match) return preserveWhitespace(value, Number(match[1]) === 1 ? `${match[1]} பாடநெறி` : `${match[1]} பாடநெறிகள்`);
  match = trimmed.match(/^(\d+)\s+lessons?$/i);
  if (match) return preserveWhitespace(value, `${match[1]} பாடங்கள்`);
  match = trimmed.match(/^(\d+)\s+min(?:utes?)?$/i);
  if (match) return preserveWhitespace(value, `${match[1]} நிமிடங்கள்`);
  match = trimmed.match(/^(\d+)%\s+complete$/i);
  if (match) return preserveWhitespace(value, `${match[1]}% முடிந்தது`);
  match = trimmed.match(/^Lesson\s+(\d+)\s+of\s+(\d+)$/i);
  if (match) return preserveWhitespace(value, `பாடம் ${match[1]} / ${match[2]}`);
  match = trimmed.match(/^(.+?)\s*[·-]\s*QUESTION\s+(\d+)\s+OF\s+(\d+)$/i);
  if (match) {
    const translatedSubject = Object.entries(tamilTranslations).find(([source]) => source.toLowerCase() === match[1].toLowerCase());
    return preserveWhitespace(value, `${translatedSubject ? translatedSubject[1] : match[1]} · கேள்வி ${match[2]} / ${match[3]}`);
  }
  match = trimmed.match(/^(\d+)\s+of\s+(\d+)\s+lessons?\s+completed$/i);
  if (match) return preserveWhitespace(value, `${match[1]} / ${match[2]} பாடங்கள் முடிந்தன`);
  match = trimmed.match(/^(\d+)\s+learners?$/i);
  if (match) return preserveWhitespace(value, `${match[1]} கற்பவர்கள்`);
  match = trimmed.match(/^(\d+)\s+pts?$/i);
  if (match) return preserveWhitespace(value, `${match[1]} மதிப்பெண்கள்`);
  match = trimmed.match(/^(\d+)\s+of\s+(\d+)\s+days?\s+active$/i);
  if (match) return preserveWhitespace(value, `${match[2]} நாட்களில் ${match[1]} நாட்கள் செயல்பாடு`);
  match = trimmed.match(/^(\d+)\s+earned$/i);
  if (match) return preserveWhitespace(value, `${match[1]} பெற்றது`);
  match = trimmed.match(/^(\d+)\s+complete$/i);
  if (match) return preserveWhitespace(value, `${match[1]} முடிந்தது`);
  match = trimmed.match(/^(\d+)\s+of\s+(\d+)\s+answers?\s+correct$/i);
  if (match) return preserveWhitespace(value, `${match[1]} / ${match[2]} பதில்கள் சரி`);
  match = trimmed.match(/^Due today\s*[·-]?\s*(.*)$/i);
  if (match) return preserveWhitespace(value, `இன்று சமர்ப்பிக்கவும் ${match[1]}`.trim());
  match = trimmed.match(/^Due tomorrow\s*[·-]?\s*(.*)$/i);
  if (match) return preserveWhitespace(value, `நாளை சமர்ப்பிக்கவும் ${match[1]}`.trim());
  match = trimmed.match(/^Past due$/i);
  if (match) return preserveWhitespace(value, "காலக்கெடு கடந்தது");
  match = trimmed.match(/^Reviewed$/i);
  if (match) return preserveWhitespace(value, "மதிப்பாய்வு செய்யப்பட்டது");
  if (trimmed.startsWith("Current theme: ")) {
    const themeName = trimmed.slice("Current theme: ".length).replace(/\. Change theme\.?$/, "");
    return preserveWhitespace(value, `தற்போதைய தோற்றம்: ${translateValue(themeName)}. தோற்றத்தை மாற்று.`);
  }
  let translated = trimmed;
  tamilPhrasePatterns.forEach(({ expression, target }) => {
      expression.lastIndex = 0;
      translated = translated.replace(expression, (_match, before) => before + target);
  });
  return translated === trimmed ? value : preserveWhitespace(value, translated);
}

function preserveWhitespace(original, translated) {
  const leading = (original.match(/^\s*/) || [""])[0];
  const trailing = (original.match(/\s*$/) || [""])[0];
  return leading + translated + trailing;
}

function translateTextNode(node) {
  if (!translatedTextNodes.has(node)) translatedTextNodes.set(node, { source: node.nodeValue, translated: node.nodeValue });
  const state = translatedTextNodes.get(node);
  if (node.nodeValue !== state.translated) state.source = node.nodeValue;
  const output = translateValue(state.source);
  state.translated = output;
  if (node.nodeValue !== output) node.nodeValue = output;
}

function translateElementAttributes(element) {
  const attributes = ["placeholder", "title", "aria-label", "alt"];
  let state = translatedAttributes.get(element);
  if (!state) {
    state = new Map();
    translatedAttributes.set(element, state);
  }
  attributes.forEach((name) => {
    if (!element.hasAttribute(name)) return;
    const current = element.getAttribute(name);
    if (!state.has(name)) state.set(name, { source: current, translated: current });
    const entry = state.get(name);
    if (current !== entry.translated) entry.source = current;
    const output = translateValue(entry.source);
    entry.translated = output;
    if (current !== output) element.setAttribute(name, output);
  });
}

function translateSubtree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
  if (root.nodeType === Node.ELEMENT_NODE) translateElementAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node);
  if (root.querySelectorAll) root.querySelectorAll("*").forEach(translateElementAttributes);
}

function applyLanguage(persist = true) {
  document.documentElement.lang = activeLanguage === "ta" ? "ta" : "en";
  document.title = activeLanguage === "ta" ? "EduNex | உங்கள் கற்றல் இடம்" : "EduNex | Your learning workspace";
  if (document.querySelector("#today-label")) renderDate();
  document.querySelectorAll("[data-language-select]").forEach((select) => {
    select.value = activeLanguage;
  });
  translateSubtree(document.body);
  if (persist) {
    try {
      localStorage.setItem("edunex.language", activeLanguage);
    } catch (error) {
      // The selected language remains active until the page is closed.
    }
  }
}

function activeLocale() {
  return activeLanguage === "ta" ? "ta-IN" : "en-US";
}

function installLanguageControls() {
  document.querySelectorAll("[data-reading-menu]").forEach((menu) => {
    if (menu.querySelector("[data-language-select]")) return;
    const label = document.createElement("label");
    label.className = "language-choice";
    label.setAttribute("aria-label", "Language");
    const caption = document.createElement("span");
    caption.textContent = "Language";
    const select = document.createElement("select");
    select.dataset.languageSelect = "";
    select.setAttribute("aria-label", "Choose language");
    select.innerHTML = '<option value="en">English</option><option value="ta">தமிழ்</option>';
    label.append(caption, select);
    const contrastToggle = menu.querySelector("[data-contrast-toggle]");
    menu.insertBefore(label, contrastToggle);
  });
}

function setAuthMode(mode) {
  authMode = mode === "create" ? "create" : "signin";
  const isCreating = authMode === "create";
  document.querySelector("#auth-name-field").hidden = !isCreating;
  document.querySelector("#auth-username-field").hidden = !isCreating;
  const identifier = document.querySelector("#auth-identifier");
  identifier.type = isCreating ? "email" : "text";
  identifier.autocomplete = isCreating ? "email" : "username";
  identifier.placeholder = isCreating ? "you@example.com" : "you@example.com or username";
  document.querySelector("#auth-identifier-label").textContent = isCreating ? "Email" : "Email or username";
  document.querySelector("#auth-kicker").textContent = isCreating ? "MAKE THIS SPACE YOURS" : "WELCOME BACK";
  document.querySelector("#auth-title").textContent = isCreating ? "Create your account." : "Good to see you.";
  document.querySelector("#auth-subtitle").textContent = isCreating
    ? "Start a learning space that feels like yours."
    : "Sign in and pick up right where your curiosity left off.";
  const password = document.querySelector("#auth-password");
  password.autocomplete = isCreating ? "new-password" : "current-password";
  password.type = "password";
  document.querySelector("#auth-password-toggle").textContent = "Show";
  document.querySelector("#auth-password-toggle").setAttribute("aria-label", "Show password");
  document.querySelector("#auth-submit").innerHTML = isCreating
    ? 'Create account <span aria-hidden="true">→</span>'
    : 'Sign in <span aria-hidden="true">→</span>';
  document.querySelector("#auth-switch-copy").textContent = isCreating ? "Already have an account?" : "New to EduNex?";
  document.querySelector("#auth-mode-switch").textContent = isCreating ? "Sign in" : "Create an account";
  document.querySelector("#auth-error").hidden = true;
}

function showAuthScreen() {
  document.querySelector("#app-shell").hidden = true;
  document.querySelector("#auth-screen").hidden = false;
  document.querySelector("#auth-identifier").value = profile && profile.email ? profile.email : "";
  document.querySelector("#auth-password").value = "";
  document.querySelector("#auth-name").value = profile && profile.displayName ? profile.displayName : "";
  document.querySelector("#auth-username").value = profile && profile.username ? profile.username : "";
  setAuthMode("signin");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showAppScreen(preview = false) {
  document.querySelector("#auth-screen").hidden = true;
  document.querySelector("#app-shell").hidden = false;
  document.querySelector("#sign-out").hidden = !isAuthenticated;
  if (preview) {
    try {
      sessionStorage.setItem("edunex.preview", "1");
    } catch (error) {
      // Demo access remains available for this visit.
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function submitAuthForm() {
  const error = document.querySelector("#auth-error");
  const submit = document.querySelector("#auth-submit");
  const password = document.querySelector("#auth-password").value;
  const identifier = document.querySelector("#auth-identifier").value.trim();
  error.hidden = true;
  if (password.length < 8) {
    error.textContent = "Use a password with at least 8 characters.";
    error.hidden = false;
    return;
  }

  const creating = authMode === "create";
  const displayName = document.querySelector("#auth-name").value.trim();
  const username = document.querySelector("#auth-username").value.trim().replace(/^@/, "");
  if (creating && displayName.length < 2) {
    error.textContent = "Enter your full name to create your learning profile.";
    error.hidden = false;
    return;
  }
  if (creating && !/^[A-Za-z0-9._-]{3,20}$/.test(username)) {
    error.textContent = "Username must be 3–20 letters, numbers, dots, underscores, or hyphens.";
    error.hidden = false;
    return;
  }

  submit.disabled = true;
  submit.textContent = creating ? "Creating account…" : "Signing in…";
  try {
    const response = await fetch(creating ? "/api/auth/register" : "/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(creating
        ? { displayName, username, email: identifier, password }
        : { identifier, password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "EduNex could not complete your sign-in.");
    try {
      sessionStorage.setItem("edunex.token", result.token);
      sessionStorage.removeItem("edunex.preview");
    } catch (storageError) {
      showToast("Signed in for this visit; browser session storage is unavailable.");
    }
    saveProfile(result.user);
    isAuthenticated = true;
    showAppScreen(false);
    setWorkspace(activeWorkspace, false);
    showToast(creating ? "Welcome to EduNex, @" + result.user.username + "." : "Welcome back, " + result.user.displayName.split(/\s+/)[0] + ".");
  } catch (requestError) {
    error.textContent = requestError.message || "Could not connect to the EduNex account service.";
    error.hidden = false;
  } finally {
    submit.disabled = false;
    setAuthMode(authMode);
  }
}

function renderProfile() {
  const displayName = profile && profile.displayName ? profile.displayName : "Guest learner";
  const username = profile && profile.username ? profile.username : "set-username";
  document.querySelectorAll("[data-display-name]").forEach((node) => {
    node.textContent = displayName;
  });
  document.querySelectorAll("[data-handle]").forEach((node) => {
    node.textContent = "@" + username;
  });
  document.querySelectorAll("[data-avatar]").forEach((node) => {
    node.textContent = initialsFrom(displayName);
  });
  document.querySelector("#welcome-name").textContent = displayName.split(/\s+/)[0];
  const profileButton = document.querySelector(".welcome-row .button-outline");
  if (profileButton) profileButton.innerHTML = profile ? "Sign in to your profile" : "<span aria-hidden=\"true\">＋</span> Set your username";
}

function renderDate() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning, " : hour < 18 ? "Good afternoon, " : "Good evening, ";
  const welcome = document.querySelector("#welcome-title");
  const name = document.querySelector("#welcome-name");
  welcome.firstChild.textContent = greeting;
  name.textContent = profile && profile.displayName ? profile.displayName.split(/\s+/)[0] : "Learner";
  document.querySelector("#today-label").textContent = now.toLocaleDateString(activeLocale(), {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
  document.querySelector("#schedule-date").textContent = now.toLocaleDateString(activeLocale(), {
    month: "long",
    year: "numeric"
  });
}

function setView(viewName) {
  if (!pageTitles[viewName]) return;
  activeView = viewName;
  document.querySelectorAll(".app-view").forEach((view) => {
    const selected = view.id === "view-" + viewName;
    view.hidden = !selected;
    view.classList.toggle("is-visible", selected);
  });
  document.querySelector("#page-title").textContent = pageTitles[viewName];
  document.querySelectorAll(".nav-item").forEach((button) => {
    const selected = button.dataset.view === viewName;
    button.classList.toggle("is-active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (viewName === "assignments") renderAssignments();
  if (viewName === "quiz") renderQuiz();
  if (viewName === "analytics") renderAnalytics(activeAnalyticsRange);
  if (viewName === "instructor") renderInstructorDashboard();
  if (viewName === "admin") renderAdminDashboard();
  if (viewName === "premium") renderPremiumPage();
  closeMobileNav();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setWorkspace(workspace, persist = true) {
  if (!["student", "instructor", "admin"].includes(workspace)) return;
  activeWorkspace = workspace;
  const config = {
    student: { name: "Learning space", label: "Student workspace", nav: "LEARN", view: "overview" },
    instructor: { name: "Teaching space", label: "Instructor preview", nav: "TEACH", view: "instructor" },
    admin: { name: "Platform space", label: "Admin preview", nav: "ADMIN", view: "admin" }
  }[workspace];
  document.querySelector("#workspace-name").textContent = config.name;
  document.querySelector("#workspace-role").textContent = config.label;
  document.querySelector("#nav-category").textContent = config.nav;
  document.querySelector(".sidebar-course").hidden = workspace !== "student";
  const premiumPrompt = document.querySelector(".sidebar-premium-cta");
  if (premiumPrompt) premiumPrompt.hidden = workspace !== "student";
  document.querySelector("#connection-label").textContent = workspace === "student" ? "Checking database…" : "Preview role only";
  document.querySelectorAll("[data-workspace-nav]").forEach((item) => {
    item.hidden = item.dataset.workspaceNav !== workspace;
  });
  document.querySelectorAll("[data-workspace]").forEach((button) => {
    const selected = button.dataset.workspace === workspace;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#workspace-menu").hidden = true;
  document.querySelector("#workspace-switcher").setAttribute("aria-expanded", "false");
  if (persist) {
    try {
      localStorage.setItem("edunex.workspace", workspace);
    } catch (error) {
      // The selected workspace remains active until this page is closed.
    }
  }
  setView(config.view);
  refreshDatabaseStatus();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2700);
}

async function refreshDatabaseStatus() {
  const label = document.querySelector("#connection-label");
  try {
    const response = await fetch("/api/health");
    const result = await response.json();
    label.textContent = activeWorkspace === "student"
      ? result.database === "connected" ? "MongoDB connected" : "Waiting for MongoDB"
      : "Preview role only";
    const accountStatus = document.querySelector("#admin-account-status");
    const databaseStatus = document.querySelector("#admin-database-status");
    const checked = document.querySelector("#admin-last-checked");
    const systemSummary = document.querySelector("#admin-live-status");
    const systemLabel = document.querySelector("#admin-live-label");
    if (accountStatus) accountStatus.textContent = result.server === "connected" ? "Operational" : "Unavailable";
    if (databaseStatus) databaseStatus.textContent = result.database === "connected" ? "Connected" : "Not connected";
    if (checked) checked.textContent = new Date().toLocaleTimeString(activeLocale(), { hour: "numeric", minute: "2-digit" });
    if (systemSummary) systemSummary.classList.toggle("is-degraded", result.database !== "connected");
    if (systemLabel) systemLabel.textContent = result.database === "connected" ? "All systems operational" : "Database not connected";
  } catch (error) {
    label.textContent = activeWorkspace === "student" ? "Backend offline" : "Preview role only";
    const accountStatus = document.querySelector("#admin-account-status");
    const databaseStatus = document.querySelector("#admin-database-status");
    const systemSummary = document.querySelector("#admin-live-status");
    const systemLabel = document.querySelector("#admin-live-label");
    if (accountStatus) accountStatus.textContent = "Unavailable";
    if (databaseStatus) databaseStatus.textContent = "Unavailable";
    if (systemSummary) systemSummary.classList.add("is-degraded");
    if (systemLabel) systemLabel.textContent = "Backend unavailable";
  }
}

async function restoreSession() {
  let token = "";
  try {
    token = sessionStorage.getItem("edunex.token") || "";
  } catch (error) {
    showAuthScreen();
    return;
  }
  if (token) {
    try {
      const response = await fetch("/api/auth/me", {
        headers: { Authorization: "Bearer " + token }
      });
      const result = await response.json();
      if (!response.ok) throw new Error("Session expired");
      saveProfile(result.user);
      isAuthenticated = true;
      showAppScreen(false);
      setWorkspace(activeWorkspace, false);
      return;
    } catch (error) {
      isAuthenticated = false;
      try {
        sessionStorage.removeItem("edunex.token");
      } catch (storageError) {
        // Nothing else is needed when session storage is disabled.
      }
    }
  }
  let preview = false;
  try {
    preview = sessionStorage.getItem("edunex.preview") === "1";
  } catch (error) {
    preview = false;
  }
  if (preview) showAppScreen(true);
  else showAuthScreen();
}

function renderLearningList() {
  const list = document.querySelector("#learning-list");
  const active = courseCatalog.filter((course) => course.enrolled).slice(0, 3);
  list.innerHTML = active.map((course) => {
    const lesson = Math.max(1, Math.ceil(course.progress / 100 * course.lessons));
    return '<article class="learning-row">' +
      '<span class="course-icon ' + course.art + '" aria-hidden="true">' + course.mark + '</span>' +
      '<span class="learning-info"><strong>' + escapeHTML(course.title) + '</strong><small>' + escapeHTML(course.category) + ' · Lesson ' + lesson + ' of ' + course.lessons + '</small></span>' +
      '<span class="learning-progress"><span>' + course.progress + '% complete</span><span class="mini-track"><i style="width:' + course.progress + '%"></i></span></span>' +
      '<button class="round-arrow" type="button" data-start-course="' + courseCatalog.indexOf(course) + '" aria-label="Continue ' + escapeHTML(course.title) + '">→</button>' +
      '</article>';
  }).join("");
}

function renderRecommendations() {
  const recommendations = courseCatalog.filter((course) => !course.enrolled).slice(0, 3);
  document.querySelector("#recommendation-grid").innerHTML = recommendations.map((course) => {
    const index = courseCatalog.indexOf(course);
    return '<article class="recommendation-card ' + escapeHTML(course.art) + '">' +
      '<span class="course-icon ' + course.art + '" aria-hidden="true">' + course.mark + '</span>' +
      '<span>' + escapeHTML(course.category) + ' · ' + escapeHTML(course.duration) + '</span>' +
      '<strong>' + escapeHTML(course.title) + '</strong>' +
      '<small>' + escapeHTML(course.level) + ' · A good next step</small>' +
      '<button class="recommendation-action" type="button" data-start-course="' + index + '">Take a look <span aria-hidden="true">↗</span></button>' +
    '</article>';
  }).join("");
}

function renderCourseCategories() {
  const select = document.querySelector("#course-category-filter");
  const selected = select.value;
  const categories = [...new Set(courseCatalog.map((course) => course.category))].sort((left, right) => left.localeCompare(right));
  select.innerHTML = '<option value="">All subjects</option>' + categories.map((category) =>
    '<option value="' + escapeHTML(category) + '">' + escapeHTML(category) + '</option>'
  ).join("");
  if (categories.includes(selected)) select.value = selected;
}

function renderCourseCards() {
  renderCourseCategories();
  const query = document.querySelector("#course-search").value.trim().toLowerCase();
  const selectedCategory = document.querySelector("#course-category-filter").value;
  const visibleCourses = courseCatalog.filter((course) => {
    const matchesFilter = activeFilter === "All" ||
      (activeFilter === "In progress" && course.progress > 0) ||
      (activeFilter === "Not started" && course.progress === 0);
    const matchesCategory = !selectedCategory || course.category === selectedCategory;
    const searchable = [course.title, course.category, course.description, course.level].join(" ").toLowerCase();
    return matchesFilter && matchesCategory && searchable.includes(query);
  });
  const grid = document.querySelector("#full-course-grid");
  grid.innerHTML = visibleCourses.map((course) => {
    const index = courseCatalog.indexOf(course);
    const status = course.progress > 0 ? course.progress + "% complete" : "New course";
    const buttonText = course.progress > 0 ? "Resume" : "Start course";
    const progress = course.progress > 0 ? '<div class="course-progress-track"><i style="width:' + course.progress + '%"></i></div>' : "";
    return '<article class="full-course-card">' +
      '<div class="course-art ' + course.art + '"><span>' + escapeHTML(course.category.toUpperCase()) + '</span><small>' + escapeHTML(course.level) + '</small></div>' +
      '<div class="full-course-body"><div class="course-card-meta"><span>' + escapeHTML(course.category) + '</span><span>' + escapeHTML(course.duration) + '</span></div>' +
      '<h3>' + escapeHTML(course.title) + '</h3><p>' + escapeHTML(course.description) + '</p>' +
      '<div class="course-card-footer"><span>' + status + '</span><button class="button" type="button" data-start-course="' + index + '">' + buttonText + ' <span aria-hidden="true">→</span></button></div>' +
      progress + '</div></article>';
  }).join("");
  document.querySelector("#course-empty").hidden = visibleCourses.length !== 0;
  document.querySelector("#course-count").textContent = visibleCourses.length + (visibleCourses.length === 1 ? " course" : " courses");
  document.querySelector('.nav-item[data-view="courses"] .nav-count').textContent = String(courseCatalog.filter((course) => course.enrolled).length);
}

function beginCourse(index) {
  const course = courseCatalog[index];
  if (!course) return;
  if (!course.enrolled) {
    course.enrolled = true;
    renderLearningList();
    renderRecommendations();
    renderCourseCards();
    persistCourseProgress();
    showToast("Added " + course.title + " to your learning plan.");
  }
  openCourse(index);
}

function lessonNamesFor(course) {
  const lessonSets = {
    Design: ["Color, shape & space", "Build a visual hierarchy", "Choose a thoughtful palette", "Practice with a layout", "Design for real people", "Refine your first draft", "Share and get feedback", "Your design toolkit"],
    Technology: ["How the web works", "Your first HTML page", "Style with CSS", "Add JavaScript", "Make a page interactive", "Work with data", "Debug with confidence", "Build a small project", "Polish the experience", "Publish your work", "Review the essentials", "Your next coding steps"],
    Business: ["Find the problem", "Know your audience", "Shape your idea", "Test a simple version", "Plan the numbers", "Pitch your next step"],
    "Personal growth": ["Start with what matters", "Make a tiny habit", "Build a routine that sticks", "Notice your progress", "Keep moving forward"],
    Science: ["Ask a big question", "Explore the evidence", "Connect the systems", "Read a data story", "Compare possible solutions", "Take a local action", "Reflect on what changed"],
    Mathematics: ["Spot the pattern", "Work with variables", "Balance an equation", "Draw a model", "Solve a real problem", "Review your strategy"],
    Communication: ["Know your audience", "Shape one clear idea", "Find a strong opening", "Practice your delivery", "Share and reflect"]
  };
  const names = lessonSets[course.category] || ["Get oriented", "Learn the core ideas", "Practice a new skill", "Apply what you learned", "Review your progress"];
  return names.slice(0, course.lessons);
}

function renderCourseDialog() {
  const course = courseCatalog[openCourseIndex];
  if (!course) return;
  const completed = Math.min(course.lessons, Math.round(course.progress / 100 * course.lessons));
  const names = lessonNamesFor(course);
  const list = document.querySelector("#course-lesson-list");

  document.querySelector("#course-dialog-art").className = "course-dialog-art " + course.art;
  document.querySelector("#course-dialog-category").textContent = course.category;
  document.querySelector("#course-dialog-mark").textContent = course.mark;
  document.querySelector("#course-dialog-level").textContent = course.level;
  document.querySelector("#course-dialog-title").textContent = course.title;
  document.querySelector("#course-dialog-description").textContent = course.description;
  document.querySelector("#course-dialog-duration").textContent = "◷  " + course.duration;
  document.querySelector("#course-dialog-lessons").textContent = "▤  " + course.lessons + " lessons";
  document.querySelector("#course-dialog-status").textContent = course.enrolled ? "In your learning plan" : "Ready to explore";
  document.querySelector("#course-dialog-progress-label").textContent = course.progress + "%";
  document.querySelector("#course-dialog-progress-bar").style.width = course.progress + "%";
  document.querySelector("#course-dialog-completed").textContent = completed + " of " + course.lessons + " complete";

  list.innerHTML = names.map((name, index) => {
    if (index < completed) {
      return '<div class="lesson-row lesson-done"><span class="lesson-marker">✓</span><span class="lesson-copy"><strong>' + name + '</strong><small>Completed</small></span><span class="lesson-state">DONE</span></div>';
    }
    if (index === completed) {
      return '<button class="lesson-row lesson-current" type="button" data-complete-lesson><span class="lesson-marker">▶</span><span class="lesson-copy"><strong>' + name + '</strong><small>Up next · 8 min</small></span><span class="lesson-state">MARK DONE <b>→</b></span></button>';
    }
    return '<div class="lesson-row lesson-locked"><span class="lesson-marker">·</span><span class="lesson-copy"><strong>' + name + '</strong><small>Unlock the previous lesson first</small></span><span class="lesson-state">LOCKED</span></div>';
  }).join("");

  const note = document.querySelector("#course-dialog-note");
  note.textContent = completed === course.lessons
    ? "Course complete! You’ve reached the end of this learning path."
    : "Progress is saved in this browser. Complete the next lesson when you’re ready.";
}

function openCourse(index) {
  if (!courseCatalog[index]) return;
  openCourseIndex = index;
  renderCourseDialog();
  const dialog = document.querySelector("#course-dialog");
  if (!dialog.open) dialog.showModal();
}

function completeNextLesson() {
  const course = courseCatalog[openCourseIndex];
  if (!course) return;
  const completed = Math.min(course.lessons, Math.round(course.progress / 100 * course.lessons));
  if (completed >= course.lessons) return;
  const nextCompleted = completed + 1;
  course.progress = Math.round(nextCompleted / course.lessons * 100);
  course.enrolled = true;
  persistCourseProgress();
  renderCourseDialog();
  renderLearningList();
  renderRecommendations();
  renderCourseCards();
  showToast(nextCompleted === course.lessons ? "Course complete! You earned a new milestone." : "Lesson complete. Nice progress!");
}

function activeTrainingQuestions() {
  return sessionQuestions.length ? sessionQuestions : trainingQuestionPool();
}

function trainingQuestionPool() {
  return trainingTopic === "all" ? quizQuestions.slice() : quizQuestions.filter((question) => question.topic === trainingTopic);
}

function adaptTrainingQuestionOrder(answerWasCorrect) {
  const queue = activeTrainingQuestions();
  const nextIndex = quizState.questionIndex + 1;
  if (nextIndex >= queue.length) return;

  const currentDifficulty = queue[quizState.questionIndex].difficulty || 2;
  const targetDifficulty = Math.max(1, Math.min(3, currentDifficulty + (answerWasCorrect ? 1 : -1)));
  const remaining = queue.slice(nextIndex);
  let closestIndex = 0;
  remaining.forEach((question, index) => {
    const closestDistance = Math.abs(remaining[closestIndex].difficulty - targetDifficulty);
    const candidateDistance = Math.abs(question.difficulty - targetDifficulty);
    if (candidateDistance < closestDistance) closestIndex = index;
  });
  const [nextQuestion] = remaining.splice(closestIndex, 1);
  sessionQuestions = queue.slice(0, nextIndex).concat(nextQuestion, remaining);
}

function updateTrainingModeUI() {
  document.querySelectorAll("[data-training-mode]").forEach((button) => {
    const selected = button.dataset.trainingMode === trainingMode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const descriptions = {
    adaptive: "Correct answers raise the challenge; misses ease it.",
    timed: "A two-minute sprint to sharpen recall.",
    deep: "Step-by-step explanations connect each idea."
  };
  const names = { adaptive: "Adaptive", timed: "Speed round", deep: "Deep review" };
  const copy = document.querySelector("#training-mode-description");
  const sessionName = document.querySelector("#training-session-name");
  const topicTitle = document.querySelector("#training-topic-title");
  const questionCount = document.querySelector("#training-question-count");
  const countdown = document.querySelector("#training-countdown");
  if (copy) copy.textContent = descriptions[trainingMode];
  if (sessionName) sessionName.textContent = names[trainingMode];
  if (topicTitle) topicTitle.textContent = trainingTopic === "all" ? "All subjects" : trainingTopic;
  if (questionCount) questionCount.textContent = String(activeTrainingQuestions().length);
  if (countdown) {
    countdown.hidden = trainingMode !== "timed";
    countdown.textContent = String(Math.floor(trainingTimerSeconds / 60)).padStart(2, "0") + ":" + String(trainingTimerSeconds % 60).padStart(2, "0");
  }
  const premiumButton = document.querySelector('[data-training-mode="deep"]');
  if (premiumButton) {
    premiumButton.classList.toggle("is-locked", !premiumPreviewActive);
    const lock = premiumButton.querySelector(".mode-lock");
    if (lock) lock.textContent = premiumPreviewActive ? "UNLOCKED" : "PLUS";
  }
}

function resetTrainingSession() {
  window.clearInterval(trainingTimerInterval);
  trainingTimerInterval = null;
  trainingTimerSeconds = 120;
  const questionPool = trainingQuestionPool();
  sessionQuestions = trainingMode === "adaptive"
    ? questionPool.filter((question) => question.difficulty === 2).concat(questionPool.filter((question) => question.difficulty !== 2))
    : questionPool;
  quizState = { questionIndex: 0, selected: null, score: 0, complete: false };
  updateTrainingModeUI();
  renderQuiz();
}

function startTrainingCountdown() {
  if (trainingTimerInterval || trainingMode !== "timed") return;
  trainingTimerInterval = window.setInterval(() => {
    trainingTimerSeconds = Math.max(0, trainingTimerSeconds - 1);
    updateTrainingModeUI();
    if (trainingTimerSeconds === 0) {
      window.clearInterval(trainingTimerInterval);
      trainingTimerInterval = null;
      quizState.complete = true;
      renderQuiz();
    }
  }, 1000);
}

function renderQuiz() {
  const container = document.querySelector("#quiz-container");
  const questions = activeTrainingQuestions();
  updateTrainingModeUI();
  if (quizState.complete) {
    const percentage = questions.length ? Math.round(quizState.score / questions.length * 100) : 0;
    const topicLabel = trainingTopic === "all" ? "All subjects" : trainingTopic;
    container.innerHTML = '<div class="quiz-result"><span class="quiz-result-icon">✓</span><p class="panel-kicker">PRACTICE COMPLETE</p><h2>Nice work!</h2><p>You finished ' + escapeHTML(topicLabel) + ' training.</p><div class="quiz-score">' + percentage + '<small>%</small></div><p>' + quizState.score + ' of ' + questions.length + ' answers correct</p><button class="button" type="button" id="quiz-restart">Try again <span aria-hidden="true">↻</span></button></div>';
    return;
  }
  const question = questions[quizState.questionIndex];
  if (!question) {
    container.innerHTML = '<div class="quiz-result"><h2>Choose a subject to begin.</h2></div>';
    return;
  }
  const selected = quizState.selected;
  const difficultyNames = { 1: "Foundation", 2: "Core", 3: "Challenge" };
  const difficultyLabel = difficultyNames[question.difficulty] || "Core";
  const options = question.options.map((option, index) => {
    const correct = selected !== null && index === question.answer;
    const wrong = selected === index && selected !== question.answer;
    const stateClass = correct ? " is-correct" : wrong ? " is-wrong" : "";
    return '<button class="quiz-option' + stateClass + '" type="button" data-answer="' + index + '"' + (selected !== null ? " disabled" : "") + '><span class="option-letter">' + String.fromCharCode(65 + index) + '</span>' + escapeHTML(option) + '</button>';
  }).join("");
  const feedback = selected === null ? "" : selected === question.answer
    ? trainingMode === "deep" ? question.deepExplanation : question.correct
    : trainingMode === "deep" ? "Not quite. Here is how to reason it through: " + question.deepExplanation : "Not quite. The highlighted option is correct; give the next one a try.";
  const nextButton = selected === null ? "" : '<button class="button quiz-next" type="button" id="quiz-next">' + (quizState.questionIndex === questions.length - 1 ? "See your results" : "Next question") + ' <span aria-hidden="true">→</span></button>';
  const subjectLabel = trainingTopic === "all" ? "ALL SUBJECTS" : trainingTopic.toUpperCase();
  container.innerHTML = '<div class="quiz-progress-row"><span>' + subjectLabel + ' · QUESTION ' + (quizState.questionIndex + 1) + ' OF ' + questions.length + '</span><span class="training-progress-meta"><span class="training-difficulty-pill">' + difficultyLabel + '</span><strong>' + quizState.score + ' correct</strong></span></div>' +
    '<div class="quiz-progress-track"><i style="width:' + ((quizState.questionIndex + (selected === null ? 0 : 1)) / questions.length * 100) + '%"></i></div>' +
    '<h2 class="quiz-question">' + escapeHTML(question.question) + '</h2><div class="quiz-options">' + options + '</div>' +
    '<p class="quiz-feedback" aria-live="polite">' + escapeHTML(feedback) + '</p>' + nextButton;
}

function renderPremiumPage() {
  const yearly = billingPeriod === "yearly";
  const price = document.querySelector("#premium-price");
  const period = document.querySelector("#premium-period");
  const note = document.querySelector("#premium-billing-note");
  const button = document.querySelector("#premium-subscribe");
  const freeButton = document.querySelector("[data-free-plan]");
  document.querySelectorAll("[data-billing]").forEach((option) => {
    const selected = option.dataset.billing === billingPeriod;
    option.classList.toggle("is-active", selected);
    option.setAttribute("aria-pressed", String(selected));
  });
  if (price) price.textContent = yearly ? "₹2,499" : "₹299";
  if (period) period.textContent = yearly ? "/ year" : "/ month";
  if (note) note.textContent = yearly ? "Billed yearly · sample pricing" : "Billed monthly · sample pricing";
  if (button) {
    button.disabled = premiumPreviewActive;
    button.innerHTML = premiumPreviewActive ? "Premium preview active <span aria-hidden=\"true\">✓</span>" : "Start Premium preview <span aria-hidden=\"true\">↗</span>";
  }
  const status = document.querySelector(".premium-plan-status");
  if (status) status.textContent = premiumPreviewActive ? "Active on this device" : "Available in this preview";
  if (freeButton) {
    freeButton.textContent = premiumPreviewActive ? "Switch to Free preview" : "Current plan";
    freeButton.disabled = !premiumPreviewActive;
  }
}

function activatePremiumPreview() {
  premiumPreviewActive = true;
  try {
    localStorage.setItem("edunex.premiumPreview", "active");
  } catch (error) {
    // The demo membership remains active for this page.
  }
  renderPremiumPage();
  updateTrainingModeUI();
  showToast("Premium preview activated on this device. No payment was taken.");
}

function storedFocusSessions() {
  try {
    const saved = localStorage.getItem("edunex.focusSessions") || "";
    const [date, count] = saved.split(":");
    const today = new Date().toLocaleDateString();
    return date === today ? Math.max(0, Number(count) || 0) : 0;
  } catch (error) {
    return 0;
  }
}

function updateFocusClock() {
  const minutes = Math.floor(focusRemaining / 60);
  const seconds = focusRemaining % 60;
  document.querySelector("#focus-timer").textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  const elapsed = 1 - focusRemaining / (focusMinutes * 60);
  document.querySelector("#focus-clock").style.setProperty("--timer-fill", Math.max(0, elapsed * 360) + "deg");
}

function updateFocusSessionCount() {
  const count = Math.min(completedFocusSessions, 3);
  document.querySelector("#focus-streak").textContent = "✦ " + count + "/3";
  try {
    localStorage.setItem("edunex.focusSessions", new Date().toLocaleDateString() + ":" + completedFocusSessions);
  } catch (error) {
    // Keep the session count in memory if browser storage is unavailable.
  }
}

function resetFocusTimer() {
  window.clearInterval(focusInterval);
  focusInterval = null;
  focusRemaining = focusMinutes * 60;
  document.querySelector("#focus-toggle").innerHTML = 'Start focus <span aria-hidden="true">→</span>';
  document.querySelector("#focus-status").textContent = "Your next " + focusMinutes + " minutes are yours.";
  document.querySelector("#focus-session").classList.remove("is-complete");
  updateFocusClock();
}

function toggleFocusTimer() {
  const button = document.querySelector("#focus-toggle");
  const status = document.querySelector("#focus-status");
  if (focusInterval) {
    window.clearInterval(focusInterval);
    focusInterval = null;
    button.innerHTML = 'Resume focus <span aria-hidden="true">→</span>';
    status.textContent = "Paused. Your progress is saved in this session.";
    return;
  }
  if (focusRemaining <= 0) resetFocusTimer();
  document.querySelector("#focus-session").classList.remove("is-complete");
  button.innerHTML = 'Pause session <span aria-hidden="true">Ⅱ</span>';
  status.textContent = "Stay with one thing. You’re doing great.";
  focusInterval = window.setInterval(() => {
    focusRemaining = Math.max(0, focusRemaining - 1);
    updateFocusClock();
    if (focusRemaining === 0) {
      window.clearInterval(focusInterval);
      focusInterval = null;
      completedFocusSessions += 1;
      updateFocusSessionCount();
      button.innerHTML = 'Start another <span aria-hidden="true">↻</span>';
      status.textContent = "Sprint complete. Take a moment to stretch and celebrate.";
      document.querySelector("#focus-session").classList.add("is-complete");
      showToast("Focus sprint complete. Great work!");
    }
  }, 1000);
}

function assignmentDueLabel(assignment) {
  if (assignment.status === "Submitted") return "Submitted";
  if (assignment.status === "Graded") return "Reviewed";
  if (assignment.dueDays === 0) return "Due today · " + assignment.dueTime;
  if (assignment.dueDays === 1) return "Due tomorrow · " + assignment.dueTime;
  if (assignment.dueDays < 0) return "Past due";
  const date = new Date();
  date.setDate(date.getDate() + assignment.dueDays);
  return (activeLanguage === "ta" ? "கடைசி தேதி " : "Due ") + date.toLocaleDateString(activeLocale(), { month: "short", day: "numeric" }) + " · " + assignment.dueTime;
}

function renderAssignmentSummary() {
  const todo = assignments.filter((assignment) => assignment.status === "To do").length;
  const submitted = assignments.filter((assignment) => assignment.status === "Submitted").length;
  const graded = assignments.filter((assignment) => assignment.status === "Graded");
  const averageScore = graded.length
    ? Math.round(graded.reduce((total, assignment) => total + Number(assignment.score || 0) / assignment.points * 100, 0) / graded.length)
    : 0;
  document.querySelector("#assignment-summary").innerHTML =
    '<article class="assignment-summary-card"><span class="assignment-summary-icon due-icon">◷</span><div><small>Needs your attention</small><strong>' + todo + '<span> to do</span></strong></div></article>' +
    '<article class="assignment-summary-card"><span class="assignment-summary-icon review-icon">↗</span><div><small>Awaiting feedback</small><strong>' + submitted + '<span> submitted</span></strong></div></article>' +
    '<article class="assignment-summary-card"><span class="assignment-summary-icon score-icon">✦</span><div><small>Graded average</small><strong>' + (graded.length ? averageScore + "%" : "—") + '</strong></div></article>';
  document.querySelector("#assignment-count").textContent = String(todo);
}

function renderDashboardAssignments() {
  const next = assignments
    .map((assignment, index) => ({ assignment, index }))
    .filter(({ assignment }) => assignment.status === "To do")
    .sort((left, right) => left.assignment.dueDays - right.assignment.dueDays)
    .slice(0, 3);
  const list = document.querySelector("#dashboard-assignments");
  if (!next.length) {
    list.innerHTML = '<p class="dashboard-work-empty">You’re all caught up. Take a well-earned breather.</p>';
    return;
  }
  list.innerHTML = next.map(({ assignment, index }) =>
    '<div class="dashboard-assignment-row"><span class="dashboard-assignment-icon">' + (index === 0 ? "◷" : "▣") + '</span><span class="dashboard-assignment-copy"><strong>' + assignment.title + '</strong><small>' + assignment.course + ' · ' + assignment.points + ' points</small></span><span class="dashboard-assignment-due">' + assignmentDueLabel(assignment) + '</span><button class="round-arrow" type="button" data-open-assignment="' + index + '" aria-label="Open ' + assignment.title + '">→</button></div>'
  ).join("");
}

function renderAssignments() {
  const filtered = assignments
    .map((assignment, index) => ({ assignment, index }))
    .filter(({ assignment }) => activeAssignmentFilter === "All" || assignment.status === activeAssignmentFilter)
    .sort((left, right) => left.assignment.dueDays - right.assignment.dueDays);
  document.querySelector("#assignment-list").innerHTML = filtered.map(({ assignment, index }) => {
    const statusClass = assignment.status.toLowerCase().replace(/\s+/g, "-");
    const action = assignment.status === "Graded" ? "View feedback" : assignment.status === "Submitted" ? "Review submission" : "Start assignment";
    const points = assignment.status === "Graded"
      ? '<span class="assignment-score">' + assignment.score + '<small>/' + assignment.points + '</small></span>'
      : '<span class="assignment-points">' + assignment.points + ' points</span>';
    return '<article class="assignment-card">' +
      '<span class="assignment-type-icon ' + statusClass + '" aria-hidden="true">' + (assignment.status === "Graded" ? "✓" : assignment.status === "Submitted" ? "↗" : "▣") + '</span>' +
      '<div class="assignment-card-copy"><span class="assignment-course">' + assignment.course + ' <i>·</i> ' + assignment.type + '</span><h2>' + assignment.title + '</h2><span class="assignment-due">' + assignmentDueLabel(assignment) + '</span></div>' +
      '<div class="assignment-card-status"><span class="assignment-status status-' + statusClass + '">' + assignment.status + '</span>' + points + '</div>' +
      '<button class="assignment-open" type="button" data-open-assignment="' + index + '">' + action + ' <span aria-hidden="true">→</span></button>' +
      '</article>';
  }).join("");
  document.querySelector("#assignment-empty").hidden = filtered.length !== 0;
  renderAssignmentSummary();
  renderDashboardAssignments();
}

function openAssignment(index) {
  const assignment = assignments[index];
  if (!assignment) return;
  openAssignmentIndex = index;
  document.querySelector("#assignment-dialog-course").textContent = assignment.course;
  document.querySelector("#assignment-dialog-type").textContent = assignment.type.toUpperCase();
  document.querySelector("#assignment-dialog-title").textContent = assignment.title;
  document.querySelector("#assignment-dialog-due").textContent = assignmentDueLabel(assignment);
  document.querySelector("#assignment-dialog-points").textContent = assignment.points + " points";
  document.querySelector("#assignment-dialog-instructions").textContent = assignment.instructions;
  const response = document.querySelector("#assignment-response");
  response.value = assignment.response;
  response.disabled = assignment.status === "Graded";
  response.placeholder = assignment.status === "Graded" ? "Your submitted work" : "Write a few notes or paste your response here...";
  const submit = document.querySelector("#assignment-submit");
  submit.disabled = assignment.status === "Graded";
  submit.innerHTML = assignment.status === "Graded"
    ? "Already graded <span aria-hidden=\"true\">✓</span>"
    : assignment.status === "Submitted"
      ? "Update submission <span aria-hidden=\"true\">↗</span>"
      : "Submit assignment <span aria-hidden=\"true\">→</span>";
  const note = document.querySelector(".assignment-dialog-note");
  note.textContent = assignment.status === "Graded"
    ? "Instructor feedback: " + (assignment.feedback || "Nice work. Review the notes and keep practicing.")
    : "Submissions in this preview are saved in this browser.";
  const dialog = document.querySelector("#assignment-dialog");
  if (!dialog.open) dialog.showModal();
}

function submitAssignment() {
  const assignment = assignments[openAssignmentIndex];
  const response = document.querySelector("#assignment-response").value.trim();
  if (!assignment || assignment.status === "Graded" || !response) return;
  assignment.response = response;
  assignment.status = "Submitted";
  persistAssignments();
  renderAssignments();
  document.querySelector("#assignment-dialog").close();
  showToast("Assignment submitted. Nice work!");
}

function renderAnalytics(range) {
  const series = analyticsSeries[range] || analyticsSeries.week;
  activeAnalyticsRange = range in analyticsSeries ? range : "week";
  document.querySelector("#analytics-chart-title").textContent = series.title;
  const totalMinutes = series.minutes.reduce((sum, value) => sum + value, 0);
  document.querySelector("#analytics-total").textContent = (totalMinutes / 60).toFixed(1) + "h";
  const maxValue = Math.max(...series.minutes, 1);
  document.querySelector("#analytics-chart").innerHTML = series.minutes.map((minutes, index) => {
    const height = Math.max(5, Math.round(minutes / maxValue * 100));
    return '<div class="analytics-bar"><span class="analytics-bar-value">' + (minutes ? minutes + "m" : "—") + '</span><div class="analytics-bar-track"><i style="height:' + height + '%"></i></div><small>' + series.labels[index] + '</small></div>';
  }).join("");

  const activeCourses = courseCatalog.filter((course) => course.enrolled);
  const averageProgress = activeCourses.length
    ? Math.round(activeCourses.reduce((sum, course) => sum + course.progress, 0) / activeCourses.length)
    : 0;
  const completedLessons = activeCourses.reduce((sum, course) => sum + Math.round(course.progress / 100 * course.lessons), 0);
  document.querySelector("#analytics-stats").innerHTML =
    '<article class="analytics-stat"><span class="analytics-stat-icon analytics-time">◷</span><small>Study time</small><strong>' + (totalMinutes / 60).toFixed(1) + '<em>h</em></strong><span class="analytics-stat-foot">In selected period</span></article>' +
    '<article class="analytics-stat"><span class="analytics-stat-icon analytics-progress">◔</span><small>Course progress</small><strong>' + averageProgress + '<em>%</em></strong><span class="analytics-stat-foot">Across ' + activeCourses.length + ' active courses</span></article>' +
    '<article class="analytics-stat"><span class="analytics-stat-icon analytics-lessons">✓</span><small>Lessons completed</small><strong>' + completedLessons + '</strong><span class="analytics-stat-foot">Keep the momentum</span></article>' +
    '<article class="analytics-stat"><span class="analytics-stat-icon analytics-score">✦</span><small>Quiz average</small><strong>87<em>%</em></strong><span class="analytics-stat-foot">Up 5 points this month</span></article>';
  document.querySelector("#mastery-list").innerHTML = courseCatalog.map((course) =>
    '<div class="mastery-row"><span class="mastery-icon ' + course.art + '">' + course.mark + '</span><span class="mastery-copy"><strong>' + escapeHTML(course.title) + '</strong><small>' + (course.enrolled ? course.progress + "% complete" : "Not started") + '</small></span><span class="mastery-value">' + course.progress + '%</span><span class="mastery-track"><i style="width:' + course.progress + '%"></i></span></div>'
  ).join("");
  document.querySelectorAll("[data-range]").forEach((button) => {
    const selected = button.dataset.range === activeAnalyticsRange;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderInstructorDashboard() {
  const courseCount = courseCatalog.length;
  const learnerCount = courseCatalog.reduce((total, course) => total + Number(course.studentCount || 0), 0);
  const averageProgress = courseCount
    ? Math.round(courseCatalog.reduce((total, course) => total + Number(course.classProgress || 0), 0) / courseCount)
    : 0;
  const pendingReviews = assignments.filter((assignment) => assignment.status === "Submitted").length;
  document.querySelector("#teacher-stats").innerHTML =
    '<article class="teacher-stat"><span class="teacher-stat-icon teacher-stat-green">▤</span><small>Courses</small><strong>' + courseCount + '</strong><span>Across your teaching space</span></article>' +
    '<article class="teacher-stat"><span class="teacher-stat-icon teacher-stat-blue">♧</span><small>Active learners</small><strong>' + learnerCount.toLocaleString() + '</strong><span>Learning with your courses</span></article>' +
    '<article class="teacher-stat"><span class="teacher-stat-icon teacher-stat-peach">▣</span><small>To review</small><strong>' + pendingReviews + '</strong><span>Submissions awaiting feedback</span></article>' +
    '<article class="teacher-stat"><span class="teacher-stat-icon teacher-stat-gold">↗</span><small>Avg. completion</small><strong>' + averageProgress + '<em>%</em></strong><span>Across all course learners</span></article>';
  document.querySelector("#teacher-course-count").textContent = courseCount + (courseCount === 1 ? " course" : " courses");
  document.querySelector("#teacher-course-list").innerHTML = courseCatalog.map((course) => {
    const learners = Number(course.studentCount || 0);
    const completion = Number(course.classProgress || 0);
    return '<article class="teacher-course-row"><span class="course-icon ' + course.art + '">' + course.mark + '</span><span class="teacher-course-copy"><strong>' + escapeHTML(course.title) + '</strong><small>' + escapeHTML(course.category) + ' · ' + learners + ' learners</small></span><span class="teacher-course-progress"><span>' + completion + '% complete</span><i><b style="width:' + completion + '%"></b></i></span><button class="round-arrow" type="button" data-manage-course="' + courseCatalog.indexOf(course) + '" aria-label="View ' + escapeHTML(course.title) + '">→</button></article>';
  }).join("");

  const reviewQueue = assignments
    .map((assignment, index) => ({ assignment, index }))
    .filter(({ assignment }) => assignment.status === "Submitted");
  document.querySelector("#review-queue-count").textContent = String(reviewQueue.length);
  const reviewList = document.querySelector("#instructor-review-list");
  reviewList.innerHTML = reviewQueue.length
    ? reviewQueue.map(({ assignment, index }) =>
      '<article class="review-queue-row"><span class="review-avatar">JM</span><span class="review-copy"><strong>' + escapeHTML(assignment.title) + '</strong><small>Jamie Morgan · ' + escapeHTML(assignment.course) + '</small></span><button class="review-button" type="button" data-grade-assignment="' + index + '">Review <span aria-hidden="true">→</span></button></article>'
    ).join("")
    : '<p class="review-empty">Your review queue is clear. New submissions will appear here.</p>';
  document.querySelector("#teacher-calendar-date").textContent = new Date().toLocaleDateString(activeLocale(), { weekday: "short", month: "short", day: "numeric" });
}

function renderAdminDashboard() {
  const stats = [
    { label: "Active learners", value: "12,480", change: "+8.2% this month", tone: "learners" },
    { label: "Published courses", value: String(312 + courseCatalog.filter((course) => course.isCustom).length), change: "+14 this month", tone: "courses" },
    { label: "Teaching team", value: "94", change: "Across 18 subjects", tone: "teachers" },
    { label: "Weekly engagement", value: "76.4%", change: "+4.1 pts this term", tone: "engagement" }
  ];
  document.querySelector("#admin-stats").innerHTML = stats.map((stat) =>
    '<article class="admin-stat-card"><span class="admin-stat-icon admin-' + stat.tone + '">' + ({ learners: "♧", courses: "▤", teachers: "✧", engagement: "↗" }[stat.tone]) + '</span><small>' + stat.label + '</small><strong>' + stat.value + '</strong><span>' + stat.change + '</span></article>'
  ).join("");
  const values = [46, 62, 53, 78, 65, 91, 74];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  document.querySelector("#admin-chart").innerHTML = values.map((value, index) =>
    '<div class="admin-chart-bar"><span>' + value + '%</span><i style="height:' + value + '%"></i><small>' + labels[index] + '</small></div>'
  ).join("");
}

function openCreateCourseDialog() {
  document.querySelector("#create-course-form").reset();
  document.querySelector("#create-course-dialog").showModal();
}

function publishCourse() {
  const title = document.querySelector("#new-course-title").value.trim();
  const category = document.querySelector("#new-course-category").value;
  const description = document.querySelector("#new-course-description").value.trim();
  if (title.length < 3 || description.length < 15) return;
  if (courseCatalog.some((course) => course.title.toLowerCase() === title.toLowerCase())) {
    showToast("A course with that title already exists.");
    return;
  }
  const artByCategory = { Technology: "tech", Design: "design", Business: "business", "Personal growth": "wellbeing", Science: "science", Mathematics: "math", Communication: "writing" };
  const markByCategory = { Technology: "⌘", Design: "✧", Business: "↗", "Personal growth": "◌", Science: "☼", Mathematics: "∑", Communication: "◉" };
  courseCatalog.push({
    title,
    category,
    level: "Beginner",
    duration: "3 hours",
    lessons: 5,
    progress: 0,
    enrolled: false,
    description,
    art: artByCategory[category] || "wellbeing",
    mark: markByCategory[category] || "◌",
    studentCount: 0,
    classProgress: 0,
    isCustom: true
  });
  persistCustomCourses();
  persistCourseProgress();
  renderLearningList();
  renderRecommendations();
  renderCourseCards();
  renderAnalytics(activeAnalyticsRange);
  renderInstructorDashboard();
  document.querySelector("#create-course-dialog").close();
  showToast("Course published to the student preview.");
}

function openGradeDialog(index) {
  const assignment = assignments[index];
  if (!assignment || assignment.status !== "Submitted") return;
  openAssignmentIndex = index;
  document.querySelector("#grade-course").textContent = assignment.course;
  document.querySelector("#grade-title").textContent = assignment.title;
  document.querySelector("#grade-response").textContent = assignment.response || "No written response was included.";
  const scoreInput = document.querySelector("#grade-score");
  scoreInput.max = String(assignment.points);
  scoreInput.value = String(assignment.score || assignment.points);
  document.querySelector("#grade-max-points").textContent = String(assignment.points);
  document.querySelector("#grade-feedback").value = assignment.feedback || "";
  document.querySelector("#grade-dialog").showModal();
}

function saveGrade() {
  const assignment = assignments[openAssignmentIndex];
  const scoreInput = document.querySelector("#grade-score");
  const score = Number(scoreInput.value);
  if (!assignment || assignment.status !== "Submitted" || !Number.isInteger(score) || score < 0 || score > assignment.points) {
    showToast("Enter a whole-number score within the assignment points.");
    return;
  }
  assignment.score = score;
  assignment.feedback = document.querySelector("#grade-feedback").value.trim();
  assignment.status = "Graded";
  persistAssignments();
  renderAssignments();
  renderInstructorDashboard();
  document.querySelector("#grade-dialog").close();
  showToast("Grade saved and added to the learner’s feedback.");
}

function openProfileDialog() {
  const dialog = document.querySelector("#profile-dialog");
  document.querySelector("#dialog-error").hidden = true;
  document.querySelector("#email").value = profile && profile.email ? profile.email : "";
  document.querySelector("#full-name").value = profile && profile.displayName ? profile.displayName : "";
  document.querySelector("#username").value = profile && profile.username ? profile.username : "";
  setAccountMode(profile ? "signin" : "create");
  if (!dialog.open) dialog.showModal();
}

function setAccountMode(mode) {
  accountMode = mode;
  const isSignIn = mode === "signin";
  document.querySelector("#name-field").hidden = isSignIn;
  document.querySelector("#username-field").hidden = isSignIn;
  document.querySelector("#password").autocomplete = isSignIn ? "current-password" : "new-password";
  const identifier = document.querySelector("#email");
  identifier.type = isSignIn ? "text" : "email";
  identifier.autocomplete = isSignIn ? "username" : "email";
  identifier.placeholder = isSignIn ? "Email or username" : "you@example.com";
  document.querySelector("#account-id-label").textContent = isSignIn ? "Email or username" : "Email";
  document.querySelector("#form-note").textContent = isSignIn
    ? "Your password is checked securely by EduNex. It is never stored in your browser."
    : "Your profile is stored in MongoDB. Your password is stored as a secure hash, never as plain text.";
  document.querySelector("#dialog-title").textContent = isSignIn ? "Welcome back" : "Create your profile";
  document.querySelector(".dialog-intro").textContent = isSignIn
    ? "Sign in with your email or username."
    : "Choose a username so your learning space feels like yours.";
  document.querySelector("#profile-submit").innerHTML = isSignIn ? "Sign in <span aria-hidden=\"true\">→</span>" : "Create profile <span aria-hidden=\"true\">→</span>";
  document.querySelector("#switch-copy").textContent = isSignIn ? "New to EduNex?" : "Already have a profile?";
  document.querySelector("#mode-toggle").textContent = isSignIn ? "Create a profile" : "Sign in";
}

function closeMobileNav() {
  document.querySelector("#sidebar").classList.remove("is-open");
  document.querySelector("#mobile-menu").setAttribute("aria-expanded", "false");
}

function addTutorMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = "tutor-message " + type;
  bubble.textContent = message;
  document.querySelector("#tutor-messages").append(bubble);
  bubble.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function tutorReply(prompt) {
  const lower = prompt.toLowerCase();
  if (lower.includes("plan") || lower.includes("study")) {
    return "Try a focused 25-minute session: choose one lesson, write down one goal, then take a five-minute break. What subject should we plan for?";
  }
  if (lower.includes("algebra") || lower.includes("math") || lower.includes("equation")) {
    return "A useful first step is to keep an equation balanced: whatever you do to one side, do to the other. Want to share a specific problem and we can work through it together?";
  }
  if (lower.includes("code") || lower.includes("javascript") || lower.includes("web")) {
    return "When learning to code, small experiments help. Try changing one line, predict what will happen, then run it. What concept are you practicing?";
  }
  if (lower.includes("design") || lower.includes("color")) {
    return "For design, start with the goal and the viewer. A simple palette with clear contrast often makes a stronger first draft. Want to review a design principle?";
  }
  return "That’s a good question to explore. Break it into a smaller part you can explain in your own words, then connect that to an example. Which course or topic is this about?";
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelector("#workspace-switcher").addEventListener("click", (event) => {
  const menu = document.querySelector("#workspace-menu");
  const open = menu.hidden;
  menu.hidden = !open;
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("[data-workspace]").forEach((button) => {
  button.addEventListener("click", () => setWorkspace(button.dataset.workspace));
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".workspace-picker")) return;
  document.querySelector("#workspace-menu").hidden = true;
  document.querySelector("#workspace-switcher").setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-open-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.openView));
});

document.querySelectorAll("[data-create-course]").forEach((button) => {
  button.addEventListener("click", openCreateCourseDialog);
});

document.querySelector("#create-course-form").addEventListener("submit", (event) => {
  event.preventDefault();
  publishCourse();
});

document.querySelector("#create-course-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget || event.target.closest("[data-close-create-course]")) {
    event.currentTarget.close();
  }
});

document.querySelector("#instructor-review-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-grade-assignment]");
  if (button) openGradeDialog(Number(button.dataset.gradeAssignment));
});

document.querySelector("#teacher-course-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-manage-course]");
  if (!button) return;
  const course = courseCatalog[Number(button.dataset.manageCourse)];
  if (course) showToast(course.title + " · " + (course.studentCount || 0) + " learners · " + (course.classProgress || 0) + "% average completion.");
});

document.querySelector("#grade-form").addEventListener("submit", (event) => {
  event.preventDefault();
  saveGrade();
});

document.querySelector("#grade-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget || event.target.closest("[data-close-grade]")) {
    event.currentTarget.close();
  }
});

document.querySelectorAll(".profile-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    if (isAuthenticated && profile) {
      showToast("Signed in as @" + profile.username + ".");
    } else {
      showAuthScreen();
    }
  });
});

document.querySelector("#auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitAuthForm();
});

document.querySelector("#auth-mode-switch").addEventListener("click", () => {
  setAuthMode(authMode === "signin" ? "create" : "signin");
});

document.querySelector("#auth-demo").addEventListener("click", () => {
  isAuthenticated = false;
  showAppScreen(true);
  setWorkspace(activeWorkspace, false);
});

document.querySelector("#auth-password-toggle").addEventListener("click", (event) => {
  const password = document.querySelector("#auth-password");
  const showing = password.type === "text";
  password.type = showing ? "password" : "text";
  event.currentTarget.textContent = showing ? "Show" : "Hide";
  event.currentTarget.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

document.querySelector("#auth-theme-select").addEventListener("change", (event) => {
  applyTheme(event.currentTarget.value);
});

installLanguageControls();

document.querySelectorAll("[data-reading-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const menu = button.parentElement.querySelector("[data-reading-menu]");
    const opening = menu.hidden;
    closeReadingMenus();
    menu.hidden = !opening;
    button.setAttribute("aria-expanded", String(opening));
  });
});

document.querySelectorAll("[data-font-size-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFontSize = button.dataset.fontSizeChoice;
    applyReadingPreferences();
  });
});

document.querySelectorAll("[data-contrast-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    strongTextContrast = !strongTextContrast;
    applyReadingPreferences();
  });
});

document.querySelectorAll("[data-language-select]").forEach((select) => {
  select.addEventListener("change", (event) => {
    activeLanguage = event.currentTarget.value === "ta" ? "ta" : "en";
    applyLanguage();
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".reading-control-wrap")) closeReadingMenus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeReadingMenus();
});

document.querySelector("#theme-cycle").addEventListener("click", () => {
  const themes = ["forest", "lavender", "night"];
  applyTheme(themes[(themes.indexOf(activeTheme) + 1) % themes.length]);
});

document.querySelector("#sign-out").addEventListener("click", () => {
  try {
    sessionStorage.removeItem("edunex.token");
    sessionStorage.removeItem("edunex.preview");
    localStorage.removeItem("edunex.profile");
  } catch (error) {
    // Sign out still returns to the entry screen if storage is unavailable.
  }
  isAuthenticated = false;
  profile = null;
  renderProfile();
  showAuthScreen();
});

document.querySelectorAll("[data-start-course]").forEach((button) => {
  button.addEventListener("click", () => beginCourse(Number(button.dataset.startCourse)));
});

document.querySelector("#learning-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-start-course]");
  if (button) beginCourse(Number(button.dataset.startCourse));
});

document.querySelector("#full-course-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-start-course]");
  if (button) beginCourse(Number(button.dataset.startCourse));
});

document.querySelector("#recommendation-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-start-course]");
  if (button) beginCourse(Number(button.dataset.startCourse));
});

document.querySelector("#course-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget || event.target.closest("[data-close-course]")) {
    event.currentTarget.close();
    return;
  }
  if (event.target.closest("[data-complete-lesson]")) completeNextLesson();
});

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderCourseCards();
  });
});

document.querySelector("#course-search").addEventListener("input", renderCourseCards);
document.querySelector("#course-category-filter").addEventListener("change", renderCourseCards);

document.querySelectorAll(".assignment-filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeAssignmentFilter = button.dataset.assignmentFilter;
    document.querySelectorAll(".assignment-filter").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderAssignments();
  });
});

document.querySelector("#assignment-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-assignment]");
  if (button) openAssignment(Number(button.dataset.openAssignment));
});

document.querySelector("#dashboard-assignments").addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-assignment]");
  if (button) openAssignment(Number(button.dataset.openAssignment));
});

document.querySelector("#assignment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitAssignment();
});

document.querySelector("#assignment-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget || event.target.closest("[data-close-assignment]")) {
    event.currentTarget.close();
  }
});

document.querySelectorAll("[data-range]").forEach((button) => {
  button.addEventListener("click", () => renderAnalytics(button.dataset.range));
});

document.querySelectorAll("[data-focus-minutes]").forEach((button) => {
  button.addEventListener("click", () => {
    if (focusInterval) return;
    focusMinutes = Number(button.dataset.focusMinutes);
    document.querySelectorAll("[data-focus-minutes]").forEach((preset) => {
      const selected = preset === button;
      preset.classList.toggle("is-active", selected);
      preset.setAttribute("aria-pressed", String(selected));
    });
    resetFocusTimer();
  });
});

document.querySelector("#focus-toggle").addEventListener("click", toggleFocusTimer);
document.querySelector("#focus-reset").addEventListener("click", resetFocusTimer);

document.querySelector("#quiz-container").addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton && quizState.selected === null) {
    if (trainingMode === "timed") startTrainingCountdown();
    const question = activeTrainingQuestions()[quizState.questionIndex];
    quizState.selected = Number(answerButton.dataset.answer);
    const answerWasCorrect = quizState.selected === question.answer;
    if (answerWasCorrect) quizState.score += 1;
    if (trainingMode === "adaptive") adaptTrainingQuestionOrder(answerWasCorrect);
    renderQuiz();
    return;
  }
  if (event.target.closest("#quiz-next")) {
    if (quizState.questionIndex === activeTrainingQuestions().length - 1) {
      window.clearInterval(trainingTimerInterval);
      trainingTimerInterval = null;
      quizState.complete = true;
    } else {
      quizState.questionIndex += 1;
      quizState.selected = null;
    }
    renderQuiz();
    return;
  }
  if (event.target.closest("#quiz-restart")) {
    resetTrainingSession();
  }
});

document.querySelector("#training-topic").addEventListener("change", (event) => {
  trainingTopic = event.currentTarget.value;
  resetTrainingSession();
});

document.querySelectorAll("[data-training-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.trainingMode;
    if (selectedMode === "deep" && !premiumPreviewActive) {
      showToast("Deep Review is included with EduNex Premium.");
      setView("premium");
      return;
    }
    trainingMode = selectedMode;
    resetTrainingSession();
  });
});

document.querySelector("#training-reset").addEventListener("click", resetTrainingSession);

document.querySelectorAll("[data-billing]").forEach((button) => {
  button.addEventListener("click", () => {
    billingPeriod = button.dataset.billing;
    try {
      localStorage.setItem("edunex.billingPeriod", billingPeriod);
    } catch (error) {
      // The selected billing view remains active for this page.
    }
    renderPremiumPage();
  });
});

document.querySelector("#premium-subscribe").addEventListener("click", activatePremiumPreview);
document.querySelector("[data-scroll-plans]").addEventListener("click", () => {
  document.querySelector("#premium-plans").scrollIntoView({ behavior: "smooth", block: "start" });
});
document.querySelector("[data-free-plan]").addEventListener("click", () => {
  if (!premiumPreviewActive) {
    showToast("The Free plan is ready to explore.");
    return;
  }
  premiumPreviewActive = false;
  try {
    localStorage.removeItem("edunex.premiumPreview");
  } catch (error) {
    // The membership choice remains active for this page.
  }
  renderPremiumPage();
  updateTrainingModeUI();
  if (trainingMode === "deep") {
    trainingMode = "adaptive";
    resetTrainingSession();
  }
  showToast("Free preview is active. No payment was taken.");
});

document.querySelector("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitProfileForm();
});

async function submitProfileForm() {
  const error = document.querySelector("#dialog-error");
  const submitButton = document.querySelector("#profile-submit");
  const emailOrUsername = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value;
  error.hidden = true;

  if (password.length < 8) {
    error.textContent = "Use a password with at least 8 characters.";
    error.hidden = false;
    return;
  }

  const isSignIn = accountMode === "signin";
  const displayName = document.querySelector("#full-name").value.trim();
  const username = document.querySelector("#username").value.trim().replace(/^@/, "");
  if (!isSignIn && displayName.length < 2) {
    error.textContent = "Enter your name so we can personalize your dashboard.";
    error.hidden = false;
    return;
  }
  if (!isSignIn && !/^[A-Za-z0-9._-]{3,20}$/.test(username)) {
    error.textContent = "Username must be 3–20 letters, numbers, dots, underscores, or hyphens.";
    error.hidden = false;
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = isSignIn ? "Signing in…" : "Creating profile…";
  try {
    const response = await fetch(isSignIn ? "/api/auth/login" : "/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(isSignIn
        ? { identifier: emailOrUsername, password }
        : { displayName, username, email: emailOrUsername, password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.message || "Could not reach the EduNex account service.");
    }

    try {
      sessionStorage.setItem("edunex.token", result.token);
    } catch (storageError) {
      // The account is still usable for this visit if session storage is disabled.
    }
    saveProfile(result.user);
    document.querySelector("#password").value = "";
    document.querySelector("#profile-dialog").close();
    showToast(isSignIn
      ? "Welcome back, " + result.user.displayName.split(/\s+/)[0] + "."
      : "Profile created and saved to MongoDB.");
  } catch (requestError) {
    error.textContent = requestError.message || "Could not connect to EduNex.";
    error.hidden = false;
  } finally {
    submitButton.disabled = false;
    setAccountMode(accountMode);
  }
}

document.querySelector("#mode-toggle").addEventListener("click", () => {
  setAccountMode(accountMode === "signin" ? "create" : "signin");
  document.querySelector("#dialog-error").hidden = true;
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector("#profile-dialog").close());
});

document.querySelector("#profile-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

document.querySelector("#mobile-menu").addEventListener("click", (event) => {
  const sidebar = document.querySelector("#sidebar");
  const open = sidebar.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelector("#tutor-fab").addEventListener("click", () => {
  const panel = document.querySelector("#tutor-panel");
  const open = panel.hidden;
  panel.hidden = !open;
  document.querySelector("#tutor-fab").setAttribute("aria-expanded", String(open));
  if (open) document.querySelector("#tutor-input").focus();
});

document.querySelector("#tutor-close").addEventListener("click", () => {
  document.querySelector("#tutor-panel").hidden = true;
  document.querySelector("#tutor-fab").setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-open-tutor]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#tutor-panel").hidden = false;
    document.querySelector("#tutor-fab").setAttribute("aria-expanded", "true");
    document.querySelector("#tutor-input").focus();
  });
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = button.dataset.prompt;
    addTutorMessage(prompt, "tutor-question");
    addTutorMessage(tutorReply(prompt), "tutor-reply");
  });
});

document.querySelector("#tutor-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#tutor-input");
  const prompt = input.value.trim();
  if (!prompt) return;
  addTutorMessage(prompt, "tutor-question");
  addTutorMessage(tutorReply(prompt), "tutor-reply");
  input.value = "";
});

document.querySelectorAll("[data-join-class], [data-schedule]").forEach((button) => {
  button.addEventListener("click", () => showToast("The class room preview is ready. Live video will connect when a class service is configured."));
});

document.querySelector("[data-notification]").addEventListener("click", () => {
  showToast("You’re all caught up. Your next class is Organic Chemistry at 3:30 PM.");
});

applyTheme(activeTheme, false);
applyReadingPreferences(false);
setAuthMode("signin");
renderDate();
renderProfile();
renderLearningList();
renderRecommendations();
renderCourseCards();
resetTrainingSession();
renderAssignments();
renderDashboardAssignments();
renderAnalytics(activeAnalyticsRange);
updateFocusClock();
updateFocusSessionCount();
setWorkspace(activeWorkspace, false);
restoreSession();
applyLanguage(false);
const languageObserver = new MutationObserver((records) => {
  records.forEach((record) => {
    if (record.type === "characterData") translateTextNode(record.target);
    if (record.type === "attributes") translateElementAttributes(record.target);
    if (record.type === "childList") record.addedNodes.forEach(translateSubtree);
  });
});
languageObserver.observe(document.body, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: ["placeholder", "title", "aria-label", "alt"]
});
window.setInterval(refreshDatabaseStatus, 10000);
