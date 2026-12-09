import type { Project } from "@/lib/types";

// ─────────────────────────────────────────────────────────────────────────────
//  Your projects. To add one, copy an entry and change it.
//
//  - Images go in /public/projects/<slug>/ ; set cover.src to e.g. "/projects/neudata/home.png"
//  - Text starting with "TODO:" shows as a dashed placeholder on the site.
//  - A link with href "" shows as a placeholder instead of a broken link.
//  - Only write results you actually measured. Leave a TODO rather than guess.
// ─────────────────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "world-cup-2026-goals",
    title: "World Cup 2026 Goal Prediction",
    category: "data",
    featured: true,
    summary:
      "A machine learning project that predicts goals at the 2026 World Cup, built around feature engineering and careful model evaluation.",
    year: "TODO: Year",
    role: "Solo entry in the Zindi FIFA World Cup 2026 prediction challenge",
    status: "TODO: Completed / In progress",
    cover: {
      src: "/projects/world-cup-2026-goals/cover.jpg",
      alt: "The World Cup prediction app, with team filters on the left and a chart of predicted against actual goals",
      caption: "The live Streamlit app",
    },
    tech: ["TODO: Tools you used, e.g. Python, pandas, scikit-learn"],
    links: [
      { label: "GitHub repository", href: "" },
      { label: "Notebook or write-up", href: "" },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "This project uses machine learning to predict goals at the 2026 FIFA World Cup. Most of the work went into engineering useful features from match data and evaluating models honestly before making predictions.",
        ],
      },
      {
        heading: "Why I built it",
        body: ["I built this as my entry to the Zindi FIFA World Cup 2026 prediction challenge. The challenge asked for forecasts of every team’s goals and the stage it would reach, and I wanted to see how a careful, leak-free model would do when it was scored against the real tournament."],
      },
      {
        heading: "The data",
        body: [
          "TODO: Where the data came from, what time range it covers, how many matches or rows, and what cleaning it needed.",
        ],
      },
      {
        heading: "Features and approach",
        body: ["TODO: The features you engineered (e.g. recent form, ranking, home advantage) and why they made sense."],
        list: ["TODO: The models you tried"],
      },
      {
        heading: "Evaluation",
        body: [
          "TODO: How you tested the model (train/test split, cross-validation, which metric) and the actual results. Only include numbers you measured.",
        ],
        images: [{ alt: "TODO: Evaluation chart", caption: "Add a model evaluation chart" }],
      },
      {
        heading: "Predictions",
        body: ["TODO: What the model predicts, shown in a chart or table."],
      },
      {
        heading: "Limitations and what I learned",
        body: ["TODO: What the model can't account for, and what you'd do differently next time."],
      },
    ],
  },
  {
    slug: "ai-salary-prediction",
    title: "AI and Data Science Salary Prediction",
    category: "data",
    summary:
      "A model that estimates the salary of an AI or Data Science role from measurable job characteristics, taken through all six CRISP-DM phases to an interactive Streamlit dashboard.",
    year: "TODO: Year",
    role: "TODO: Solo or team? What was your part?",
    status: "Completed, with a Streamlit dashboard",
    cover: {
      alt: "TODO: Describe the screenshot, e.g. the Streamlit prediction dashboard",
      caption: "Add a dashboard screenshot here",
    },
    tech: ["Python", "pandas", "NumPy", "scikit-learn", "matplotlib", "seaborn", "Streamlit", "joblib"],
    links: [
      { label: "GitHub repository", href: "https://github.com/Atieng/Global-AI-Job-Market-Intelligence-Report" },
      { label: "Live demo", href: "" },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "The tuned Gradient Boosting model reached R² 0.764 on held-out data, against a success goal of 0.70 that I set before touching the data. The average error is about $20,000, so a predicted $100,000 should be read as roughly $80,000 to $120,000. Always guessing the average salary gives errors of around $60,000, so the model roughly halves that.",
        ],
        list: [
          "Test R² 0.764, MAE $20,035, RMSE $29,350",
          "5-fold cross-validation R² 0.765 (std 0.010), which matches the test score, so the model is not overfitting",
          "Best used as a benchmark range for salary conversations, not an exact quote",
        ],
      },
      {
        heading: "The question",
        body: [
          "What should this role pay? I wanted to give job seekers, HR teams, recruiters and universities a data-backed answer based on experience level, required skills, remote status, company size and industry, rather than guesswork or outdated salary surveys.",
        ],
      },
      {
        heading: "The data",
        body: [
          "The Global AI Job Market and Salary Trends 2025 dataset from Kaggle: 15,000 AI and Data Science job postings with salary, experience level, skills, location, company size and remote ratio.",
        ],
        images: [{ alt: "TODO: Exploratory chart", caption: "Add an exploratory chart, e.g. salary by experience level" }],
      },
      {
        heading: "Preparing the data",
        body: [
          "I cleaned the data and engineered skill flags, a seniority score, remote and hybrid indicators, and a hiring window.",
        ],
      },
      {
        heading: "Models",
        body: [
          "I compared five regression algorithms on default settings, cross-validated the best performers, then tuned Gradient Boosting and Random Forest with RandomizedSearchCV.",
        ],
        list: [
          "Gradient Boosting: R² 0.761, MAE $20,310",
          "Random Forest: R² 0.746, MAE $20,649",
          "Ridge Regression: R² 0.746, MAE $21,113",
          "Extra Trees: R² 0.673, MAE $23,035",
          "Decision Tree: R² 0.530, MAE $27,602",
        ],
      },
      {
        heading: "Catching a data leakage bug",
        body: [
          "My first version scored R² around 0.87. During evaluation I found that a feature, salary_category, had been built directly from the salary using quartile binning, so the model was partly reading the answer. I removed it and retrained, and the score fell to a genuine 0.76. The numbers on this page come from the corrected model.",
        ],
      },
      {
        heading: "What drives salary",
        body: [
          "Experience level and years of experience dominate the feature importances, followed by the seniority feature, employee country of residence and company size.",
        ],
      },
      {
        heading: "The dashboard",
        body: [
          "I saved the final pipeline with joblib and built a Streamlit dashboard that gives live salary predictions.",
        ],
        images: [{ alt: "TODO: Describe the dashboard screenshot", caption: "Add a dashboard screenshot" }],
      },
      {
        heading: "Limitations and what I learned",
        list: [
          "The dataset looks synthetic or heavily simplified. Relationships are unusually clean, for example a 0.93 correlation between years of experience and experience level, so performance on real postings would likely be lower.",
          "Performance plateaus around R² 0.76. A plain Ridge baseline (0.746) gets almost as far as the tuned ensemble (0.764), which suggests the remaining variance is noise rather than something a more complex model could capture.",
          "The data is a single snapshot, so it cannot show longer-term market shifts.",
        ],
      },
    ],
  },
  {
    slug: "neudata",
    title: "Neudata",
    category: "fullstack",
    summary: "A website for Neudata, presenting data services for small and medium-sized businesses.",
    year: "TODO: Year",
    role: "Full-stack developer and system designer",
    status: "TODO: In development / Live",
    cover: {
      alt: "TODO: Describe the screenshot, e.g. the Neudata homepage",
      caption: "Add a screenshot of the homepage",
    },
    tech: ["TODO: Stack you used"],
    links: [
      { label: "Live site", href: "" },
      { label: "GitHub repository", href: "" },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "Neudata is a website focused on data services for small and medium-sized businesses. It explains what Neudata offers and how a business can get started.",
        ],
      },
      {
        heading: "What it does",
        body: ["TODO: A sentence on what a visitor can do on the site. List only features that are built and working."],
        list: ["TODO: Feature 1", "TODO: Feature 2"],
      },
      {
        heading: "My role",
        body: [
          "I worked on Neudata as a full-stack developer and system designer, which meant planning how the parts of the system fit together as well as building them.",
          "TODO: Was this a team project? Who else was involved, and which parts did you own?",
        ],
      },
      {
        heading: "How it's built",
        body: ["TODO: Front end, back end, database and hosting, and how they fit together. A simple diagram works well here."],
        images: [{ alt: "TODO: System design diagram", caption: "Add your system design diagram" }],
      },
      {
        heading: "Decisions worth mentioning",
        body: ["TODO: One or two choices you made and why, e.g. a framework, a layout, or how you handled a form."],
      },
      {
        heading: "Screens",
        body: [],
        images: [
          { alt: "TODO: Screenshot", caption: "Add a screenshot" },
          { alt: "TODO: Screenshot", caption: "Add a mobile screenshot" },
        ],
      },
      {
        heading: "Challenges and what I learned",
        body: ["TODO: Something that was hard, and how you solved it."],
      },
    ],
  },
];

projects.push({
  slug: "gkash",
  title: "Gkash",
  category: "design",
  summary: "UI/UX design for the Gkash project.",
  year: "TODO: Year",
  role: "UI/UX designer",
  status: "TODO: Completed / In progress",
  cover: {
    src: "/projects/gkash/cover.jpg",
    alt: "Gkash app screens showing account creation, PIN setup, login and lessons",
    caption: "Original designs: onboarding, PIN sign-in and lessons",
  },
  tech: ["TODO: Tools you used, e.g. Figma"],
  links: [{ label: "Figma prototype", href: "" }],
  sections: [
    {
      heading: "Overview",
      body: [
        "I was the UI/UX designer on Gkash.",
        "TODO: One or two sentences on what Gkash is and who it's for.",
      ],
    },
    {
      heading: "The problem",
      body: ["TODO: What users struggled with, or what the product needed to make easy."],
    },
    {
      heading: "Research and process",
      body: ["TODO: How you learned about users (interviews, surveys, competitor review) and how the design evolved: sketches, wireframes, testing."],
      images: [
        { alt: "TODO: Wireframes", caption: "Add early wireframes or sketches" },
        { alt: "TODO: User flow", caption: "Add a user flow" },
      ],
    },
    {
      heading: "Final design",
      body: ["TODO: The key screens, and the design decisions behind them: layout, colour, type, components."],
      images: [{ alt: "TODO: Final screens", caption: "Add the final screens" }],
    },
    {
      heading: "What I learned",
      body: ["TODO: Feedback you got, what changed because of it, and what you'd do differently."],
    },
  ],
});

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
