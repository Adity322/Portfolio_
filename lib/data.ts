export const profile = {
  name: "Aditya Kumar Singh",
  headline: "I build the backend and the interface of products people use every day.",
  intro:
    "Third-year Computer Science student and Full Stack Developer intern at Arinova Studio. I work in Next.js, TypeScript, Prisma and PostgreSQL, and I like owning a feature from database schema to deployed UI.",
  status: "Open to internships and entry-level roles",
  email: "singhaditya10311@gmail.com",
  github: "https://github.com/Adity322",
  linkedin: "https://www.linkedin.com/in/aditya-singh-a2400b33b",
  resume: "/resume.pdf",
};

export const experience = [
  {
    company: "Arinova Studio",
    title: "Full Stack Developer Intern",
    period: "Jun 2026 to Nov 2026",
    points: [
      "Built the entire backend of a B2B wholesale platform for admins, vendors and retailers, serving 2,000+ daily visitors, with role-based access, Minimum Order Quantity rules and category-based GST billing.",
      "Built a real-time team chat system with direct messages, channels, threads, notifications and typing indicators.",
      "Built a collaborative mind map on tldraw where several people edit together and see each other's names beside their cursors.",
      "Built skill-based engineer matching with Ollama in Tech Engi, along with its affiliation flow and promo codes.",
      "Secured the platform with JWT authentication, role-specific API guards and Redis rate limiting on login and registration.",
      //"Used AI coding assistants (Claude Code, Cursor) to understand, debug and extend existing code faster.",
    ],
  },
  {
    company: "3Skill",
    title: "Full Stack Developer Intern",
    period: "Jan 2026 to Mar 2026",
    points: [
      "Owned the full lifecycle of MERN applications, deployed on Render and Vercel through GitHub CI/CD with zero rollbacks.",
      "Cut API response time by about 20% by removing redundant database round-trips and adding JWT authentication.",
      "Reduced MongoDB query load by about 15% by tuning Mongoose indexes on high-traffic collections.",
    ],
  },
];

export const skills = [
  { group: "Languages", blurb: "The building blocks of software", items: ["JavaScript", "TypeScript", "Python", "C++"] },
  { group: "Frontend", blurb: "Interfaces that feel fast and clear", items: ["Html", "Css", "React", "Next.js", "Tailwind CSS"] },
  { group: "Backend", blurb: "APIs, authentication and real-time", items: ["Node.js", "Express", "REST API design", "JWT", "Socket.IO", "WebSockets"] },
  { group: "Data", blurb: "Schemas, queries and caching", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  { group: "Tooling", blurb: "Shipping and working efficiently", items: ["Git", "Docker", "Vercel", "Render", "Postman",] },
];

//export const exploring = ["LLM-powered features", "AI agents", "Workflow automation"];
