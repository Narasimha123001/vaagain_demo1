export type Module = {
  id: string;
  name: "Prerequisite" | "Class Activity 1" | "Class Activity 2" | "Assignment";
  status: "Completed" | "Pending";
  progress: number;
  description: string;
  question?: string;
  hint?: string;
  links?: { label: string; url: string }[];
  submittedResponse?: string;
  selfScore?: number;
  teacherScore?: number;
  teacherFeedback?: string;
};

export type Subject = {
  id: string;
  name: string;
  modules: Module[];
};

export type Semester = {
  id: string;
  name: string;
  subjects: Subject[];
};

export type Year = {
  id: string;
  name: string;
  semesters: Semester[];
};

// Custom modules for "Course 1: The Engineering Mindset"
const COURSE_1_MODULES: Module[] = [
  {
    id: "y1-sem1-s0-m0",
    name: "Prerequisite",
    status: "Completed",
    progress: 100,
    description: "Personal reflection on engineering passions and 4-year goals.",
    question: "Why do you genuinely want to be an engineer? What do you want your life, career, and skills to look like 4 years from now? (Provide precisely 10 lines of reflection)",
    hint: "Think about real-world engineering problem solving, deconstruction, and your personal motivations.",
    submittedResponse: "I want to be an engineer because I enjoy solving real-world challenges. Over the next 4 years, I aim to master computer science fundamentals and technical communication. I want to build systems that have a local and global impact. Deconstructing large problems into small modules is my core skill goal. I will also develop public speaking confidence.",
    selfScore: 9,
  },
  {
    id: "y1-sem1-s0-m1",
    name: "Class Activity 1",
    status: "Completed",
    progress: 100,
    description: "Shifting focus from exams to building real-world solutions.",
    question: "Write down your takeaways from 'The Shift' in-person training. Core tenets: Deconstruction, Root Cause Analysis, Resourcefulness.",
    submittedResponse: "During the classroom training, we practiced deconstructing a bus terminus flow bottleneck and asking why 5 times.",
    selfScore: 8,
  },
  {
    id: "y1-sem1-s0-m2",
    name: "Class Activity 2",
    status: "Pending",
    progress: 60,
    description: "Hyper-local bus terminus optimization crowd flow activity.",
    question: "How would you optimize the crowd flow and billing bottleneck at a local bus terminus or a busy neighborhood retail store during festival season using basic data?",
    submittedResponse: "I suggested optimizing ticketing booths by moving them to the entrance and introducing mobile pre-ticketing.",
    selfScore: 7,
  },
  {
    id: "y1-sem1-s0-m3",
    name: "Assignment",
    status: "Pending",
    progress: 40,
    description: "Submit structured My Engineering Blueprint execution paper.",
    question: "Submit your 'My Engineering Blueprint' outline. Structure must include: Ultimate Goal, 4-Year Plan, and Risk Mitigation.",
    links: [
      { label: "Blueprint Guidelines.pdf", url: "#" },
      { label: "Evaluation Criteria.pdf", url: "#" }
    ],
    submittedResponse: "",
    teacherScore: 8,
    teacherFeedback: "Great strategy on risk mitigation regarding public speaking. Keep focusing on practical assignments!",
  },
];

// Helper to build modules dynamically for other courses
const buildSubjectModules = (subjectName: string, subjectId: string, isLocked: boolean, index: number): Module[] => {
  if (subjectId === "y1-sem1-s0") {
    return COURSE_1_MODULES;
  }

  const names: ("Prerequisite" | "Class Activity 1" | "Class Activity 2" | "Assignment")[] = [
    "Prerequisite",
    "Class Activity 1",
    "Class Activity 2",
    "Assignment",
  ];

  return names.map((name, i) => {
    let progress = 0;
    if (!isLocked) {
      if (index === 1) {
        progress = [100, 100, 80, 50][i];
      } else if (index % 2 === 0) {
        progress = [100, 60, 40, 0][i];
      } else {
        progress = [100, 100, 100, 100][i];
      }
    }

    const cleanSubName = subjectName.replace(/^(?:Course|C)\d+:\s*/i, "");

    if (name === "Prerequisite") {
      return {
        id: `${subjectId}-m${i}`,
        name,
        status: progress === 100 ? "Completed" : "Pending",
        progress,
        description: `Prerequisite exercise for ${cleanSubName}.`,
        question: `Explain what prerequisite knowledge or basic understanding you have regarding "${cleanSubName}".`,
        hint: "Think about previous classes, web search concepts, or basic intuition.",
        selfScore: progress > 0 ? 8 : undefined,
        submittedResponse: progress > 0 ? `I have researched "${cleanSubName}" and gathered basic definitions to prepare for this course.` : "",
      };
    } else if (name === "Class Activity 1" || name === "Class Activity 2") {
      return {
        id: `${subjectId}-m${i}`,
        name,
        status: progress === 100 ? "Completed" : "Pending",
        progress,
        description: `Interactive workbook classroom activity for ${cleanSubName}.`,
        question: name === "Class Activity 1" 
          ? `Write down your key takeaways from the first interactive lecture of "${cleanSubName}".`
          : `Hyper-local group activity problem solving regarding "${cleanSubName}". Describe your group's solution.`,
        selfScore: progress > 0 ? 9 : undefined,
        submittedResponse: progress > 0 ? "We did interactive team drills and discussed the core methodologies of this topic." : "",
      };
    } else {
      return {
        id: `${subjectId}-m${i}`,
        name,
        status: progress === 100 ? "Completed" : "Pending",
        progress,
        description: `Syllabus assessment paper submission for ${cleanSubName}.`,
        question: `Submit your completed assignment paper or project summary for "${cleanSubName}".`,
        links: [{ label: "Assignment Guide.pdf", url: "#" }],
        submittedResponse: "",
        teacherScore: progress === 100 ? 9 : undefined,
        teacherFeedback: progress === 100 ? "Well structured assignment submission. Good work!" : undefined,
      };
    }
  });
};

const buildSubjects = (semId: string, names: string[], isLocked: boolean): Subject[] =>
  names.map((name, i) => {
    const id = `${semId}-s${i}`;
    return { id, name, modules: buildSubjectModules(name, id, isLocked, i) };
  });

export const lmsData: Year[] = [
  {
    id: "y1",
    name: "1st Year",
    semesters: [
      {
        id: "y1-sem1",
        name: "Semester 1",
        subjects: buildSubjects("y1-sem1", [
          "C1: The Engineering Mindset",
          "C2: The Art of Articulation (The English Bridge)",
          "C3: The First Impression: Early Career Interview Prep",
          "C4: Active Reading & Technical Literacy",
          "C5: Professional Etiquette & Digital Footprint",
          "C6: Time Ownership & Stress Resilience",
          "Ongoing Activity: Fireside Chats with Industry Experts (Sessions 1 & 2)",
        ], false),
      },
      {
        id: "y1-sem2",
        name: "Semester 2",
        subjects: buildSubjects("y1-sem2", [
          "C7: Computational Thinking & Algorithmic Logic",
          "C8: Data-Driven Storytelling (The Numbers Game)",
          "C9: Team Dynamics & Conflict Resolution",
          "C10: The Art of Asking Questions (Curiosity Engineering)",
          "Ongoing Activity: Building your LinkedIn Profile & Alumni Outreach Campaign",
          "Ongoing Activity: Fireside Chats with Industry Experts (Sessions 3 & 4)",
        ], false),
      },
    ],
  },
  {
    id: "y2",
    name: "2nd Year",
    semesters: [
      {
        id: "y2-sem3",
        name: "Semester 3",
        subjects: buildSubjects("y2-sem3", [
          "C11: Design Thinking for Local Impact",
          "C12: The Pitch Perfect Workshop",
          "C13: Portfolio Building & Habit Architecture",
          "Ongoing Activity: Building your North Star Plan",
          "Ongoing Activity: Department-Wise Company & 1st Round Strategy Workshops",
          "Ongoing Activity: Building 1 Technical Paper & Presenting in a Conference",
          "Ongoing Activity: Fireside Chats with Industry Experts (Sessions 5 & 6)",
        ], true),
      },
      {
        id: "y2-sem4",
        name: "Semester 4",
        subjects: buildSubjects("y2-sem4", [
          "Ongoing Activity: Applying for Internships",
          "Ongoing Activity: Studying Masters (Options & Preparation Strategy)",
          "Ongoing Activity: Fireside Chats with Industry Experts (Sessions 7 & 8)",
        ], true),
      },
    ],
  },
  {
    id: "y3",
    name: "3rd Year",
    semesters: [
      {
        id: "y3-sem5",
        name: "Semester 5",
        subjects: buildSubjects("y3-sem5", [
          "Capstone Project Research & Planning",
          "Specialised Certifications",
          "Advanced Communication Workshop",
        ], true),
      },
      {
        id: "y3-sem6",
        name: "Semester 6",
        subjects: buildSubjects("y3-sem6", [
          "Professional Networking Strategies",
          "Pre-Placement Industry Projects",
        ], true),
      },
    ],
  },
  {
    id: "y4",
    name: "4th Year",
    semesters: [
      {
        id: "y4-sem7",
        name: "Semester 7",
        subjects: buildSubjects("y4-sem7", [
          "Resume Building & Profile Review",
          "Advanced Mock Interviews & GDs",
        ], true),
      },
      {
        id: "y4-sem8",
        name: "Semester 8",
        subjects: buildSubjects("y4-sem8", [
          "Placement Ready Comprehensive Assessment",
          "Transitioning to Early Professional Life",
        ], true),
      },
    ],
  },
];

export const dashboardStats = {
  totalSubjects: 31,
  completedModules: 58,
  pendingAssignments: 4,
  overallProgress: 75,
};
