/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Certification, Skill, Project } from "../types";

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Google AI Professional Certificate (7-Course Track)",
    provider: "Google",
    year: 2026,
    id: "g-ai-prof",
    skills: ["Deep Learning", "Generative AI", "TensorFlow", "Model Optimization", "Computer Vision"]
  },
  {
    title: "Google AI Essentials",
    provider: "Google",
    year: 2026,
    id: "g-ai-ess",
    skills: ["Prompt Engineering", "AI Productivity", "Generative AI Tools", "Responsible AI"]
  },
  {
    title: "Google Prompting Essentials",
    provider: "Google",
    year: 2026,
    id: "g-prompt",
    skills: ["Few-Shot Prompting", "Chain-of-Thought", "Output Formatting", "Context Window Optimization"]
  },
  {
    title: "Gen AI Academy — Skill Badges (x2)",
    provider: "Google Cloud",
    year: 2026,
    id: "g-cloud-badges",
    skills: ["Vertex AI", "BigQuery ML", "Model Deployment", "Cloud Architecture"]
  },
  {
    title: "IBM Python for Data Science",
    provider: "IBM",
    year: 2026,
    id: "ibm-py",
    skills: ["Pandas", "NumPy", "Data Visualisation", "Statistical Analysis"]
  },
  {
    title: "IBM Deep Learning",
    provider: "IBM",
    year: 2026,
    id: "ibm-dl",
    skills: ["Keras", "Artificial Neural Networks", "Backpropagation", "Hyperparameter Tuning"]
  },
  {
    title: "IBM Granite Model for Software Development",
    provider: "IBM",
    year: 2025,
    id: "ibm-granite",
    skills: ["IBM Granite", "Code Generation", "Watsonx.ai", "Integration Pipelines"]
  },
  {
    title: "Neural Networks and Deep Learning",
    provider: "DeepLearning.AI",
    year: 2025,
    id: "dl-ai-nn",
    skills: ["Vectorization", "Activation Functions", "Gradient Descent", "L2 Regularisation"]
  },
  {
    title: "SQL to MongoDB: Document Model Transition",
    provider: "MongoDB University",
    year: 2025,
    id: "m-sql-mongo",
    skills: ["Schema Migration", "NoSQL Data Modelling", "JSON Schemas", "Denormalisation"]
  },
  {
    title: "Microsoft Azure AI Fundamentals (AI-900)",
    provider: "Microsoft",
    year: 2025,
    id: "ms-ai-900",
    skills: ["Machine Learning Concepts", "Cognitive Services", "Azure Machine Learning Studio"]
  },
  {
    title: "Career Edge — Young Professional",
    provider: "TCS iON",
    year: 2025,
    id: "tcs-career",
    skills: ["Professional Communication", "Presentation Delivery", "Corporate Etiquette"]
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: "Python", category: "Languages", icon: "🐍", proficiency: 95 },
  { name: "JavaScript (ES6+)", category: "Languages", icon: "🟨", proficiency: 93 },
  { name: "C++", category: "Languages", icon: "🔵", proficiency: 85 },
  
  { name: "React.js", category: "Frontend", icon: "⚛️", proficiency: 94 },
  { name: "HTML5", category: "Frontend", icon: "🌐", proficiency: 96 },
  { name: "CSS3", category: "Frontend", icon: "🎨", proficiency: 92 },
  { name: "Redux Toolkit", category: "Frontend", icon: "🔄", proficiency: 88 },
  { name: "Responsive Design", category: "Frontend", icon: "📱", proficiency: 95 },
  
  { name: "Node.js", category: "Backend", icon: "🟢", proficiency: 91 },
  { name: "Express.js", category: "Backend", icon: "🚂", proficiency: 92 },
  { name: "REST APIs", category: "Backend", icon: "🔌", proficiency: 94 },
  { name: "WebSockets (Socket.io)", category: "Backend", icon: "⚡", proficiency: 87 },
  
  { name: "MongoDB", category: "Databases", icon: "🍃", proficiency: 90 },
  { name: "MySQL", category: "Databases", icon: "🐬", proficiency: 86 },
  
  { name: "scikit-learn", category: "AI/ML", icon: "🤖", proficiency: 89 },
  { name: "HuggingFace Transformers", category: "AI/ML", icon: "🤗", proficiency: 92 },
  { name: "BERT", category: "AI/ML", icon: "🧠", proficiency: 90 },
  { name: "IBM Watsonx", category: "AI/ML", icon: "💼", proficiency: 91 },
  { name: "IBM Granite", category: "AI/ML", icon: "💎", proficiency: 93 },
  { name: "Prompt Engineering", category: "AI/ML", icon: "✍️", proficiency: 95 },
  { name: "LLMs", category: "AI/ML", icon: "🔑", proficiency: 92 },
  { name: "Multi-Agent Systems", category: "AI/ML", icon: "🤝", proficiency: 88 },
  
  { name: "Google Cloud Platform", category: "Cloud & DevOps", icon: "☁️", proficiency: 86 },
  { name: "Docker", category: "Cloud & DevOps", icon: "🐳", proficiency: 89 },
  { name: "Vercel", category: "Cloud & DevOps", icon: "📐", proficiency: 92 },
  { name: "Railway", category: "Cloud & DevOps", icon: "🛤️", proficiency: 90 },
  { name: "GitHub Actions", category: "Cloud & DevOps", icon: "🔄", proficiency: 87 },
  { name: "CI/CD", category: "Cloud & DevOps", icon: "🚀", proficiency: 88 },
  
  { name: "Git", category: "Tools", icon: "🌿", proficiency: 93 },
  { name: "GitHub", category: "Tools", icon: "🐙", proficiency: 94 },
  { name: "Postman", category: "Tools", icon: "📬", proficiency: 91 },
  { name: "VS Code", category: "Tools", icon: "💻", proficiency: 96 },
  { name: "Figma", category: "Tools", icon: "📐", proficiency: 80 }
];

export const SKILL_CATEGORIES = ["All", "Languages", "Frontend", "Backend", "Databases", "AI/ML", "Cloud & DevOps", "Tools"];

export const PROJECTS: Project[] = [
  {
    title: "SmartSense",
    year: "2025",
    tags: ["Python", "HuggingFace Transformers", "BERT", "scikit-learn", "FastAPI", "MongoDB", "Docker"],
    description: [
      "Fine-tuned a BERT-based multi-class NLP classifier to automatically categorise and route support tickets across 8 intent classes on 50,000+ labelled samples.",
      "Achieved 91.4% classification accuracy, outperforming the TF-IDF + Logistic Regression baseline by 14% on held-out test data.",
      "Deployed as a production FastAPI REST service processing 500+ tickets/day with sub-200ms median response time; containerised with Docker for one-command deployment.",
      "Reduced manual ticket routing effort by 40%, directly improving support capacity and resolution SLAs."
    ],
    accuracy: "91.4% Accuracy",
    github: "https://github.com/pradeeppankaj"
  },
  {
    title: "DevFlow",
    year: "2025 – 2026",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT", "Redux Toolkit", "Cloudinary", "Vercel", "Railway"],
    description: [
      "Architected a full-stack MERN platform for real-time developer collaboration — live discussion boards, code snippet sharing, and team resource management.",
      "Implemented WebSocket-based real-time messaging via Socket.io, supporting 150+ concurrent users with optimised pub/sub event broadcasting.",
      "Built JWT authentication with role-based access control (RBAC) and secure Cloudinary-backed media uploads with client-side and server-side validation.",
      "Deployed on Vercel and Railway with GitHub Actions CI/CD, achieving 98.5% uptime and sub-400ms average API response time across environments."
    ],
    uptime: "98.5% Uptime",
    github: "https://github.com/pradeeppankaj"
  }
];

