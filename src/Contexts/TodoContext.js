import { createContext, useContext } from "react";
// ContextApi
        //  STEP-1(create context)
export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: "Todo msg",
            completed: false,
        }
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
});


        // STEP-2(Provide context)
export const TodoProvider = TodoContext.Provider;

         // Custome Hooke
        // STEP-3(use context)
export default function useTodo() {
    return useContext(TodoContext);
}