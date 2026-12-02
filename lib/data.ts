import portfolioImg from "@/public/portfolio.jpg";
import todoimg from "@/public/todo.jpg";
import todomobileimg from "@/public/todomobile.jpg";
import hhImg from "@/public/hh.jpg";
import chatappImg from "@/public/myapp.jpg";
import carigroImg from "@/public/carigro.jpg";
import rblImg from "@/public/rbl.png";
import covidImg from "@/public/CovidTracker.png";

export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Credentials", hash: "#credentials" },
  { name: "Contact", hash: "#contact" },
] as const;

export const impactData = [
  { value: "AWS + Azure", label: "Cloud platforms" },
  { value: "Terraform", label: "Infrastructure as Code" },
  { value: "Software Engineering", label: "Applications & platform tooling" },
  { value: "MBA + AWS CCP", label: "Business & cloud" },
] as const;

export const skillGroups = [
  {
    title: "Cloud & AWS",
    skills: ["AWS", "Azure", "ECS/Fargate", "EC2", "RDS", "S3", "Lambda", "IAM", "Route 53", "CloudWatch", "VPC", "WAF"],
  },
  {
    title: "DevOps & IaC",
    skills: ["Terraform", "Terragrunt", "CloudFormation", "GitHub Actions", "CI/CD", "Docker", "Kubernetes", "Jenkins", "Ansible"],
  },
  {
    title: "Software Engineering",
    skills: ["TypeScript", "JavaScript", "Python", "Node.js", "React", "Next.js", "Flutter", "SQL", "Flask", "Svelte"],
  },
  {
    title: "Security & Reliability",
    skills: ["DevSecOps", "IAM", "Encryption", "Monitoring", "Root-cause analysis", "Resilience testing", "OAuth", "JWT"],
  },
  {
    title: "Data",
    skills: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Database optimization", "Data analysis"],
  },
  {
    title: "Leadership",
    skills: ["Technical leadership", "Agile / Scrum", "Stakeholder management", "Mentoring", "Delivery planning", "Architecture"],
  },
] as const;

export const experiencesData = [
  {
    role: "DevOps Engineer",
    company: "Republic Bank Limited",
    location: "Trinidad & Tobago",
    date: "Nov 2024 - Present",
    description: "Designing and supporting enterprise AWS and Azure platforms with a focus on availability, security, scalability and operational readiness.",
    highlights: ["Terraform / Terragrunt + GitHub Actions", "ECS/Fargate, EC2, RDS, S3, Lambda, IAM, Route 53, CloudWatch, WAF", "Cloud governance, resilience testing, release readiness and DevSecOps"],
  },
  {
    role: "Engineering Manager",
    company: "RoseDev Solutions",
    location: "Part-Time · Trinidad & Tobago",
    date: "Mar 2025 - Present",
    description: "Leading cross-functional engineering delivery across architecture, CI/CD, code review, Agile practices and technical planning.",
    highlights: ["Technical roadmaps and stakeholder priorities", "Mentoring and engineering quality", "Scalability and performance"],
  },
  {
    role: "Software Engineer & DevOps Engineer",
    company: "Cenedex Software Solutions",
    location: "Part-Time · Trinidad & Tobago",
    date: "Sep 2024 - Aug 2025",
    description: "Built and supported cloud-based applications while improving deployment automation and delivery practices.",
    highlights: ["Cloud application delivery", "CI/CD automation", "Software engineering + DevOps"],
  },
  {
    role: "Senior Software Engineer",
    company: "RoseDev Solutions",
    location: "Part-Time · Trinidad & Tobago",
    date: "Aug 2023 - Feb 2025",
    description: "Led development of scalable full-stack solutions and provided technical guidance to junior engineers.",
    highlights: ["JavaScript, Node.js, React, SQL", "Architecture and query optimization", "Code review and engineering practices"],
  },
  {
    role: "Systems Analyst",
    company: "Republic Bank Limited",
    location: "Trincity, Trinidad & Tobago",
    date: "May 2023 - Nov 2024",
    description: "Improved enterprise systems through requirements analysis, database optimization, automation, API integration and production troubleshooting.",
    highlights: ["Production support", "Business + technical stakeholder alignment", "Automation and integration"],
  },
  {
    role: "Programmer",
    company: "Republic Bank Limited",
    location: "Trincity, Trinidad & Tobago",
    date: "Nov 2023 - May 2024",
    description: "Developed and maintained internal banking applications, supported mission-critical systems and assisted with deployments and upgrades.",
    highlights: ["Legacy application support", "Software delivery", "Production systems"],
  },
] as const;

export const credentialsData = [
  {
    type: "Degree",
    title: "Master of Business Administration (MBA), General",
    issuer: "University of Bedfordshire (UoB), United Kingdom",
    date: "Oct 2026",
    note: "Applied Project: Improving Operational Ownership and Resource Accountability in Cloud-Enabled Projects.",
  },
  {
    type: "Certification",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Sep 2026",
    note: "Foundational AWS cloud knowledge across services, security, architecture, pricing and support.",
  },
  {
    type: "Degree",
    title: "BSc Computer Science (Special), First Class Honours",
    issuer: "The University of the West Indies, St. Augustine",
    date: "Jul 2023",
    note: "Dean's List (2021) · Top 10% of class · National Bursary Winner · Student Representative.",
  },
] as const;

export const projectsData = [
  {
    title: "Personal Portfolio",
    description: "My evolving personal platform for presenting software, cloud and DevOps work through a polished interactive experience.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    imageUrl: portfolioImg,
    git: "https://github.com/SatishLawrenceMaharaj/myportfolio",
    url: "https://satishmaharaj.vercel.app/",
    featured: true,
  },
  {
    title: "Hibiscus Health",
    description: "Web and mobile commerce experience delivered for a US health company, integrating modern frontend and external commerce services.",
    tags: ["React", "Next.js", "Shopify", "Flutter"],
    imageUrl: hhImg,
    git: "https://github.com/SatishLawrenceMaharaj",
    url: "https://hibiscushealth.com/",
    featured: true,
  },
  {
    title: "Republic Bank Employee Recognition System",
    description: "Internal platform created to support employee recognition campaigns and operational workflows.",
    tags: ["Flask", "Svelte", "MySQL", "Tailwind"],
    imageUrl: rblImg,
    git: "https://github.com/SatishLawrenceMaharaj",
    url: "https://github.com/SatishLawrenceMaharaj",
    featured: true,
  },
  {
    title: "Carigro",
    description: "Digital marketplace built for a St. Vincent company to support the trade of goods and services from local farmers.",
    tags: ["Flask", "Svelte", "PostgreSQL", "Tailwind"],
    imageUrl: carigroImg,
    git: "https://github.com/SatishLawrenceMaharaj/sveltekit",
    url: "https://carigro.vercel.app/",
    featured: false,
  },
  {
    title: "ToDo Platform",
    description: "Full-stack productivity application for organizing tasks and events with a clean, responsive interface.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Vercel"],
    imageUrl: todoimg,
    git: "https://github.com/SatishLawrenceMaharaj/todo",
    url: "https://todo-alpha-five.vercel.app/",
    featured: false,
  },
  {
    title: "ToDo Mobile",
    description: "Companion mobile productivity app built in Flutter for managing tasks on the go.",
    tags: ["Flutter", "Dart", "Mobile"],
    imageUrl: todomobileimg,
    git: "https://github.com/SatishLawrenceMaharaj/flutter-todo-app",
    url: "https://github.com/SatishLawrenceMaharaj/flutter-todo-app",
    featured: false,
  },
  {
    title: "ChatApp",
    description: "Authentication-enabled message board application built as a full-stack engineering project.",
    tags: ["Laravel", "PHP", "MySQL", "CSS"],
    imageUrl: chatappImg,
    git: "https://github.com/SatishLawrenceMaharaj/myapplication",
    url: "https://github.com/SatishLawrenceMaharaj/myapplication",
    featured: false,
  },
  {
    title: "Covid-19 Tracker",
    description: "Dashboard built to visualize and track pandemic statistics using a Flask/PostgreSQL stack.",
    tags: ["Flask", "PostgreSQL", "Data", "Heroku"],
    imageUrl: covidImg,
    git: "https://github.com/SatishLawrenceMaharaj/covid-19-tracker",
    url: "https://github.com/SatishLawrenceMaharaj/covid-19-tracker",
    featured: false,
  },
] as const;
