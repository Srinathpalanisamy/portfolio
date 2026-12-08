
export const personalInfo = {
  name: "Srinath P",
  firstName: "Srinath",
  lastName: "P",
  role: "Software Developer",
  location: "Tiruppur, Tamil Nadu, India",

  email: "srinathpalanisamy22@gmail.com",

  github: "https://github.com/Srinathpalanisamy",
  linkedin: "https://linkedin.com/in/srinathpalanisamy",

  resume: `${import.meta.env.BASE_URL}resume.pdf`,

  availability: "Available for opportunities",

  introduction:
    "I build web applications and enjoy exploring new technologies, from responsive frontend designs to backend APIs and database integration.",
  about:
    "I am a software developer with a background in Electronics and Communication Engineering. I enjoy building useful applications, exploring new technologies, and solving practical engineering challenges.",

  interests: [
    "Web Development",
    "Backend Systems",
    "Software Development",
  ],
};

export const education = [
  {
    degree: "B.E. Electronics and Communication Engineering",
    institution: "Dr. N.G.P. Institute of Technology",
    duration: "2022 – 2026",
  },
];

export const skills = {
  programmingLanguages: [
    "Java",
    "C",
    "Python",
    "JavaScript",
  ],

  frontend: [
    "HTML",
    "CSS",
    "React.js",
    "Tailwind CSS",
  ],

  backend: [
    "Node.js",
    "Express.js",
  ],

  database: [
    "MySQL",
  ],

  tools: [
    "Git",
    "GitHub",
    "VS Code",
    "IntelliJ IDEA",
  ],

};

export const projects = [
{
  id: 1,
  title: "Full-Stack E-Commerce Platform",
  category: "Full Stack Development",
  description:
    "Developed a complete e-commerce platform with frontend, backend, and MySQL database integration. Implemented user authentication, add-to-cart functionality, and order management. Ensured cart items persist after logout and are automatically restored upon login.",
  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
  ],
  github: "https://github.com/Srinathpalanisamy/E-Commerce",

},
  {
    id: 2,
    title: "Four in a Row — Real Time Multiplayer Game",
    category: "Web Game · Multiplayer",
    description:
      "A responsive Connect Four game with single-device and real-time online multiplayer modes. Players can create or join rooms and compete on an interactive board. The frontend and multiplayer backend run on Cloudflare Workers, with Durable Objects coordinating game rooms and synchronized play.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Cloudflare Workers",
      "Durable Objects",
      "GitHub",
    ],
    github: "https://github.com/Srinathpalanisamy/four-in-a-row-connect4",
    demo: "https://four-in-a-row-connect.srinathpalanisamy22.workers.dev/",
  },
  {
    id: 3,
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    description:
      "A responsive portfolio built with React and Vite to present my projects, skills, education, and experience. Includes a mobile-friendly navigation menu, accessible controls, and a resume download.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
  },
];


export const experience = [
 {
  id: 1,
  organization: "Nubiznez Private Limited, Coimbatore",
  role: "Software Development Intern",
  duration: "February 2026",
  description:
    "Developed responsive user interfaces using React.js, built backend services and APIs, and integrated them with frontend applications using modern web technologies. Gained hands-on experience with Git for version control and collaborative software development.",
  technologies: [
    "React.js",
    "JavaScript",
    "REST APIs",
    "Git",
    "HTML",
    "CSS",
  ],
},
  {
    id: 2,
    organization: "NSIC, Chennai",
    role: "AI Software Development Intern",
    duration: "March 2024",
    description:
      "Built a Python framework on Raspberry Pi for an AI-enabled aerial vehicle, integrating sensor data, onboard processing, and control logic for real-time decision-making.",
    technologies: ["Python", "Raspberry Pi", "AI", "Sensor Integration"],
  },
];
