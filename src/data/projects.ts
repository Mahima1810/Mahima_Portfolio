export interface Project {
  title: string;
  description: string;
  github: string;
  live: string;
}

export type ProjectsConfig = Record<string, Record<string, Project[]>>;

const HOUSE_PRICE_PREDICTOR_LIVE =
  import.meta.env.VITE_HOUSE_PRICE_PREDICTOR_URL ?? "";

const HOUSE_PRICE_PREDICTOR_GITHUB =
  import.meta.env.VITE_HOUSE_PRICE_PREDICTOR_GITHUB_URL ?? "";

// IMPORTANT: A project only renders if BOTH `github` and `live` are present.
// Fill links as you deploy each project.
const projects: ProjectsConfig = {
  "Machine Learning": {
    Regression: [
      {
        title: "House Price Predictor",
        description: "Predicts house prices using Linear Regression (Flask + scikit-learn)",
        github: HOUSE_PRICE_PREDICTOR_GITHUB,
        live: HOUSE_PRICE_PREDICTOR_LIVE,
      },
      {
        title: "Salary Prediction",
        description: "Multiple Linear Regression model to predict salaries",
        github: "",
        live: "",
      },
      {
        title: "Polynomial Regression Visualizer",
        description: "Interactive visualizer for polynomial regression curves",
        github: "",
        live: "",
      },
    ],
    Classification: [
      {
        title: "Spam Email Classifier",
        description: "Naive Bayes classifier to detect spam emails",
        github: "",
        live: "",
      },
      {
        title: "Customer Churn Predictor",
        description: "Logistic Regression model to predict customer churn",
        github: "",
        live: "",
      },
      {
        title: "Heart Disease Prediction",
        description: "KNN-based model to predict heart disease risk",
        github: "",
        live: "",
      },
    ],
    "Tree-Based Models": [
      {
        title: "Decision Tree Classifier",
        description: "Loan approval prediction using Decision Tree",
        github: "",
        live: "",
      },
      {
        title: "Random Forest – Fraud Detection",
        description: "Random Forest ensemble model for detecting fraud",
        github: "",
        live: "",
      },
    ],
    Clustering: [
      {
        title: "Customer Segmentation",
        description: "K-Means clustering to segment customers",
        github: "",
        live: "",
      },
      {
        title: "Hierarchical Clustering Visualizer",
        description: "Interactive dendrogram visualizer",
        github: "",
        live: "",
      },
    ],
    "Dimensionality Reduction": [
      {
        title: "PCA Visualizer",
        description: "Principal Component Analysis projection visualization",
        github: "",
        live: "",
      },
      {
        title: "Feature Reduction Tool",
        description: "Automated feature selection and reduction pipeline",
        github: "",
        live: "",
      },
    ],
    "Deep Learning": [
      {
        title: "Image Classifier (CNN)",
        description: "CNN for multi-class image classification",
        github: "",
        live: "",
      },
      {
        title: "Digit Recognition (MNIST)",
        description: "Handwritten digit recognition on MNIST",
        github: "",
        live: "",
      },
      {
        title: "Neural Network from Scratch",
        description: "Neural network visualizer with forward/backprop",
        github: "",
        live: "",
      },
    ],
    "NLP / LLM": [
      {
        title: "Sentiment Analysis App",
        description: "Real-time sentiment analysis for text",
        github: "",
        live: "",
      },
      {
        title: "Text Summarizer",
        description: "Abstractive and extractive text summarization",
        github: "",
        live: "",
      },
      {
        title: "Chatbot using Transformers",
        description: "Conversational AI chatbot powered by transformers",
        github: "",
        live: "",
      },
      {
        title: "LexAI – RAG Document QA",
        description: "RAG-based document Q&A system",
        github: "",
        live: "",
      },
    ],
    "Time Series": [
      {
        title: "Stock Price Predictor (LSTM)",
        description: "LSTM model for predicting stock trends",
        github: "",
        live: "",
      },
      {
        title: "Sales Forecasting Model",
        description: "Time series forecasting model for retail sales",
        github: "",
        live: "",
      },
    ],
  },
  "Software Projects": {
    "Backend Systems": [
      {
        title: "REST API Service",
        description: "High-performance RESTful API",
        github: "",
        live: "",
      },
      {
        title: "Authentication System",
        description: "JWT-based authentication + role management",
        github: "",
        live: "",
      },
      {
        title: "URL Shortener Service",
        description: "URL shortener with analytics and custom aliases",
        github: "",
        live: "",
      },
      {
        title: "Scalable File Upload System",
        description: "Chunked uploads + CDN delivery",
        github: "",
        live: "",
      },
    ],
    "Full Stack Apps": [
      {
        title: "Task Manager App",
        description: "Full CRUD task management application",
        github: "",
        live: "",
      },
      {
        title: "Blog Platform",
        description: "Blog platform with editor, comments, and auth",
        github: "",
        live: "",
      },
      {
        title: "Real-Time Chat App",
        description: "WebSocket-powered real-time chat app",
        github: "",
        live: "",
      },
    ],
    "Developer Tools": [
      {
        title: "Code Snippet Manager",
        description: "Organize, search, and share code snippets",
        github: "",
        live: "",
      },
      {
        title: "API Testing Tool",
        description: "Lightweight Postman-clone for testing REST APIs",
        github: "",
        live: "",
      },
    ],
  },
  "Data Science": {
    "Data Analysis": [
      {
        title: "Sales Data Analysis Dashboard",
        description: "Dashboard for sales trends, revenue, and KPIs",
        github: "",
        live: "",
      },
      {
        title: "COVID Data Analysis",
        description: "COVID-19 trends and regional insights",
        github: "",
        live: "",
      },
      {
        title: "Student Performance Analysis",
        description: "Statistical analysis of student performance",
        github: "",
        live: "",
      },
    ],
    "Data Visualization": [
      {
        title: "Interactive Dashboard",
        description: "Dynamic data visualization dashboard",
        github: "",
        live: "",
      },
      {
        title: "EDA Visualizer Tool",
        description: "Automated exploratory data analysis tool",
        github: "",
        live: "",
      },
    ],
    "Predictive Analytics": [
      {
        title: "Customer Segmentation Analysis",
        description: "Segmentation using clustering + analytics",
        github: "",
        live: "",
      },
      {
        title: "Demand Forecasting Model",
        description: "Forecast product demand using historical data",
        github: "",
        live: "",
      },
    ],
  },
  "Experimental / Fun": {
    "Interactive Projects": [
      {
        title: "Neural Network Visualizer",
        description: "Visualization of layers, weights, and activations",
        github: "",
        live: "",
      },
      {
        title: "Sorting Algorithm Visualizer",
        description: "Animated visualizer for sorting algorithms",
        github: "",
        live: "",
      },
      {
        title: "Pathfinding Visualizer",
        description: "Grid-based visualizer for A*, Dijkstra, BFS",
        github: "",
        live: "",
      },
    ],
    "Fun AI Projects": [
      {
        title: "AI Image Generator",
        description: "Prompt-based image generation tool",
        github: "",
        live: "",
      },
      {
        title: "AI Text Generator",
        description: "Text generation with adjustable creativity",
        github: "",
        live: "",
      },
      {
        title: "Meme Generator using AI",
        description: "AI meme creator with auto-captioning",
        github: "",
        live: "",
      },
    ],
    "Mini Tools": [
      {
        title: "Password Generator",
        description: "Secure password generator with strength meter",
        github: "",
        live: "",
      },
      {
        title: "Markdown Previewer",
        description: "Live markdown editor with real-time preview",
        github: "",
        live: "",
      },
      {
        title: "JSON Formatter",
        description: "JSON beautifier and validator with tree view",
        github: "",
        live: "",
      },
    ],
  },
  "IoT / Embedded": {
    Automation: [
      {
        title: "SmartHome Hub",
        description: "IoT orchestration platform with MQTT",
        github: "",
        live: "",
      },
    ],
    "Smart Systems": [
      {
        title: "SensorGrid",
        description: "Distributed sensor network with edge computing",
        github: "",
        live: "",
      },
    ],
  },
};

export default projects;
