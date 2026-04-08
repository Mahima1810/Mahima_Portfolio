export type Project = {
  title: string;
  description: string;
  github: string;
  live: string;
};

// Add projects by links only:
// 1) Push to GitHub
// 2) Deploy (anywhere)
// 3) Paste github + live here
export const projects: Project[] = [
  {
    title: "House Price Predictor",
    description: "ML model to predict house prices",
    github: "https://github.com/Mahima1810/house-price-predictor",
    live: "https://house-price-predictor.vercel.app",
  },
  {
    title: "Salary Predictor",
    description: "Estimates salary using Linear Regression",
    github: "https://github.com/Mahima1810/salary-predictor",
    live: "",
  },
  {
    title: "Student Score Predictor",
    description: "Predicts exam score using Linear Regression",
    github: "https://github.com/Mahima1810/student-score-predictor",
    live: "https://student-score-predictor-azure.vercel.app/",
  },
  {
    title: "REST API Project",
    description: "Backend API using FastAPI",
    github: "https://github.com/Mahima1810/rest-api",
    live: "https://rest-api.vercel.app",
  },
];
