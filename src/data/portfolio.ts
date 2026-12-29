export type PortfolioVariant = "abroad" | "india";

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  stack: string[];
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  category:
    | "Distributed Systems"
    | "Reactive Architecture"
    | "AI / RAG"
    | "Agentic AI";
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

const sharedData = {
  name: "Nithish Anand B",
  shortName: "nithish.dev",
  role: "Backend Software Engineer",
  tagline: "Python · FastAPI · Java 21 · Spring Boot · Kafka · Kubernetes",
  email: "Nithishineu@gmail.com",
  phone: "+91 6382504073",
  github: "https://github.com/codewithnithish",
  linkedin: "https://www.linkedin.com/in/nithishanand/",
  resumePath: "/resume.pdf",
  metrics: [
    {
      value: "80%",
      label: "Latency Reduction",
      detail: "Cut critical service operation from 10m to 2m",
    },
    {
      value: "0",
      label: "Reported Defects",
      detail: "Browser-based remote scale access solution",
    },
    {
      value: "90%",
      label: "Test Coverage",
      detail: "Enforced under SonarQube quality gates",
    },
    {
      value: "6×",
      label: "Faster Migration",
      detail: "Automated legacy data onboarding (30m → 5m)",
    },
  ] satisfies Metric[],
  experience: [
    {
      company: "Mettler Toledo International, Inc",
      role: "Software Engineer",
      period: "Feb 2024 – Present",
      stack: [
        "Java",
        "Spring Boot",
        "GraphQL",
        "Kafka",
        "Microservices",
        "Kubernetes",
        "Azure AKS",
      ],
      highlights: [
        "Researched and built a secure browser-based remote access solution for retail weighing scales, delivered with zero reported defects.",
        "Built REST APIs and Kafka-based event-driven microservices for reliable data transmission between retail scales and the FreshX web platform.",
        "Created a one-click migration tool using Claude Code to move legacy software data into FreshX, replacing a 3–5 step manual process and cutting business team effort from 30 minutes to 5.",
        "Reduced a critical service operation from 10 minutes to 2 (80% improvement) by profiling logs, tracing system behaviour, and resolving timeout and configuration bottlenecks.",
        "Maintained 90% test coverage and enforced SonarQube quality gates, reducing rework by 15% through code reviews and automated testing (JUnit, Mockito) in Azure DevOps.",
      ],
    },
    {
      company: "SpotKnack Tech Community",
      role: "Mentor",
      period: "Jul 2026 – Present",
      stack: ["Core Java", "Spring Boot", "REST API", "Clean Code"],
      highlights: [
        "Taught Java, object-oriented programming, and REST API design to college students through hands-on exercises and actionable code reviews.",
        "Mentored 7 students with no prior Java background to build and deploy a working REST application.",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: "FreshX",
      subtitle: "Retail Device Management & OTA Platform",
      category: "Distributed Systems",
      description:
        "Web platform for remote software updates, telemetry, and item data distribution across distributed retail devices.",
      highlights: [
        "Designed REST APIs with a Swagger/OpenAPI design-first approach for clear backend/frontend contracts.",
        "Built Spring Boot microservices with Kafka event-driven architecture and optimized request flows.",
        "Developed a WebSocket-based remote connection solution for accessing retail devices directly from the browser.",
        "Evaluated SeaweedFS distributed object storage as a scalable storage backend for device artifacts.",
      ],
      tech: [
        "Java 21",
        "Spring Boot",
        "Kafka",
        "WebSocket",
        "OpenAPI",
        "SeaweedFS",
        "Azure AKS",
      ],
    },
    {
      title: "Store Agent",
      subtitle: "Local Reactive Instruction-Processing Agent",
      category: "Reactive Architecture",
      description:
        "Lightweight edge agent that receives instructions from FreshX, executes tasks locally, and streams responses back.",
      highlights: [
        "Architected a plugin-driven execution model for extensible device and store-level operations.",
        "Implemented non-blocking reactive processing paired with event-driven messaging for resilient local-to-cloud sync.",
      ],
      tech: [
        "Java",
        "Reactive Programming",
        "Event-Driven",
        "Plugin Architecture",
        "Microservices",
      ],
    },
    {
      title: "RAG Chatbot",
      subtitle: "Local Document Q&A with Spring AI & Ollama",
      category: "AI / RAG",
      description:
        "Privacy-first Retrieval-Augmented Generation chatbot running local LLMs to answer questions grounded in custom documents.",
      highlights: [
        "Implemented end-to-end document ingestion, chunking, vector embeddings, and semantic retrieval.",
        "Integrated Spring AI with local Ollama models for context-aware, low-latency response generation.",
      ],
      tech: ["Spring AI", "Ollama", "RAG", "Java", "Embeddings", "Vector Search"],
    },
    {
      title: "NATSRadar",
      subtitle: "NATS Messaging Radar · Built with Agentic AI",
      category: "Agentic AI",
      description:
        "NATS messaging observability and radar tool engineered with Agentic AI workflows.",
      highlights: [
        "Built with Agentic AI to streamline development, analysis, and operational workflows.",
        "Focused on NATS messaging visibility and real-time event-driven system inspection.",
      ],
      tech: ["NATS", "Agentic AI", "Event-Driven", "Observability"],
      githubUrl: "https://github.com/codewithnithish/NATSRadar",
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      category: "Languages & Frameworks",
      items: [
        "Python",
        "FastAPI",
        "Java 21",
        "Spring Boot 4",
        "REST APIs",
        "GraphQL",
        "WebSocket",
        "Reactive Programming",
        "Microservices",
      ],
    },
    {
      category: "Messaging & Data",
      items: [
        "Apache Kafka",
        "MongoDB",
        "Redis",
        "SeaweedFS",
        "MinIO (Object Storage)",
      ],
    },
    {
      category: "Cloud, DevOps & Quality",
      items: [
        "Azure AKS",
        "Kubernetes",
        "Docker",
        "Azure DevOps",
        "SonarQube",
        "Consul",
        "Keycloak (JWT)",
        "JUnit",
        "Mockito",
      ],
    },
    {
      category: "AI & Modern Engineering",
      items: [
        "RAG Architecture",
        "Spring AI",
        "Ollama",
        "Claude Code",
        "AI-Assisted Engineering",
      ],
    },
  ] satisfies SkillGroup[],
  education: {
    institution: "Sri Krishna College of Technology, Coimbatore, India",
    degree: "Bachelor of Technology in Information Technology",
    period: "Aug 2020 – Apr 2024",
    cgpa: "8.73 / 10",
  },
};

export function getPortfolioData(variant: PortfolioVariant) {
  if (variant === "india") {
    return {
      ...sharedData,
      variant,
      statusBanner: "OPEN TO ROLES IN INDIA // ONSITE · HYBRID · REMOTE",
      location: "Coimbatore, India (Open to Bengaluru, Chennai, Hyderabad & Remote)",
      summary:
        "Backend Software Engineer with nearly 3 years of experience building event-driven Java and Spring Boot microservices on Kafka and Azure AKS for FreshX, a SaaS platform managing retail devices. Delivered an 80% latency reduction on critical services, 90% SonarQube test coverage, and practical RAG applications with Spring AI & Ollama.",
      contactHeadline:
        "Open to Backend Engineer roles across India.",
      contactDescription:
        "Available for Backend Software Engineer and Distributed Systems roles across India (Bengaluru, Chennai, Hyderabad, Coimbatore, or Remote). Reach out via email, phone, or the links below.",
      terminalTarget: "India (Bengaluru / Chennai / Hyderabad / Remote)",
      ielts: null as { title: string; score: string; year: string } | null,
    };
  }

  return {
    ...sharedData,
    variant,
    statusBanner: "OPEN TO EU & ABROAD RELOCATION // VISA SPONSORSHIP",
    location: "Coimbatore, India → Relocating to Europe",
    summary:
      "Backend Software Engineer with nearly 3 years of experience building event-driven Java and Spring Boot microservices on Kafka and Azure AKS for FreshX, a SaaS platform that manages retail devices. Cut a critical service operation by 80%, delivered zero-defect remote browser access, and maintain 90% SonarQube test coverage. Ready to relocate to the EU with visa sponsorship.",
    contactHeadline:
      "Relocating to Europe — let's build resilient backend systems.",
    contactDescription:
      "Open to Backend Software Engineer roles in the EU and abroad with visa sponsorship. Reach out directly via email, phone, or connect on GitHub and LinkedIn.",
    terminalTarget: "EU / International (Visa Sponsorship)",
    ielts: {
      title: "IELTS English Proficiency",
      score: "Band 7.0",
      year: "2026",
    } as { title: string; score: string; year: string } | null,
  };
}

export const portfolioData = getPortfolioData("abroad");
