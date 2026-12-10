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
      "A leak-free model that forecast every team’s total goals and the stage it would reach at the first 48-team World Cup. The forecasts were made before the tournament and scored against what actually happened.",
    year: "2026",
    role: "Solo entry in the Zindi FIFA World Cup 2026 prediction challenge",
    status: "Completed, live app deployed",
    cover: {
      src: "/projects/world-cup-2026-goals/cover.jpg",
      alt: "The World Cup prediction app, with team filters on the left and a chart of predicted against actual goals",
      caption: "The live Streamlit app",
    },
    tech: ["Python", "pandas", "scikit-learn", "Streamlit", "joblib"],
    links: [
      { label: "GitHub repository", href: "https://github.com/Atieng/World-Cup-2026-Goal-Prediction" },
      { label: "Live app", href: "https://world-cup-2026-goal-prediction.streamlit.app/" },
      { label: "Medium write-up", href: "https://medium.com/@atienglivy/i-predicted-the-2026-world-cup-before-it-started-heres-how-it-went-adfcea5c222f" },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "This model forecast every team’s total goals and the stage it would reach at the first 48-team World Cup, using only World Cup history from 1930 to 2022. I made the forecasts before the tournament and then scored them against the real results.",
        ],
        list: [
          "Goals RMSE of 4.19, against 5.23 for a flat forecast (20% better)",
          "Goals correlation of 0.72 between predicted and actual totals",
          "Exact stage right for 58% of teams (28 of 48), and 77% within one round",
          "Stage macro F1 of 0.536, against 0.286 in cross-validation",
          "12 of 16 group-stage exits correct",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I built this as my entry to the Zindi FIFA World Cup 2026 prediction challenge. The challenge asked for forecasts of every team’s goals and the stage it would reach, and I wanted to see how a careful, leak-free model would do when it was scored against the real tournament.",
        ],
      },
      {
        heading: "The data",
        body: [
          "The only data allowed was World Cup history from 1930 to 2022, from the Fjelstul World Cup Database, plus the train and test files from the Zindi challenge. I compiled the real 2026 results from official match reports. There were no Elo ratings, qualifying results or squad data.",
        ],
      },
      {
        heading: "Fixing data leakage",
        body: [
          "The first version validated well for the wrong reason. Its features included matches played, wins and group position from the same tournament it was predicting, and its historical averages included future tournaments. Women’s World Cups were also mixed into the men’s history.",
          "Every feature is now computed only from tournaments before the one being predicted, and a script (check_features.py) verifies it.",
        ],
      },
      {
        heading: "Features and approach",
        body: [
          "There are nine features, all from earlier tournaments only: previous appearances, a first-appearance flag, goals for and against per match, win rate, goals at the last World Cup, last stage reached, best stage reached, and years since the last appearance.",
          "Goals are counts, so I used Poisson regression with a log link and L2 regularisation. To get stages, I rank teams by predicted goals and fill the fixed number of places per stage (16, 16, 8, 4, 2, 1, 1), so the forecast always has exactly one champion.",
        ],
        list: [
          "Poisson regression with stage slots (the final model)",
          "Gradient boosting with stage slots",
          "Simple baselines",
        ],
      },
      {
        heading: "Evaluation",
        body: [
          "I tested with leave-one-tournament-out cross-validation on 2010, 2014, 2018 and 2022, against simple baselines. Poisson regression had the lowest goals error (RMSE 3.453), ahead of gradient boosting (3.568) and the best baseline (3.963). Its stage macro F1 was 0.286, against 0.237 and 0.219.",
        ],
      },
      {
        heading: "Predictions",
        body: [
          "The model had Argentina as runner-up, France and England as semi-finalists, and three of the four real semi-finalists in its top four.",
          "It also missed. It picked Brazil as champion, who went out in the round of 16, and ranked Spain, the actual winner, 5th. Predicted goals were too flat, 255 against 308 scored, because the model doesn’t know who goes deep in the tournament.",
        ],
      },
      {
        heading: "The interactive app",
        body: [
          "A Streamlit app lets you filter the 48 teams by group or stage, compare predicted and actual goals in a chart you can zoom, explore each country’s World Cup history, change a team’s history with sliders and watch the saved model re-forecast it live, and compare two teams head to head.",
        ],
      },
      {
        heading: "What didn’t work",
        body: [
          "A version with match-level attack and defence ratings and host-nation features looked slightly better in a wider cross-validation (1998 to 2022), so I locked it in before checking 2026. On the real tournament it did worse (stage F1 0.28 against 0.54), so I kept the simpler model. With seven validation tournaments of 32 teams, small gains are mostly noise.",
        ],
      },
      {
        heading: "Limitations and next steps",
        list: [
          "Only the Fjelstul database was allowed, so rising teams such as Spain and Norway were invisible to the model.",
          "Total goals depend on how far a team goes. Simulating the bracket match by match would link the two targets.",
          "The 48-team format and the round of 32 had never been seen in training.",
        ],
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
