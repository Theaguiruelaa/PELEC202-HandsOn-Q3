import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  taskList: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,

  reducers: {

    addTask: (state, action) => {
      state.taskList.push(action.payload);
    },

    deleteTask: (state, action) => {
      state.taskList.splice(action.payload, 1);
    },

  },
});

export const { addTask, deleteTask } = taskSlice.actions;

export default taskSlice.reducer;