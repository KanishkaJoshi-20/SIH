import React, { createContext, useContext, useReducer, useEffect } from "react";
import PropTypes from "prop-types";

const initialState = {
  user: null,
  userProgress: null,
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

function appReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_PROGRESS":
      return { ...state, userProgress: action.payload };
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
        userProgress: state.userProgress
          ? {
              ...state.userProgress,
              totalPoints: state.userProgress.totalPoints + action.payload,
            }
          : null,
      };
    case "ADD_BADGE":
      return {
        ...state,
        userProgress: state.userProgress
          ? {
              ...state.userProgress,
              badges: [...state.userProgress.badges, action.payload],
            }
          : null,
      };
    case "COMPLETE_MODULE":
      return {
        ...state,
        userProgress: state.userProgress
          ? {
              ...state.userProgress,
              completedModules: [
                ...state.userProgress.completedModules,
                action.payload,
              ],
            }
          : null,
      };
    case "UPDATE_STREAK":
      return {
        ...state,
        userProgress: state.userProgress
          ? { ...state.userProgress, streak: action.payload }
          : null,
      };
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
      localStorage.removeItem("appState");
      return initialState;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  // Load from localStorage if exists
  // const storedState = JSON.parse(localStorage.getItem("appState"));
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Save state to localStorage whenever it changes
  // useEffect(() => {
  //   localStorage.setItem("appState", JSON.stringify(state));
  // }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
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
// Mock data for initial state and testing