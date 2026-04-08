export type Project = {
  title: string;
  description: string;
  github: string;
  live: string;
};

export type ProjectsConfig = Record<string, Record<string, Project[]>>;

// Category → Subcategory → Projects[]
// Add projects here (github + live are REQUIRED to render).
export const projects: ProjectsConfig = {
  "Machine Learning": {
    Regression: [
      {
        title: "House Price Predictor",
        description: "Predicts house prices using ML",
        github: "https://github.com/Mahima1810/house-price-predictor",
        live: "https://house-price-predictor.vercel.app",
      },
    ],
  },
  "Software Projects": {
    "Backend Systems": [
      {
        title: "REST API Service",
        description: "FastAPI backend API",
        github: "https://github.com/Mahima1810/rest-api",
        live: "https://rest-api.vercel.app",
      },
    ],
  },
};
