import "dotenv/config";
import * as bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "admin12345";

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Vue.js",
      "Nuxt.js",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Sass",
      "Responsive Web Design",
    ],
  },
  {
    label: "State Management & Routing",
    skills: ["Vuex", "Pinia", "Vue Router", "Redux", "React Router"],
  },
  {
    label: "UI & Styling",
    skills: ["Tailwind CSS", "Vuetify", "Bootstrap", "Material UI", "Quasar", "Figma"],
  },
  {
    label: "Backend & Data",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Java",
      "Spring Boot",
      "REST APIs",
      "PostgreSQL",
      "Oracle (DBA)",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "Sequelize",
    ],
  },
  {
    label: "Additional",
    skills: [
      "Drupal",
      "jQuery",
      "Web Performance Optimization",
      "Cross-Browser Development",
    ],
  },
];

const experience = [
  {
    company: "SAMI Advanced Electronics",
    role: "Senior Software Engineer",
    location: "Saudi Arabia",
    startDate: "2024-08-01",
    endDate: null,
    current: true,
    summary:
      "Worked on the Vue.js frontend and Java Spring Boot backend for Wathiq initiatives, plus a weather-forecasting tool rebuilt with the team.",
    bullets: [
      "Contributed to frontend features and web applications using Vue.js and Vuex, working alongside the Java Spring Boot backend team on Wathiq initiatives.",
      "Worked with the team to rebuild the company weather-forecasting tool from scratch. The original was client-side only and stored data in localStorage; the new version uses Next.js, Node.js and PostgreSQL, with an external API for weather data.",
      "Contributed to redesigning the interface and building an onboarding flow: each project admin sets up its configuration, then creates users and the reports they need.",
      "Worked with the team to build flexible weather reports (rain, trends, temperature, clouds) that users can hide or show, and view by days, hours or custom time ranges.",
      "Joined the Mawqfi smart parking team for about a month, then moved to the Wathiq project, which uses Vue.js and Vuetify.",
      "Worked with product, backend and design teams through implementation, testing, troubleshooting and production support.",
    ],
    stack: ["Vue.js", "Vuex", "Java", "Spring Boot"],
    domains: ["Government", "Transportation & operations"],
  },
  {
    company: "Foodics",
    role: "Software Engineer — Frontend",
    location: "Saudi Arabia",
    startDate: "2023-08-01",
    endDate: "2024-08-01",
    current: false,
    summary: "Foodics Pay features, including Pay at Table and the Customer Portal.",
    bullets: [
      "Worked on many parts of Foodics Pay, including Pay at Table, which the team shipped two days before Saudi National Day.",
      "Helped build the Customer Portal with my team, where users manage their branches and the payment methods available at each branch.",
      "Contributed to responsive interfaces and integrated frontend workflows with backend services, working with cross-functional teams to release production features.",
    ],
    stack: ["Vue.js", "Tailwind CSS"],
    domains: ["Fintech & payments"],
  },
  {
    company: "2P (Perfect Presentation)",
    role: "Senior Frontend Developer",
    location: "Saudi Arabia",
    startDate: "2022-10-01",
    endDate: "2023-08-01",
    current: false,
    summary: "More than six web applications for the Saudi Ministry of Justice.",
    bullets: [
      "Contributed to more than six web applications for Saudi Ministry of Justice services, including judicial representation, international cooperation and legal compliance.",
      "Worked in Vue.js, with one project using Nuxt.",
      "Helped translate business needs into responsive interfaces and reusable frontend functionality.",
    ],
    stack: ["Vue.js", "Nuxt"],
    domains: ["Government"],
  },
  {
    company: "Kion-eg",
    role: "Senior Frontend Developer (concurrent with TransIT)",
    location: "Egypt",
    startDate: "2022-04-01",
    endDate: "2022-09-01",
    current: false,
    summary:
      "Healthcare platform: online doctor sessions, booking, e-learning, e-commerce.",
    bullets: [
      "Contributed to frontend functionality for a healthcare platform supporting online doctor sessions, appointment booking, e-learning, and e-commerce.",
      "Worked with the team to integrate user journeys with secure payment capabilities through the National Bank of Egypt.",
    ],
    stack: ["Vue.js", "Vuetify"],
    domains: ["Healthcare"],
  },
  {
    company: "Amack",
    role: "Senior Frontend Developer (concurrent with TransIT)",
    location: "Egypt",
    startDate: "2021-11-01",
    endDate: "2022-07-01",
    current: false,
    summary: "Diving platform connecting users with diving centers and instructors.",
    bullets: [
      "Contributed to features for a diving platform connecting users with diving centers and instructors.",
      "Helped support booking workflows, learning resources, and discovery of diving and scuba-diving experiences.",
    ],
    stack: ["Vue.js", "Vuetify"],
    domains: ["Consumer platforms"],
  },
  {
    company: "TransIT",
    role: "Operations Engineer & Oracle DBA",
    location: "Egypt",
    startDate: "2017-10-01",
    endDate: "2022-10-01",
    current: false,
    summary:
      "Operations and Oracle database administration for a railway reservation system, 2017–2022. Concurrent with Kion-eg, Amack and iHorizons.",
    bullets: [
      "Operated and supported the railway reservation system as part of the operations team.",
      "Managed Oracle databases, including monitoring and routine database operations.",
      "Handled incidents, monitoring and releases as part of the operations team.",
    ],
    stack: ["Oracle Database", "Linux", "Railway reservation system operations"],
    domains: ["Transportation & operations"],
  },
  {
    company: "iHorizons",
    role: "Frontend Developer (concurrent with TransIT)",
    location: "Egypt",
    startDate: "2019-08-01",
    endDate: "2019-11-01",
    current: false,
    summary: "Worked with the team to modernize a large news website.",
    bullets: [
      "Contributed to improving the appearance, functionality, and performance of a large news website.",
      "Helped deliver a more usable, attractive, and responsive experience for website visitors.",
    ],
    stack: ["Drupal", "jQuery", "Bootstrap"],
    domains: ["Media"],
  },
];

const caseStudies = [
  {
    title: "Weather Forecasting Platform — Rebuilt from Scratch",
    context: "SAMI Advanced Electronics, Saudi Arabia, 2024 to present. Internal company tool.",
    problem:
      "The existing tool was client-side only and kept its data in localStorage, so nothing was shared between users or projects and it could not be configured per project.",
    role:
      "Worked with the team to rebuild it from scratch: new Next.js, Node.js and PostgreSQL architecture, an external API for weather data, a redesigned interface and an admin onboarding flow.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "External weather API"],
    features: [
      "Onboarding: each project admin sets up configuration, then creates users and the reports they need.",
      "Flexible reports for rain, trends, temperature and clouds.",
      "Users can hide reports and view specific days, hours or time ranges.",
    ],
    impact: [],
    link: undefined,
  },
  {
    title: "Foodics Pay — Pay at Table",
    context: "Foodics, Saudi Arabia, 2023 to 2024. Fintech.",
    problem:
      "Pay at Table lets diners pay their bill from the table without waiting for staff, and gives restaurants faster table turnover.",
    role: "Contributed to the frontend as part of the Foodics team.",
    stack: ["Vue.js", "Tailwind CSS"],
    features: ["The team shipped it two days before Saudi National Day."],
    impact: [],
    link: undefined,
  },
  {
    title: "Foodics Customer Portal",
    context: "Foodics, Saudi Arabia, 2023 to 2024. Fintech.",
    problem: "Users needed one place to manage their branches and the payment methods offered at each branch.",
    role: "Helped build the portal with my team.",
    stack: ["Vue.js", "Tailwind CSS"],
    features: ["Manage branches.", "Manage the payment methods available at each branch."],
    impact: [],
    link: undefined,
  },
  {
    title: "Ministry of Justice Web Platforms",
    context: "2P (Perfect Presentation) for the Saudi Ministry of Justice, 2022 to 2023. Government.",
    problem: "Web platforms supporting public and internal justice services, built by the 2P team.",
    role: "Contributed to the Vue frontend across more than 6 projects.",
    stack: ["Vue.js", "Nuxt"],
    features: ["Judicial representation.", "International cooperation.", "Legal compliance."],
    impact: [],
    link: undefined,
  },
];

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Marketplace: a curated storefront for independent studios, with escrow-protected payments, OAuth sign-in, seller dashboards and a Prisma-backed catalogue on PostgreSQL.",
    techs: ["Next.js", "React", "NestJS", "Prisma", "PostgreSQL", "Passport", "Swagger"],
    imageUrl: "/projects/ecommerce.png",
    liveUrl: "https://ecommerce.islamabusleem.workers.dev",
    githubUrl: "https://github.com/islamAbuSleem/Ecommerce",
    featured: true,
  },
  {
    title: "Booking Platform",
    description:
      "The Gazette: a curated lodging platform with live availability, socket.io updates, Stripe payments and OAuth social login.",
    techs: ["Nuxt", "Vue", "NestJS", "Prisma", "Neon", "Socket.io", "Stripe", "Passport"],
    imageUrl: "/projects/booking.png",
    liveUrl: "https://booking.islamabusleem.workers.dev",
    githubUrl: "https://github.com/islamAbuSleem/Booking",
    featured: true,
  },
  {
    title: "Product Search & Mining",
    description:
      "A product intelligence platform that ingests catalogue data, mines it with AI agents and surfaces deals, merchant insights and product analytics.",
    techs: ["Next.js", "React", "TypeScript", "Sanity CMS", "AI SDK", "Clerk", "PostHog", "Tailwind CSS"],
    imageUrl: "/projects/product-search.png",
    liveUrl: "https://product-search.islamabusleem.workers.dev",
    githubUrl: "https://github.com/islamAbuSleem/product-search",
    featured: true,
  },
  {
    title: "Job Pilot",
    description:
      "An agentic job-search assistant that scrapes listings, matches them against a profile, and generates tailored CVs and application reports.",
    techs: ["Next.js", "React", "TypeScript", "OpenAI", "Browserbase Stagehand", "Recharts", "React-PDF", "Tailwind CSS"],
    imageUrl: "/projects/job-pilot.png",
    liveUrl: "https://job-pilot.islamabusleem.workers.dev",
    githubUrl: "https://github.com/islamAbuSleem/JobPilot",
    featured: true,
  },
];

async function main() {
  const user = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { name: "Islam Abusleem" },
    create: {
      email: ADMIN_EMAIL,
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
      name: "Islam Abusleem",
    },
  });

  if (!user.passwordHash || user.passwordHash === "$2b$10$placeholder") {
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10) },
    });
  }

  await prisma.caseStudy.deleteMany({ where: { userId: user.id } });
  await prisma.experience.deleteMany({ where: { userId: user.id } });
  await prisma.skill.deleteMany({ where: { userId: user.id } });
  await prisma.project.deleteMany({ where: { userId: user.id } });
  await prisma.about.deleteMany({ where: { userId: user.id } });

  await prisma.about.create({
    data: {
      userId: user.id,
      bio: "Senior Software Engineer with 8+ years of experience building scalable web applications, frontend platforms, and full-stack Node.js services and APIs across fintech, government, healthcare, transportation, e-commerce, and media. Skilled in Vue.js, React, JavaScript, TypeScript, Node.js, Express.js, NestJS, Java, Spring Boot, PostgreSQL, HTML, CSS, and responsive UI development. Experienced in delivering payment workflows, government service platforms, operational tools, and customer-facing products. Strong collaborator who translates business requirements into reliable, maintainable, and user-focused software.",
      title: "Senior Software Engineer",
      titleSecondary: "Frontend & Backend / Full-stack (Node.js)",
      availability: "Open to remote and relocation",
      domains: [
        "Fintech & payments",
        "Government services",
        "Healthcare",
        "Transportation & operations",
        "Consumer platforms",
        "Media",
      ],
      avatarUrl: null,
      resumeUrl: null,
    },
  });

  let skillOrder = 0;
  for (const group of skillGroups) {
    for (const name of group.skills) {
      await prisma.skill.create({
        data: {
          name,
          category: group.label,
          proficiency: null,
          order: skillOrder++,
          userId: user.id,
        },
      });
    }
  }

  for (const [index, entry] of experience.entries()) {
    await prisma.experience.create({
      data: {
        company: entry.company,
        role: entry.role,
        startDate: new Date(entry.startDate),
        endDate: entry.endDate ? new Date(entry.endDate) : null,
        current: entry.endDate === null,
        description: entry.bullets.join("\n"),
        summary: entry.summary,
        location: entry.location,
        bullets: entry.bullets,
        stack: entry.stack,
        domains: entry.domains,
        order: index,
        userId: user.id,
      },
    });
  }

  for (const [index, study] of caseStudies.entries()) {
    await prisma.caseStudy.create({
      data: {
        title: study.title,
        context: study.context,
        problem: study.problem,
        role: study.role,
        stack: study.stack,
        features: study.features,
        impact: study.impact,
        link: study.link ?? null,
        order: index,
        userId: user.id,
      },
    });
  }

  for (const [index, project] of projects.entries()) {
    await prisma.project.create({
      data: {
        title: project.title,
        description: project.description,
        imageUrl: project.imageUrl,
        techs: project.techs,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        featured: project.featured,
        order: index,
        userId: user.id,
      },
    });
  }

  console.log("Current portfolio content seeded successfully");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
