export interface Project {
  title: string;
  description: string;
  link: string;
}

export interface ProjectData {
  [category: string]: {
    icon: string;
    color: string;
    subcategories: {
      [subcategory: string]: Project[];
    };
  };
}

const projectData: ProjectData = {
  "Machine Learning": {
    icon: "🧠",
    color: "from-primary/20 to-glow-secondary/20",
    subcategories: {
      "LLM Systems": [
        {
          title: "LexAI",
          description: "LLM-powered document intelligence system for automated analysis and Q&A",
          link: "https://vercel-link.vercel.app",
        },
        {
          title: "ChatFlow",
          description: "Conversational AI pipeline with multi-turn context management",
          link: "https://vercel-link.vercel.app",
        },
      ],
      "NLP": [
        {
          title: "SentimentScope",
          description: "Real-time sentiment analysis engine for social media streams",
          link: "https://vercel-link.vercel.app",
        },
      ],
      "Deep Learning": [
        {
          title: "VisionNet",
          description: "Custom CNN architecture for medical image classification",
          link: "https://vercel-link.vercel.app",
        },
      ],
    },
  },
  "Software Projects": {
    icon: "💻",
    color: "from-blue-500/20 to-indigo-500/20",
    subcategories: {
      "Backend Systems": [
        {
          title: "ScaleAPI",
          description: "High-performance microservice architecture with load balancing",
          link: "https://vercel-link.vercel.app",
        },
      ],
      "APIs": [
        {
          title: "DataBridge",
          description: "RESTful API gateway with authentication and rate limiting",
          link: "https://vercel-link.vercel.app",
        },
      ],
    },
  },
  "Data Science": {
    icon: "📊",
    color: "from-emerald-500/20 to-teal-500/20",
    subcategories: {
      "Analytics": [
        {
          title: "InsightDash",
          description: "Interactive analytics dashboard with real-time data pipelines",
          link: "https://vercel-link.vercel.app",
        },
      ],
      "Visualization": [
        {
          title: "ChartForge",
          description: "Custom data visualization library with D3.js integration",
          link: "https://vercel-link.vercel.app",
        },
      ],
    },
  },
  "IoT / Embedded": {
    icon: "🔌",
    color: "from-orange-500/20 to-amber-500/20",
    subcategories: {
      "Automation": [
        {
          title: "SmartHome Hub",
          description: "IoT device orchestration platform with MQTT protocol",
          link: "https://vercel-link.vercel.app",
        },
      ],
      "Smart Systems": [
        {
          title: "SensorGrid",
          description: "Distributed sensor network with edge computing capabilities",
          link: "https://vercel-link.vercel.app",
        },
      ],
    },
  },
};

export default projectData;
