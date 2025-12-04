import { createReducer, on } from '@ngrx/store';
import { loadTodos, loadTodosSuccess, loadTodosFailure, addTodo, toggleTodo, deleteTodo } from './todo.actions';
import { TodoState, initialState } from './todo.state';

export const todoReducer = createReducer(
  initialState,
  
  on(loadTodos, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(loadTodosSuccess, (state, { todos }) => ({
    ...state,
    todos: todos,
    loading: false
  })),
  
  on(loadTodosFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error
  })),
  
  on(addTodo, (state, { text }) => ({
    ...state,
    todos: [
      ...state.todos,
      {
        id: Date.now(),
        text,
        completed: false
      }
    ]
  })),
  
  on(toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  })),
  
  on(deleteTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.filter(todo => todo.id !== id)
  }))
);