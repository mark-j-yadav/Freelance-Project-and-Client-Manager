// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   list: JSON.parse(localStorage.getItem("projects")) || [],
// };

// const projectSlice = createSlice({
//   name: "projects",
//   initialState,
//   reducers: {
//     addProject: (state, action) => {
//       state.list.push(action.payload);
//       localStorage.setItem("projects", JSON.stringify(state.list));
//     },
//     updateStatus: (state, action) => {
//       const project = state.list.find(p => p.id === action.payload);
//       if (project) {
//         project.status =
//           project.status === "active" ? "completed" : "active";
//         localStorage.setItem("projects", JSON.stringify(state.list));
//       }
//     },
//   },
// });

// export const { addProject, updateStatus } = projectSlice.actions;
// export default projectSlice.reducer;



import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [], // ❗ MUST be array
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    addProject: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(project) {
        return {
          payload: {
            id: nanoid(),
            ...project,
          },
        };
      },
    },
    removeProject(state, action) {
      state.items = state.items.filter(
        (p) => p.id !== action.payload
      );
    },
  },
});

export const { addProject, removeProject } = projectSlice.actions;
export default projectSlice.reducer;
