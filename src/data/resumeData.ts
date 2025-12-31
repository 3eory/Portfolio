import type { ResumeSection } from '../types/game';

export interface ResumeContent {
  title: string;
  icon: string;
  items: ContentItem[];
}

export interface ContentItem {
  heading?: string;
  subheading?: string;
  date?: string;
  location?: string;
  bullets?: string[];
  text?: string;
  skills?: string[];
}

export const resumeData: Record<ResumeSection, ResumeContent> = {
  personal: {
    title: 'ABOUT ME',
    icon: '👤',
    items: [
      {
        heading: 'About Me',
        text: 'Computer Science student at University of Maryland specializing in Machine Learning & Data Science. Passionate about AI, parallel computing, and building innovative software solutions.'
      }
    ]
  },
  contact: {
    title: 'CONTACT',
    icon: '📬',
    items: [
      {
        heading: 'Get In Touch',
        bullets: [
          '📞 (201) 419-1031',
          '📧 BillyGold1703@gmail.com',
          '🔗 linkedin.com/in/Billy-Goldd/',
          '💻 github.com/BillyGold'
        ]
      },
      {
        heading: 'Location',
        text: 'College Park, Maryland'
      }
    ]
  },
  skills: {
    title: 'TECHNICAL SKILLS',
    icon: '⚡',
    items: [
      {
        heading: 'Languages & Technologies',
        skills: [
          'Python', 'Java', 'C', 'C++', 'Git', 'Pandas', 'Linux/Unix',
          'OpenMP', 'MPI', 'CUDA', 'Ollama', 'MLFlow', 'LangChain',
          'RAGAS', 'PyTorch', 'Scikit-learn', 'ChromaDB', 'SQL',
          'React', 'AWS', 'Docker/Apptainer/Singularity'
        ]
      },
      {
        heading: 'Concepts',
        skills: [
          'Data Science', 'Machine Learning', 'Artificial Intelligence',
          'NLP', 'Parallel Computing', 'Batch Scripting', 'LLMs',
          'Optimization', 'MLOps', 'LLMOps', 'Embedding',
          'HPC Environments', 'Vector Databases', 'Prototyping',
          'Containerization'
        ]
      }
    ]
  },
  education: {
    title: 'EDUCATION',
    icon: '🎓',
    items: [
      {
        heading: 'University of Maryland',
        subheading: 'B.S. in Computer Science: Machine Learning & Data Science',
        date: 'Aug 2022 – May 2026',
        bullets: [
          'Minor in Entrepreneurship and Innovation',
          'Relevant Coursework: Object-Oriented Programming, Computer Systems, Discrete Structures, Programming Languages, Algorithms, Artificial Intelligence, Data Science, Computer Vision, Parallel Computing, Machine Learning, Natural Language Processing, Human-Computer Interaction, Web Application, Linear Algebra'
        ]
      }
    ]
  },
  experience: {
    title: 'EXPERIENCE',
    icon: '💼',
    items: [
      {
        heading: 'Parsons Corporation & Army Research Lab DSRC',
        subheading: 'Software Engineering & Data Science Intern',
        date: 'Jun 2025 – Aug 2025',
        location: 'Aberdeen Proving Ground, Maryland',
        bullets: [
          'Developed automated systems to test, evaluate, analyze, and optimize RAG pipelines for locally hosted LLMs',
          'Engineered Python-based workflows for large-scale hyperparameter sweeps in HPC environments',
          'Curated custom evaluation metrics within an LLM-as-a-Judge framework',
          'Integrated research and development into existing HPC workflows'
        ]
      },
      {
        heading: 'xZactly AI, LLC',
        subheading: 'Project Management Intern',
        date: 'Aug 2024 – Jan 2025',
        bullets: [
          'Facilitated client growth for AI startups by supporting financing and market entry strategies',
          'Conducted market research on AI and technology trends',
          'Coordinated with technical teams on AI/ML projects',
          'Managed multiple client projects ensuring timely milestone achievement'
        ]
      },
      {
        heading: 'Modix 3D',
        subheading: 'Software Development Intern',
        date: 'Jun 2024 – Aug 2024',
        bullets: [
          'Developed multi-gantry, multi-print-head algorithms, reducing print times by 33–50%',
          'Optimized workflows using Python, GCode, STL manipulation, and C-based slicers',
          'Designed and integrated hardware solutions with new software prototypes'
        ]
      },
      {
        heading: 'Pascack Hills High School',
        subheading: 'Teaching Assistant - Honors & AP Computer Science',
        date: 'Sep 2021 – Jun 2022',
        bullets: [
          'Supported over 20 students through individual tutoring and assignment grading',
          'Developed supplemental Java and Python coding exercises'
        ]
      }
    ]
  },
  projects: {
    title: 'PROJECTS',
    icon: '🚀',
    items: [
      {
        heading: 'Flick Forge',
        text: 'Developed a movie search engine using Node.js, MongoDB, Express, HTML/CSS, and API integrations for seamless user experience.'
      },
      {
        heading: 'Warlock',
        text: 'Designed and programmed a combat robot for National Havoc Robot League tournaments with the UMD Leatherbacks Robotics Team.'
      },
      {
        heading: 'Connect4 Champion',
        text: 'Applied game theory principles to analyze patterns and develop strategies, enabling tournament victories.'
      }
    ]
  },
  activities: {
    title: 'ACTIVITIES & INTERESTS',
    icon: '🎯',
    items: [
      {
        heading: 'Activities',
        skills: [
          'University of Maryland Club Lacrosse',
          'AEPi Fraternity',
          'UMD Bike Trip Leader'
        ]
      },
      {
        heading: 'Interests',
        skills: [
          'Guitar 🎸', 'Snowboarding 🏂', 'Lacrosse 🥍',
          'Mountain Biking 🚴', 'Lego Building 🧱',
          'Cooking 👨‍🍳', 'Formula 1 Racing 🏎️'
        ]
      }
    ]
  }
};

