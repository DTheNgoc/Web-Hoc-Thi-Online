import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

// Try to restore currentUser from localStorage so login survives refresh
let __storedUser = null;
try {
  const raw = localStorage.getItem('app_currentUser');
  __storedUser = raw ? JSON.parse(raw) : null;
// eslint-disable-next-line no-unused-vars
} catch (e) {
  __storedUser = null;
}

const initialState = {
  currentUser: __storedUser,
  courses: [],
  exams: [],
  examResults: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, currentUser: action.payload };
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return {
        ...state,
        courses: state.courses.map(course =>
          course.id === action.payload.id ? action.payload : course
        )
      };
    case 'ADD_EXAM':
      return { ...state, exams: [...state.exams, action.payload] };
    case 'UPDATE_EXAM':
      return {
        ...state,
        exams: state.exams.map(exam =>
          exam.id === action.payload.id ? action.payload : exam
        )
      };
    case 'ADD_EXAM_RESULT':
      return {
        ...state,
        examResults: [...state.examResults, action.payload]
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // helper to persist user
  const persistUser = (user) => {
    try {
      if (user) localStorage.setItem('app_currentUser', JSON.stringify(user));
      else localStorage.removeItem('app_currentUser');
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      // ignore storage errors
    }
  };

  const value = {
    ...state,
    login: (user) => {
      persistUser(user);
      dispatch({ type: 'SET_USER', payload: user });
    },
    logout: () => {
      persistUser(null);
      dispatch({ type: 'SET_USER', payload: null });
    },
    addCourse: (course) => dispatch({ type: 'ADD_COURSE', payload: course }),
    updateCourse: (course) => dispatch({ type: 'UPDATE_COURSE', payload: course }),
    addExam: (exam) => dispatch({ type: 'ADD_EXAM', payload: exam }),
    updateExam: (exam) => dispatch({ type: 'UPDATE_EXAM', payload: exam }),
    addExamResult: (result) =>
      dispatch({ type: 'ADD_EXAM_RESULT', payload: result })
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}