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
      "Regression": [
        { title: "House Price Predictor", description: "Predict house prices using Linear Regression based on area, rooms, and location score", link: "https://vercel-link.vercel.app" },
        { title: "Salary Prediction", description: "Multiple Linear Regression model to predict salaries based on experience and skills", link: "https://vercel-link.vercel.app" },
        { title: "Polynomial Regression Visualizer", description: "Interactive visualizer for polynomial regression curves with adjustable degree", link: "https://vercel-link.vercel.app" },
      ],
      "Classification": [
        { title: "Spam Email Classifier", description: "Naive Bayes classifier to detect spam emails with high accuracy", link: "https://vercel-link.vercel.app" },
        { title: "Customer Churn Predictor", description: "Logistic Regression model to predict customer churn for telecom companies", link: "https://vercel-link.vercel.app" },
        { title: "Heart Disease Prediction", description: "KNN-based model to predict heart disease risk from patient health data", link: "https://vercel-link.vercel.app" },
      ],
      "Tree-Based Models": [
        { title: "Decision Tree Classifier", description: "Loan approval prediction using Decision Tree with interactive visualization", link: "https://vercel-link.vercel.app" },
        { title: "Random Forest – Fraud Detection", description: "Random Forest ensemble model for detecting fraudulent transactions", link: "https://vercel-link.vercel.app" },
      ],
      "Clustering": [
        { title: "Customer Segmentation", description: "K-Means clustering to segment customers based on purchasing behavior", link: "https://vercel-link.vercel.app" },
        { title: "Hierarchical Clustering Visualizer", description: "Interactive dendrogram visualizer for hierarchical clustering analysis", link: "https://vercel-link.vercel.app" },
      ],
      "Dimensionality Reduction": [
        { title: "PCA Visualizer", description: "Principal Component Analysis tool with 2D/3D projection visualization", link: "https://vercel-link.vercel.app" },
        { title: "Feature Reduction Tool", description: "Automated feature selection and reduction pipeline with variance analysis", link: "https://vercel-link.vercel.app" },
      ],
      "Deep Learning": [
        { title: "Image Classifier (CNN)", description: "Convolutional Neural Network for multi-class image classification", link: "https://vercel-link.vercel.app" },
        { title: "Digit Recognition (MNIST)", description: "Handwritten digit recognition using deep learning on the MNIST dataset", link: "https://vercel-link.vercel.app" },
        { title: "Neural Network from Scratch", description: "Interactive neural network visualizer built from scratch with forward/backprop", link: "https://vercel-link.vercel.app" },
      ],
      "NLP / LLM": [
        { title: "Sentiment Analysis App", description: "Real-time sentiment analysis engine for text and social media content", link: "https://vercel-link.vercel.app" },
        { title: "Text Summarizer", description: "Abstractive and extractive text summarization using transformer models", link: "https://vercel-link.vercel.app" },
        { title: "Chatbot using Transformers", description: "Conversational AI chatbot powered by transformer architecture", link: "https://vercel-link.vercel.app" },
        { title: "LexAI – RAG Document QA", description: "RAG-based document intelligence system for automated analysis and Q&A", link: "https://vercel-link.vercel.app" },
      ],
      "Time Series": [
        { title: "Stock Price Predictor (LSTM)", description: "LSTM neural network for predicting stock market trends and prices", link: "https://vercel-link.vercel.app" },
        { title: "Sales Forecasting Model", description: "Time series forecasting model for retail sales prediction", link: "https://vercel-link.vercel.app" },
      ],
    },
  },
  "Software Projects": {
    icon: "💻",
    color: "from-blue-500/20 to-indigo-500/20",
    subcategories: {
      "Backend Systems": [
        { title: "REST API Service", description: "High-performance RESTful API built with FastAPI and async endpoints", link: "https://vercel-link.vercel.app" },
        { title: "Authentication System", description: "JWT-based authentication and authorization system with role management", link: "https://vercel-link.vercel.app" },
        { title: "URL Shortener Service", description: "Scalable URL shortening service with analytics and custom aliases", link: "https://vercel-link.vercel.app" },
        { title: "Scalable File Upload System", description: "Cloud-based file upload system with chunked uploads and CDN delivery", link: "https://vercel-link.vercel.app" },
      ],
      "Full Stack Apps": [
        { title: "Task Manager App", description: "Full CRUD task management application with drag-and-drop and filters", link: "https://vercel-link.vercel.app" },
        { title: "Blog Platform", description: "Full-stack blog platform with rich text editor, comments, and auth", link: "https://vercel-link.vercel.app" },
        { title: "Real-Time Chat App", description: "WebSocket-powered real-time chat application with rooms and notifications", link: "https://vercel-link.vercel.app" },
      ],
      "Developer Tools": [
        { title: "Code Snippet Manager", description: "Organize, search, and share code snippets with syntax highlighting", link: "https://vercel-link.vercel.app" },
        { title: "API Testing Tool", description: "Lightweight Postman-clone for testing REST APIs with saved collections", link: "https://vercel-link.vercel.app" },
      ],
    },
  },
  "Data Science": {
    icon: "📊",
    color: "from-emerald-500/20 to-teal-500/20",
    subcategories: {
      "Data Analysis": [
        { title: "Sales Data Analysis Dashboard", description: "Interactive dashboard analyzing sales trends, revenue, and KPIs", link: "https://vercel-link.vercel.app" },
        { title: "COVID Data Analysis", description: "Comprehensive COVID-19 data analysis with trends and regional insights", link: "https://vercel-link.vercel.app" },
        { title: "Student Performance Analysis", description: "Statistical analysis of student performance across demographics and subjects", link: "https://vercel-link.vercel.app" },
      ],
      "Data Visualization": [
        { title: "Interactive Dashboard", description: "Dynamic data visualization dashboard built with Plotly and Chart.js", link: "https://vercel-link.vercel.app" },
        { title: "EDA Visualizer Tool", description: "Automated exploratory data analysis tool with visual summaries", link: "https://vercel-link.vercel.app" },
      ],
      "Predictive Analytics": [
        { title: "Customer Segmentation Analysis", description: "Advanced customer segmentation using clustering and behavioral analytics", link: "https://vercel-link.vercel.app" },
        { title: "Demand Forecasting Model", description: "Predictive model for forecasting product demand using historical data", link: "https://vercel-link.vercel.app" },
      ],
    },
  },
  "Experimental / Fun": {
    icon: "🧪",
    color: "from-purple-500/20 to-pink-500/20",
    subcategories: {
      "Interactive Projects": [
        { title: "Neural Network Visualizer", description: "Interactive visualization of neural network layers, weights, and activations", link: "https://vercel-link.vercel.app" },
        { title: "Sorting Algorithm Visualizer", description: "Animated visualizer comparing bubble, merge, quick, and heap sort", link: "https://vercel-link.vercel.app" },
        { title: "Pathfinding Visualizer", description: "Interactive grid-based visualizer for A*, Dijkstra, and BFS algorithms", link: "https://vercel-link.vercel.app" },
      ],
      "Fun AI Projects": [
        { title: "AI Image Generator", description: "Basic AI-powered image generation tool with prompt-based creation", link: "https://vercel-link.vercel.app" },
        { title: "AI Text Generator", description: "GPT-style text generation with adjustable creativity and length", link: "https://vercel-link.vercel.app" },
        { title: "Meme Generator using AI", description: "AI-powered meme creator with auto-captioning and template matching", link: "https://vercel-link.vercel.app" },
      ],
      "Mini Tools": [
        { title: "Password Generator", description: "Secure password generator with strength meter and custom rules", link: "https://vercel-link.vercel.app" },
        { title: "Markdown Previewer", description: "Live markdown editor with real-time preview and export options", link: "https://vercel-link.vercel.app" },
        { title: "JSON Formatter", description: "JSON beautifier and validator with tree view and error highlighting", link: "https://vercel-link.vercel.app" },
      ],
    },
  },
  "IoT / Embedded": {
    icon: "🔌",
    color: "from-orange-500/20 to-amber-500/20",
    subcategories: {
      "Automation": [
        { title: "SmartHome Hub", description: "IoT device orchestration platform with MQTT protocol", link: "https://vercel-link.vercel.app" },
      ],
      "Smart Systems": [
        { title: "SensorGrid", description: "Distributed sensor network with edge computing capabilities", link: "https://vercel-link.vercel.app" },
      ],
    },
  },
};

export default projectData;
