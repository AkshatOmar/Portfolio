export const personalInfo = {
  name: "Akshat Omar",
  titles: [
    "Software Engineer",
    "Full Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
  ],
  bio: "B.Tech CSE student passionate about building scalable web applications, solving complex problems with Data Structures & Algorithms, and exploring the frontier of Artificial Intelligence and Machine Learning.",
  email: "akshatomar8055@gmail.com",
  phone: "+91 8957801050",
  github: "https://github.com/AkshatOmar",
  linkedin: "https://linkedin.com/in/akshat-omar-2a6563275/",
  leetcode: "https://leetcode.com/lordakshat/",
  resume:
    "https://drive.google.com/file/d/1btRLMJUOP_yiJUhjnatPjzskReZbN8zl/view?usp=sharing",
  location: "Greater Noida, India",
};

export const education = [
  {
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "G.L. Bajaj Institute of Technology and Management",
    period: "2023 – 2027",
    grade: "CGPA: 8.1 / 10",
  },
  {
    degree: "Class 12th",
    institution: "Sun De Sun Public Inter College",
    period: "2021",
    grade: "80%",
  },
  {
    degree: "Class 10th",
    institution: "Sun De Sun Public Inter College",
    period: "2019",
    grade: "83%",
  },
];

export const skills = {
  Languages: ["C++", "JavaScript", "TypeScript", "Python", "SQL"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["Node.js", "Express.js"],
  Database: ["MySQL", "Supabase (PostgreSQL)", "MongoDB"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "Cisco Packet Tracer"],
  "Currently Learning": ["Machine Learning", "LLMs", "AI Agents", "Scikit-learn"],
};

export const projects = [
  {
    id: 1,
    title: "DealTracker",
    subtitle: "Price Tracking Platform",
    description:
      "A full-stack web application that tracks product prices and notifies users when prices fall below a user-defined threshold. Features interactive price history visualizations, user authentication, and automated price tracking.",
    tech: ["Next.js", "React", "Supabase", "Tailwind CSS", "Firecrawl", "shadcn/ui"],
    github: "https://github.com/AkshatOmar/Deal-Tracker",
    live: "https://dealtrackerr.vercel.app/",
    color: "from-violet-600 to-indigo-600",
    icon: "TrendingDown",
  },
  {
    id: 2,
    title: "Seva Parivartan",
    subtitle: "Government Transfer Platform",
    description:
      "A full-stack platform connecting government employees seeking mutual district transfers. Includes role-based authentication, a smart matching mechanism for compatible transfer preferences, and a complete request management workflow.",
    tech: ["Next.js", "Node.js", "Express.js", "Supabase", "Tailwind CSS", "shadcn/ui"],
    github: "https://github.com/AkshatOmar/seva-parivartan",
    live: null,
    color: "from-emerald-600 to-teal-600",
    icon: "Users",
  },
  {
    id: 3,
    title: "Movie Recommendation System",
    subtitle: "ML-Powered Recommender",
    description:
      "A movie recommendation system that suggests similar titles using content-based filtering. Processes movie metadata with TF-IDF vectorization and cosine similarity to deliver personalized recommendations via an interactive Streamlit interface.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    github: "https://github.com/AkshatOmar/movie-recommendation-system",
    live: null,
    color: "from-orange-600 to-rose-600",
    icon: "Film",
  },
];

export const experiences = [
  {
    role: "Cisco Networking Virtual Intern",
    company: "Cisco",
    period: "Jun 2025 – Aug 2025",
    type: "Virtual Internship",
    description: [
      "Completed a virtual internship focused on core computer networking concepts including IP addressing, routing, switching, and networking fundamentals.",
      "Learned the basics of networking protocols, communication models, and how data is transmitted across computer networks.",
      "Built foundational understanding of enterprise networking concepts and common network components such as routers, switches, and network topologies.",
    ],
    skills: ["Cisco Packet Tracer", "IP Addressing", "Routing", "Switching", "Network Topologies"],
  },
];

export const achievements = [
  {
    stat: "700+",
    label: "DSA Problems Solved",
    description: "Across LeetCode, GeeksforGeeks, Codeforces & CodeChef",
    icon: "Code2",
  },
  {
    stat: "50+",
    label: "Coding Contests",
    description: "LeetCode, Codeforces, CodeChef — consistently improving",
    icon: "Trophy",
  },
  {
    stat: "8.1",
    label: "CGPA",
    description: "B.Tech CSE at G.L. Bajaj ITM",
    icon: "GraduationCap",
  },
  {
    stat: "3+",
    label: "Projects Built",
    description: "Full-stack & ML projects in production",
    icon: "Rocket",
  },
];

export const certifications = [
  {
    title: "GFG 160",
    issuer: "GeeksforGeeks",
    description: "Completed a structured 160-day DSA challenge covering core data structures and algorithms.",
    icon: "BookOpen",
  },
  {
    title: "Palo Alto Cybersecurity Certificate",
    issuer: "Palo Alto Networks",
    description: "Gained foundational knowledge in cybersecurity principles and enterprise network security.",
    icon: "Shield",
  },
  {
    title: "Introduction to MongoDB",
    issuer: "MongoDB",
    description: "Learned NoSQL database concepts, CRUD operations, aggregation pipelines, and schema design.",
    icon: "Database",
  },
];
