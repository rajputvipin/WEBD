// reducers
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{id:"abc", task: "demotask", isDone:"false"}],
};

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const newTodo ={
                id: nanoid(),
                task: action.payload,
                isDone: false,
            }
            state.todos.push(newTodo); // direct mutation with the help of redux toolkit
        },
        deletTodo : (state, action) =>{
            state.todos = state.todos.filter((todo)=>todo.id!=action.payload)
        },
        markAsDone: (state, action) =>{
            state.todos.map((todo) => {
                if(todo.id === action.payload){
                    todo.isDone= true;
                }
            });
        },
    },
});
export const {addTodo, deletTodo, markAsDone}= todoSlice.actions;

export default todoSlice.reducer;