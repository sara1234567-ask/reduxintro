import {createSlice, nanoid} from '@reduxjs/toolkit'

const todosSlice = createSlice({
   name: 'todos',
   initialState: [],
   reducers:{
        addTodo:{
            reducer:(state, action) =>{
                state.push(action.payload)
            },
            prepare: (title) =>(
                {payload: 
                {
                    id:nanoid(), title, completed: false
                }
            }),

        },
        toggleTodo: (state, action) =>{
            const todo = state.find(t => t.id === action.payload)
            if(todo) todo.completed = !todo.completed
        },
        removeTodo: (state, action) =>
            state.filter(t => t.id !== action.payload),
   }

   
})

export const {addTodo, toggleTodo, removeTodo} = todosSlice.actions
export default todosSlice.reducer

