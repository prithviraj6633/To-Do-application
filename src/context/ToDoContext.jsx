import React, { createContext, useEffect, useReducer } from 'react';
import { initialState, reducer } from '../reducers/ToDoReducers.js';

const ToDoContext = createContext();

const ToDoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const todoFormLocal = JSON.parse(localStorage.getItem("todosBatch51"));
      return todoFromLocal ?.todos; 
    } catch {
      return init;
    }
  });

  useEffect(() => {
    localStorage.setItem("todosBatch51", JSON.stringify(state));
  }, [state]);

  return (
    <ToDoContext.Provider value={{ state, dispatch }}>
      {children}
    </ToDoContext.Provider>
  );
};

export { ToDoContext, ToDoProvider };
