export const interviewExperiences = [
  {
    id: 1,
    company: "Google",
    role: "Senior Frontend Engineer",
    date: "2024-03-15",
    strategy: "Focus on deep understanding of Web APIs, Performance optimization, and System Design for frontend. Practiced LeetCode medium/hard for algorithms.",
    questions: [
      {
        id: 101,
        text: "How would you implement a high-performance virtualized list from scratch?",
        category: "Frontend Architecture",
        explanation: "This tests knowledge of scroll events, DOM recycling, and windowing techniques.",
        contributions: [
          "Use Intersection Observer for better performance.",
          "Keep a buffer of items outside the viewport to prevent flickering."
        ]
      },
      {
        id: 102,
        text: "Explain the event loop and how microtasks differ from macrotasks.",
        category: "JavaScript Deep Dive",
        explanation: "Microtasks (Promises) run after the current task and before the next macrotask (setTimeout).",
        contributions: []
      }
    ]
  },
  {
    id: 2,
    company: "Meta",
    role: "Software Engineer (Product)",
    date: "2024-04-02",
    strategy: "Mock interviews were key. Studied system design for scalable mobile-first applications. Focused on React internals.",
    questions: [
      {
        id: 201,
        text: "Design a news feed system that scales to billions of users.",
        category: "System Design",
        explanation: "Requires discussion on feed generation (Pull vs Push), Load Balancing, and Caching strategies.",
        contributions: [
          "Mention Redis for fast feed retrieval."
        ]
      }
    ]
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE II",
    date: "2024-01-20",
    strategy: "Leadership Principles are 50% of the interview. Prepare 2-3 stories for each LP using the STAR method.",
    questions: [
      {
        id: 301,
        text: "Tell me about a time you had a conflict with a teammate.",
        category: "Behavioral",
        explanation: "Focus on resolution and learning, not the conflict itself.",
        contributions: []
      },
      {
        id: 302,
        text: "Find the longest palindromic substring in a given string.",
        category: "Algorithms",
        explanation: "Can be solved using Expand Around Center or Manacher's Algorithm.",
        contributions: []
      }
    ]
  }
];

export const categories = [
  "Frontend Architecture",
  "JavaScript Deep Dive",
  "System Design",
  "Algorithms",
  "Behavioral",
  "Data Structures"
];
