export type ExpertiseGroup = {
  title: string;
  items: string[];
  /** Short description, shared by the home capabilities and the Experience page. */
  description: string;
};

// Owner-supplied technology groups for the home page preview.
export const expertise: ExpertiseGroup[] = [
  {
    title: "AI & Machine Learning",
    description:
      "Building, training and evaluating machine learning and deep learning models — then shipping them behind a real interface instead of leaving them in a notebook.",
    items: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Scikit-learn",
      "TensorFlow / Keras",
    ],
  },
  {
    title: "Full-Stack Development",
    description:
      "The interfaces, the servers behind them, and the APIs in between — designed as one coherent system rather than three disconnected layers.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "FastAPI",
      "Node.js",
      "Express",
    ],
  },
  {
    title: "Data & Infrastructure",
    description:
      "Where the data lives, how it's queried, and how the whole application is packaged, versioned and moved from local to production.",
    items: ["SQL", "MySQL", "Supabase", "Docker", "Git", "REST APIs", "Redis"],
  },
];
