// ---------------------------------------------------------------------------
// Everything you need to personalise the site is in this file.
// Change the text between the quotes, save, and the page updates by itself.
//
// Icons come from https://lucide.dev/icons. To use another one, add its name
// to the import below, then use it as an "icon" value.
// ---------------------------------------------------------------------------
import {
  Award,
  Brain,
  ChartColumn,
  CloudSun,
  Code,
  Cpu,
  FileText,
  FlaskConical,
  GraduationCap,
  MessageCircleHeart,
  Network,
  Trophy,
  Users,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons.jsx'

export const profile = {
  name: 'Gangasani Narayana Reddy',
  role: 'Aspiring AI Engineer',
  welcome: 'Welcome to My Portfolio',
  tagline: 'Learning AI, ML & Data Science',
  topics: ['Python', 'SQL', 'Machine Learning', 'LLM Apps'],
  heroIcons: [Brain, Cpu, Network],

  // Put your photo in the "public" folder and write its name here,
  // for example '/me.jpg'. Leave it empty to show your initials instead.
  photo: '/me.jpg',

  aboutHeading: 'M.Tech computer science student building with AI and data',
  about: [
    'I’m studying for an M.Tech in Computer Science and Engineering at JNTU Anantapur, where I also completed my B.Tech with a focus on the Internet of Things.',
    'I learn by building: a test case generator that uses an LLM, a resume checker, and a model that predicts which customers might leave. I use Python and SQL for data, Tableau and Power BI for dashboards, and React when a project needs an interface.',
  ],
  facts: [
    { icon: Code, text: 'Codes in Python and TypeScript', colour: 'text-blue-400' },
    { icon: Brain, text: 'Builds with LLM APIs', colour: 'text-purple-400' },
    { icon: ChartColumn, text: 'Turns data into charts', colour: 'text-pink-400' },
  ],
  now: {
    title: 'My latest project',
    text: 'A test case generator that learns how strict to be from validation data. It’s the first one under Featured Projects.',
  },
  email: 'gpullareddy218@gmail.com',

  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/Stevesmith18',
      icon: GitHubIcon,
      gradient: 'from-slate-500 to-slate-700',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/gangasani-narayana-reddy/',
      icon: LinkedInIcon,
      gradient: 'from-blue-500 to-cyan-600',
    },
  ],
}

// Your projects, taken from your public GitHub repositories, newest first.
// A link icon only appears on a card when its liveUrl or codeUrl is filled in.
export const projects = [
  {
    title: 'Adaptive Test Case Generator',
    description:
      'Turns software requirements into test cases with an LLM, and tunes its quality threshold on validation data instead of using a fixed cut-off.',
    tools: ['TypeScript', 'React', 'Express', 'Gemini API', 'RAG'],
    icon: FlaskConical,
    gradient: 'from-blue-400 to-purple-500',
    liveUrl: '',
    codeUrl:
      'https://github.com/Stevesmith18/Adaptive-Thresholding-for-RAG-Based-Automated-Software-Test-Case-Generation',
  },
  {
    title: 'AI Resume System',
    description:
      'Reads a resume, compares it with a job description using embeddings, and explains the match score and missing skills.',
    tools: ['TypeScript', 'React', 'Express', 'Gemini API'],
    icon: FileText,
    gradient: 'from-pink-500 to-purple-500',
    liveUrl: '',
    codeUrl: 'https://github.com/Stevesmith18/ai-resume-system-',
  },
  {
    title: 'Sentiment Predictor',
    description:
      'Labels reviews as positive, negative or neutral, saves each user’s history, and charts the results.',
    tools: ['TypeScript', 'React', 'Express', 'Gemini API'],
    icon: MessageCircleHeart,
    gradient: 'from-orange-500 to-red-500',
    liveUrl: '',
    codeUrl: 'https://github.com/Stevesmith18/deep-sentiment-predictor',
  },
  {
    title: 'Customer Churn Prediction',
    description:
      'Predicts which telecom customers are likely to leave, using an XGBoost model behind a simple Streamlit app.',
    tools: ['Python', 'XGBoost', 'Scikit-learn', 'Streamlit'],
    icon: Users,
    gradient: 'from-emerald-400 to-blue-500',
    liveUrl: '',
    codeUrl: 'https://github.com/Stevesmith18/customer-churn-prediction',
  },
  {
    title: 'Daily Weather Analysis',
    description:
      'A notebook that cleans daily weather records and plots temperature, rainfall and humidity.',
    tools: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    icon: CloudSun,
    gradient: 'from-sky-400 to-indigo-500',
    liveUrl: '',
    codeUrl: 'https://github.com/Stevesmith18/daily-weather-analysis',
  },
  {
    title: 'Cricket Analytics Dashboard',
    description:
      'Explores IPL 2017 performances with player rankings, charts and side-by-side comparisons.',
    tools: ['Next.js', 'TypeScript', 'MongoDB', 'Recharts'],
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-600',
    liveUrl: '',
    codeUrl: 'https://github.com/Stevesmith18/cricket-analytics-dashboard',
  },
]

// Education, certificates, jobs or internships, newest first.
// "dates" is optional.
export const timeline = [
  {
    title: 'M.Tech, Computer Science and Engineering',
    place: 'JNTU Anantapur',
    dates: '2025 – 2027',
    description: 'My current degree, alongside building AI and machine learning projects.',
    tags: ['Machine Learning', 'Generative AI'],
    icon: GraduationCap,
  },
  {
    title: 'B.Tech, Computer Science and Engineering (IoT)',
    place: 'JNTU Anantapur',
    dates: '2021 – 2025',
    description: 'Graduated with a CGPA of 8.11 out of 10.',
    tags: ['Computer Science', 'Internet of Things'],
    icon: GraduationCap,
  },
  {
    title: 'Certifications',
    place: 'Oracle, GitHub, PwC and others',
    dates: '',
    description:
      'Oracle MySQL Implementation Certified Associate, GitHub Foundations, Python Programming from Durga Software Solutions, Tableau and Tableau Prep, and a PwC job simulation on Forage.',
    tags: ['MySQL', 'GitHub', 'Python', 'Tableau'],
    icon: Award,
  },
]

// These skills come from your GitHub projects and your resume, but the levels
// are ESTIMATES. Change each number (0 to 100) to what feels true for you.
export const skillGroups = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', emoji: '🐍', level: 75 },
      { name: 'SQL', emoji: '🗃️', level: 70 },
      { name: 'TypeScript', emoji: '⚡', level: 50 },
      { name: 'HTML & CSS', emoji: '🎨', level: 60 },
    ],
  },
  {
    title: 'AI/ML Frameworks',
    skills: [
      { name: 'Scikit-learn', emoji: '🔬', level: 60 },
      { name: 'XGBoost', emoji: '🌳', level: 50 },
      { name: 'Gemini API', emoji: '✨', level: 55 },
      { name: 'RAG & Embeddings', emoji: '🧠', level: 45 },
    ],
  },
  {
    title: 'Data & Visualization',
    skills: [
      { name: 'Pandas & NumPy', emoji: '🐼', level: 65 },
      { name: 'Matplotlib & Seaborn', emoji: '📊', level: 60 },
      { name: 'Tableau', emoji: '📈', level: 65 },
      { name: 'Power BI', emoji: '💡', level: 60 },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub', emoji: '🌱', level: 65 },
      { name: 'React & Next.js', emoji: '⚛️', level: 50 },
      { name: 'Streamlit', emoji: '🎈', level: 55 },
      { name: 'MongoDB', emoji: '🍃', level: 40 },
    ],
  },
]

// The ids match the id of each section on the page.
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
