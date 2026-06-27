// src/contexts/AppContext.jsx
import React, { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import PropTypes from "prop-types";

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState = {
  user: null,
  modules: [],
  language: "en",
  reduceMotion: false,
  isLoading: false,
  currentView: "onboarding",
  selectedModule: null,
  quiz: {
    currentQuestion: 0,
    answers: [],
    score: 0,
    isComplete: false,
  },
};

const AppContext = createContext(undefined);

// ─── Reducer ──────────────────────────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {

    case "SET_USER":
      return { ...state, user: action.payload };

    case "SET_MODULES":
      return { ...state, modules: action.payload };

    case "SET_LANGUAGE":
      return { ...state, language: action.payload };

    case "TOGGLE_MOTION":
      return { ...state, reduceMotion: !state.reduceMotion };

    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "SET_VIEW":
      return { ...state, currentView: action.payload };

    case "SET_SELECTED_MODULE":
      return { ...state, selectedModule: action.payload };

    case "UPDATE_POINTS":
      return {
        ...state,
        user: state.user
          ? { ...state.user, points: action.payload }
          : null,
      };

    case "ADD_POINTS":
      return {
        ...state,
        user: state.user
          ? { ...state.user, points: (state.user.points || 0) + action.payload.points }
          : null,
      };

    case "MARK_LESSON_COMPLETED": {
      if (!state.selectedModule) return state;
      const updatedLessons = state.selectedModule.lessons.map(l =>
        l._id === action.payload.lessonId || l.id === action.payload.lessonId
          ? { ...l, isCompleted: true }
          : l
      );
      return {
        ...state,
        selectedModule: { ...state.selectedModule, lessons: updatedLessons },
      };
    }

    case "START_QUIZ":
      return {
        ...state,
        quiz: { currentQuestion: 0, answers: [], score: 0, isComplete: false },
      };

    case "ANSWER_QUESTION":
      return {
        ...state,
        quiz: { ...state.quiz, answers: [...state.quiz.answers, action.payload] },
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        quiz: { ...state.quiz, currentQuestion: state.quiz.currentQuestion + 1 },
      };

    case "COMPLETE_QUIZ":
      return {
        ...state,
        quiz: { ...state.quiz, isComplete: true, score: action.payload },
      };

    case "LOGOUT":
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { ...initialState, currentView: "onboarding" };

    default:
      return state;
  }
}

// ─── Helper: get auth headers ─────────────────────────────────────────────────
export const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
});

// ─── Fetch live dashboard data from backend ───────────────────────────────────
export async function fetchDashboardData() {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  if (!token) return null;

  const res = await fetch("/api/learning/dashboard", {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch dashboard");

  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Dashboard fetch failed");

  const baseUser = storedUser ? JSON.parse(storedUser) : {};
  const mergedUser = { ...baseUser, ...data.data.user };
  const modules = data.data.modules.map(transformModule);

  localStorage.setItem("user", JSON.stringify(mergedUser));
  return { user: mergedUser, modules };
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const refreshDashboard = useCallback(async () => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const result = await fetchDashboardData();
      if (result) {
        dispatch({ type: "SET_USER", payload: result.user });
        dispatch({ type: "SET_MODULES", payload: result.modules });
      }
      return result;
    } catch (err) {
      console.error("Failed to refresh dashboard:", err);
      return null;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token || !storedUser) {
      dispatch({ type: "SET_VIEW", payload: "onboarding" });
      return;
    }

    try {
      const user = JSON.parse(storedUser);
      dispatch({ type: "SET_USER", payload: user });
      dispatch({ type: "SET_VIEW", payload: "dashboard" });
      refreshDashboard();
    } catch (e) {
      console.error("Failed to parse user session:", e);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [refreshDashboard]);

  return (
    <AppContext.Provider value={{ state, dispatch, refreshDashboard }}>
      {children}
    </AppContext.Provider>
  );
}

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

// ─── Transform MongoDB module → frontend shape ────────────────────────────────
function transformModule(mod) {
  const icons = {
    'Flood Basics': '🌊',
    'Flood Safety': '🛡️',
    'Earthquake Preparedness': '🏗️',
    'Fire Safety': '🔥',
  };

  return {
    _id: mod._id,
    id: mod._id, 
    title: {
      en: mod.title,
      hi: mod.title,
    },
    description: {
      en: mod.description,
      hi: mod.description,
    },
    icon: icons[mod.title] || '📚',
    estimatedTime: mod.durationMinutes,
    isLocked: mod.isLocked,
    isEnrolled: mod.isEnrolled || false,
    progressPercentage: mod.progressPercentage || 0,
    completedLessonsCount: mod.completedLessonsCount || 0,
    lessons: (mod.lessons || [])
      .sort((a, b) => a.order - b.order)
      .map(lesson => transformLesson(lesson, mod)),
  };
}

function transformLesson(lesson, mod) {
  const typeMap = {
    content: 'content',
    comic: 'comic',
    video: 'video',
    notes: 'notes',
    quiz: 'quiz',
  };

  const contentMap = {
    'Flood Basics': {
      content: {
        en: 'Floods are one of the most common natural disasters. They can occur suddenly and cause significant damage to property and threaten lives. Understanding flood types, causes, and early warning signs is crucial for effective preparedness.',
        hi: 'बाढ़ सबसे आम प्राकृतिक आपदाओं में से एक है।',
      },
      comic:  { en: '/comics/flood-safety-1.png', hi: '/comics/flood-safety-1.png' },
      video:  { en: lesson.videoUrl || '', hi: lesson.videoUrl || '' },
      notes:  { en: '• Move to higher ground\n• Avoid floodwaters\n• Keep an emergency kit\n• Stay tuned to local alerts', hi: '• ऊँचे स्थान पर जाएं\n• बाढ़ के पानी से बचें' },
      quiz:   { en: '', hi: '' },
    },
    'Flood Safety': {
      content: { en: 'During floods, avoid walking or driving through floodwaters. Move to higher ground and follow official instructions.', hi: 'बाढ़ के दौरान सुरक्षित रहें।' },
      comic:  { en: '/comics/flood-safety-1.png', hi: '/comics/flood-safety-1.png' },
      video:  { en: lesson.videoUrl || '', hi: lesson.videoUrl || '' },
      notes:  { en: '• Drinking water & food\n• Flashlight & batteries\n• First aid kit\n• Important documents', hi: '• पीने का पानी और भोजन' },
      quiz:   { en: '', hi: '' },
    },
    'Earthquake Preparedness': {
      content: { en: "Earthquakes are caused by sudden movements of the earth's tectonic plates. They can damage buildings, roads, and threaten lives.", hi: 'भूकंप के बारे में जानें।' },
      comic:  { en: '/comics/earthquake-basics.png', hi: '/comics/earthquake-basics.png' },
      video:  { en: lesson.videoUrl || '', hi: lesson.videoUrl || '' },
      notes:  { en: '• Drop, Cover, and Hold On\n• Stay indoors until shaking stops\n• Move away from windows', hi: '• झुको, ढको और पकड़े रहो' },
      quiz:   { en: '', hi: '' },
    },
    'Fire Safety': {
      content: { en: 'Fire safety content coming soon.', hi: 'जल्द आ रहा है।' },
      comic:  { en: '', hi: '' },
      video:  { en: '', hi: '' },
      notes:  { en: '', hi: '' },
      quiz:   { en: '', hi: '' },
    },
  };

  const moduleContent = contentMap[mod.title] || {};
  const lessonType = typeMap[lesson.contentType] || 'content';
  const content = moduleContent[lessonType] || { en: '', hi: '' };

  return {
    _id: lesson._id,
    id: lesson._id,       
    moduleId: mod._id,
    title: {
      en: lesson.title,
      hi: lesson.title,
    },
    type: lessonType,
    points: lesson.pointsValue,
    content,
    isCompleted: lesson.isCompleted ?? false,
    questions: (lesson.quizQuestions || []).map(q => ({
      id: q._id,
      question: { en: q.questionText, hi: q.questionText },
      options: { en: q.options, hi: q.options },
      correctAnswer: q.options.indexOf(q.correctAnswer),
      explanation: { en: q.explanation, hi: q.explanation },
      points: lesson.pointsValue,
    })),
  };
}
