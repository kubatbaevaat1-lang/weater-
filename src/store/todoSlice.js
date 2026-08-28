import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  todos: [
    {
        id: Date.now(),
        text: "Learn React",
        completed: true,
    }
  ],
};
export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    // Добавление новой задачи
    add: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
// Удаление задачи по id
delete: (state, action) => {
  state.todos = state.todos.filter((todo) => todo.id !== action.payload);
},

// Изменение статуса выполнения (выполнено / не выполнено)
changeDone: (state, action) => {
  const todo = state.todos.find((item) => item.id === action.payload);
  if (todo) {
    todo.completed = !todo.completed;
  }
},

// Очистка всех задач
clearAll: (state) => {
  state.todos = [];
},
},
});
export const { add, delete: deleteTodo, changeDone, clearAll } = todoSlice.actions;
export default todoSlice.reducer;