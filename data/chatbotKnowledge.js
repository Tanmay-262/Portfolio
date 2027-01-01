import { siteConfig } from "./siteConfig";

export const quickPrompts = [
  "Walk me through Tanmay's journey",
  "Tell me about his internships",
  "What are his top AI projects?",
  "What is his tech stack?",
  "Certifications & achievements?",
  "How can I hire or contact him?",
];

export function generateChatbotReply(rawQuery) {
  const q = rawQuery.toLowerCase().trim();

  // Specific project deep-dives
  if (q.includes("phish")) {
    return {
      text: `**PhishXAI** is Tanmay's Explainable AI phishing URL detection system:\n\n• Extracts **19 lexical URL features** offline (without visiting target URLs).\n• Evaluates Logistic Regression, Random Forest, and XGBoost models.\n• Uses **SHAP** explanations inside an interactive **Streamlit** dashboard.`,
      actions: [
        { label: "Live Demo", href: "https://phishxai.streamlit.app/", external: true },
        { label: "Case Study", href: "/projects/phishxai" },
      ],
    };
  }

  if (q.includes("joveo") || q.includes("scouter") || q.includes("talent")) {
    return {
      text: `**Joveo – Talent Market Scout Agent** is an assessment/prototype LangGraph agent:\n\n• Integrates the **Adzuna API** with rate-limit/error handling and job listing deduplication.\n• Performs salary, hiring demand, and skills analysis in Python.`,
      actions: [{ label: "Case Study", href: "/projects/joveo-talent-scout" }],
    };
  }

  if (q.includes("meridian")) {
    return {
      text: `**Meridian AI** is Tanmay's flagship personal AI workspace:\n\n• **Agentic Core:** Built a LangGraph-based agent for tool invocation, memory retrieval, and long-term user profiling.\n• **Semantic RAG:** Implemented a local RAG pipeline for PDF/DOCX ingestion using recursive chunking, PyTorch embeddings, and Qdrant vector search.\n• **Infrastructure:** Full-stack Next.js + TypeScript frontend, FastAPI + Python backend, PostgreSQL, Redis, Dockerized multi-service setup, and GitHub Actions CI with Pytest.`,
      actions: [{ label: "View Projects", href: "#projects" }],
    };
  }

  if (q.includes("astracv") || q.includes("ats")) {
    return {
      text: `**AstraCV** is an AI-powered resume analysis & ATS optimization platform:\n\n• Extracts resume content from PDF/DOCX files.\n• Evaluates resumes against target job descriptions using the **Gemini API**.\n• Provides ATS insights, resume scoring, skill-gap analysis, and actionable career recommendations.\n• **Stack:** React, Python, Flask, Gemini API.`,
      actions: [{ label: "AstraCV GitHub", href: "https://github.com/Tanmay-262/AstraCV", external: true }],
    };
  }

  if (q.includes("bolledger") || q.includes("kirana") || q.includes("voice")) {
    return {
      text: `**BolLedger** is a Hindi/Hinglish voice ledger built for kirana shops:\n\n• Asks for user confirmation on ambiguous voice entries.\n• Uses AI strictly for intent extraction while a **deterministic integer-paise engine** computes every balance accurately—eliminating LLM arithmetic errors.\n• **Stack:** Python, Scikit-learn, Pandas, Flask.`,
      actions: [{ label: "View Projects", href: "#projects" }],
    };
  }

  // Specific internship deep-dives
  if (q.includes("kraftstack")) {
    return {
      text: `**AI ML Research & Development Intern @ Kraftstack Technologies** (Sept 2026 – Dec 2026):\n\n• Contributed to the design and development of an **AI agent for system-level task automation** as part of Kraftstack's AI/ML team (specific project details are under NDA).`,
      actions: [{ label: "View Timeline", href: "#experience" }],
    };
  }

  if (q.includes("flyrank")) {
    return {
      text: `**Machine Learning Intern @ FlyrankAI** (July 2026 – Aug 2026):\n\n• Framed a business problem to identify and prioritize SEO/content opportunities into measurable ML objectives.\n• Performed EDA and feature analysis, then built & evaluated **Decision Tree** and ranking-based models using **Precision@50**.\n• Conducted error analysis and documented experiments in structured ML notebooks.`,
      actions: [{ label: "View Timeline", href: "#experience" }],
    };
  }

  if (q.includes("edunet") || q.includes("ibm") || q.includes("salary")) {
    return {
      text: `**AI & ML Intern @ Edunet Foundation – IBM SkillsBuild (AICTE)** (June 2025 – July 2025):\n\n• Built an employee salary prediction model using regression techniques, EDA, and feature engineering with Python, Pandas, NumPy, and Scikit-learn.\n• Deployed an interactive web interface via Flask/Streamlit achieving **85% performance** on the evaluated dataset.`,
      actions: [{ label: "View Timeline", href: "#experience" }],
    };
  }

  // Journey / Story / Who is Tanmay
  if (
    q.includes("journey") ||
    q.includes("story") ||
    q.includes("who is") ||
    q.includes("about") ||
    q.includes("walk me") ||
    q.includes("background") ||
    q.includes("yourself")
  ) {
    return {
      text: `Here is **Tanmay Jain's** journey so far:\n\n1. **2023 – Foundation:** Started B.Tech in Computer Science & Engineering at **IILM University** (currently 7.68 CGPA).\n2. **2024 – Leadership & Innovation:** Won **1st place** at the IIC Business Plan Competition and became **Marketing & Sponsorship Lead** at GDG IILM University (leading Hack O'clock, Mosaic, and Ignite).\n3. **June–July 2025 – First AI/ML Internship:** Completed his AI & ML Internship at **Edunet Foundation (IBM SkillsBuild AICTE)**, deploying a regression model with 85% performance.\n4. **2025–2026 – Campus Impact:** Served as **ACM Treasurer** and **SCOP Team Member** coordinating campus placements.\n5. **July–Aug 2026 – Applied ML:** Joined **FlyrankAI** as an ML Intern working on ranking models and Precision@50 evaluation.\n6. **Sept–Dec 2026 – AI Agents R&D:** Worked at **Kraftstack Technologies** as an AI ML R&D Intern building system-level automation AI agents.\n7. **Now:** Building production LLM & RAG systems like **Meridian AI**, **AstraCV**, and **BolLedger** — and open to full-time roles & internships!`,
      actions: [
        { label: "View Experience", href: "#experience" },
        { label: "View Resume", href: siteConfig.resume, external: true },
      ],
    };
  }

  // Internships overview
  if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("company")) {
    return {
      text: `Tanmay has completed **3 AI/ML internships**:\n\n• **Kraftstack Technologies** (Sept – Dec 2026) — *AI ML R&D Intern*: Designed & developed an AI agent for system-level task automation (under NDA).\n• **FlyrankAI** (July – Aug 2026) — *Machine Learning Intern*: Built Decision Tree & ranking models evaluated with Precision@50 for SEO/content prioritization.\n• **Edunet Foundation – IBM SkillsBuild (AICTE)** (June – July 2025) — *AI & ML Intern*: Built and deployed a salary prediction regression model (85% performance) using Scikit-learn & Flask/Streamlit.`,
      actions: [{ label: "Jump to Experience", href: "#experience" }],
    };
  }

  // Projects overview
  if (q.includes("project") || q.includes("built") || q.includes("portfolio") || q.includes("work")) {
    return {
      text: `Tanmay's top projects showcase **LLMs, RAG, and Full-Stack AI**:\n\n• **Meridian AI:** Personal AI workspace with LangGraph agents, long-term memory, local semantic RAG (PyTorch + Qdrant), FastAPI, Next.js, Docker & GitHub Actions CI.\n• **AstraCV:** AI resume analyzer & ATS scoring platform powered by Gemini API, React, Python & Flask.\n• **BolLedger:** Hindi/Hinglish voice ledger for kirana stores combining AI intent extraction with a deterministic integer-paise engine.\n• Plus **Taxify**, **Meetlog**, and **NIDS using ML**.`,
      actions: [{ label: "Explore Projects", href: "#projects" }],
    };
  }

  // Skills & Tech Stack
  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("language") ||
    q.includes("tool") ||
    q.includes("rag") ||
    q.includes("llm") ||
    q.includes("python")
  ) {
    return {
      text: `Tanmay's technical stack spans the full AI & web engineering lifecycle:\n\n• **LLMs & Agents:** Prompt Engineering, Tool Calling, LangGraph, Agent Memory, RAG, Gemini API\n• **Retrieval:** Embeddings, Semantic Search, Qdrant, Chunking Strategies, Precision@K Evaluation\n• **Backend:** Python, FastAPI, Flask, Node.js, REST APIs, SQL, PostgreSQL, Redis\n• **ML & Data:** Scikit-learn, Pandas, NumPy, PyTorch\n• **Frontend & Languages:** React.js, Next.js, TypeScript, JavaScript, Java, C++\n• **DevOps:** Docker, GitHub Actions (CI), Pytest, Git, Linux`,
      actions: [{ label: "View Skills", href: "#skills" }],
    };
  }

  // Education
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("iilm") ||
    q.includes("cgpa") ||
    q.includes("gpa") ||
    q.includes("degree") ||
    q.includes("btech")
  ) {
    return {
      text: `Tanmay is pursuing a **B.Tech in Computer Science and Engineering** at **IILM University** (July 2023 – July 2027) with a **CGPA of 7.68/10**.`,
      actions: [{ label: "View Timeline", href: "#experience" }],
    };
  }

  // Certifications, Achievements & Extracurriculars
  if (
    q.includes("cert") ||
    q.includes("achieve") ||
    q.includes("extra") ||
    q.includes("award") ||
    q.includes("leader") ||
    q.includes("acm") ||
    q.includes("gdg") ||
    q.includes("scop") ||
    q.includes("anthropic") ||
    q.includes("claude")
  ) {
    return {
      text: `**Certifications & Highlights:**\n\n• **Claude 101** – Anthropic Academy (2026)\n• **Data Analytics Essentials** – Cisco Networking Academy (2026)\n• **C++ Programming** – Bodhitree IIT Bombay (2026)\n• **BCG Gen AI Job Simulation** – Forage (2026)\n• **AI/ML Internship Certification** – Edunet Foundation (IBM SkillsBuild – AICTE, 2025)\n\n**Leadership & Achievements:**\n• 1st Position – Business Plan Competition (IIC 2024, IILM University)\n• Treasurer – ACM & SCOP Team Member (2025–2026)\n• Marketing & Sponsorship Lead – GDG IILM & Marketing Head for Hack O'clock, Mosaic, Ignite.`,
      actions: [{ label: "View Certifications", href: "#certifications" }],
    };
  }

  // Contact / Hire / Resume
  if (
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("reach") ||
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("job") ||
    q.includes("available")
  ) {
    return {
      text: `Tanmay is **available for full-time roles, AI/ML engineering positions, and internships**!\n\n• **Email:** ${siteConfig.email}\n• **Phone:** ${siteConfig.phone}\n• **Location:** ${siteConfig.location} (${siteConfig.timezone})`,
      actions: [
        { label: "Open Resume", href: siteConfig.resume, external: true },
        { label: "Contact Form", href: "#contact" },
        { label: "Email Tanmay", href: `mailto:${siteConfig.email}`, external: true },
      ],
    };
  }

  // Greeting
  if (q === "hi" || q === "hello" || q === "hey" || q.startsWith("hi ") || q.startsWith("hello ")) {
    return {
      text: `Hey there! I'm Tanmay's portfolio assistant. I can walk you through his **entire journey**, explain projects like **Meridian AI**, **AstraCV**, and **BolLedger**, or share details on his **3 internships** and **tech stack**. What would you like to know?`,
      actions: [{ label: "Open Resume", href: siteConfig.resume, external: true }],
    };
  }

  // Smart fallback
  return {
    text: `I didn't catch an exact match for that, but I know everything about Tanmay's **journey**, **internships** (Kraftstack, FlyrankAI, Edunet), **projects** (Meridian AI, AstraCV, BolLedger), **skills**, **certifications**, and **contact info**.\n\nTry clicking one of the quick questions below or ask about a specific project or company!`,
    actions: [{ label: "Contact Tanmay", href: "#contact" }],
  };
}
