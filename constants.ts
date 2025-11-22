import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Sanjay Kumar Aachla",
  role: "Full-Stack Developer & Security Enthusiast",
  contact: {
    phone: "+91-9302183713",
    email: "sanjaya.dd22.cs@nitp.ac.in",
    location: "Patna, India"
  },
  summary: "Highly motivated and detail-oriented Computer Science student at NIT Patna, specializing in Full-Stack Development and Cyber Security. Proficient in developing web applications and AI-powered solutions, with hands-on experience in technologies like Next.js, React, Python, and MySQL. Eager to contribute technical skills and a strong collaborative spirit to innovative projects.",
  education: [
    {
      degree: "B.Tech. + M.Tech CSE",
      institution: "National Institute of Technology, Patna",
      score: "CGPA: 7.08",
      year: "2027"
    },
    {
      degree: "Senior Secondary",
      institution: "Govt Prayas Boy’s Residential School, Raipur",
      score: "87.3%",
      year: "2022"
    },
    {
      degree: "High School",
      institution: "Govt Prayas Boy’s Residential School, Raipur",
      score: "92%",
      year: "2020"
    }
  ],
  projects: [
    {
      title: "Road Damage Detection Model",
      period: "January 2025 - Current",
      techStack: ["YOLOv8", "Python", "OpenCV", "Flask", "Google Colab"],
      description: [
        "Developed a real-time road damage detection model using YOLOv8 to automatically identify and classify potholes and cracks.",
        "Implemented data collection, preprocessing, and augmentation strategies to improve model robustness.",
        "Achieved high precision and mAP by optimizing hyperparameters.",
        "Deployed via a Flask-based web app allowing image uploads for immediate damage predictions."
      ]
    },
    {
      title: "AI-Powered Custom Quiz Application",
      period: "February 2025 - March 2025",
      techStack: ["Next.js", "React", "Tailwind CSS", "Google Gemini API", "MongoDB"],
      description: [
        "Developed a full-stack Next.js application for creating custom AI-powered quizzes.",
        "Implemented advanced customization: topic selection, difficulty levels, timing, and scoring.",
        "Built a dashboard for managing quiz history and analyzing attempts.",
        "Integrated Google Gemini API for dynamic question generation and AI-powered explanations."
      ]
    },
    {
      title: "Custom Content Management System",
      period: "November 2024 - December 2024",
      techStack: ["HTML", "CSS", "JavaScript", "MySQL"],
      description: [
        "Built a CMS to manage and publish blog content with a user-friendly interface.",
        "Created features for content creation, editing, and deletion with a custom dashboard.",
        "Implemented user roles, media management, and responsive design."
      ]
    }
  ],
  skills: [
    {
      category: "Programming",
      items: ["Java", "Python", "JavaScript", "TypeScript"]
    },
    {
      category: "Web Development",
      items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Flask"]
    },
    {
      category: "Database & Cloud",
      items: ["MySQL", "MongoDB", "Google Colab"]
    },
    {
      category: "Tools & Core",
      items: ["Git/GitHub", "VS Code", "DBMS", "DSA", "OOPS", "Computer Networks"]
    }
  ],
  socials: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/sanjay-aachla-nitp",
      icon: "linkedin"
    },
    {
      platform: "GitHub",
      url: "https://github.com/SanjayK-2005",
      icon: "github"
    }
  ]
};

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#bento' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
