import { useSelector } from "react-redux";
import AddForm from "./AddFrom";
import { useDispatch } from "react-redux";
import { deletTodo } from "../features/todoSlice";
import { markAsDone } from "../features/todoSlice";

export default function Todo(){
    const todos = useSelector((state)=> state.todos);
    console.log(todos);
    const dispatch = useDispatch(); 

    const clickHandler = (id) =>{
        console.log("delete", id);
        dispatch(deletTodo(id));
        dispatch(markAsDone(id));
    }

    return(
        <>
        <AddForm />
            <h3>Todo List App</h3>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>{todo.task}
                    <button onClick={() =>clickHandler(todo.id)}>Delete</button>
                    <button onClick={()=>clickHandler(todo.id)}>Mark As Done</button>
                    </li>
                    
                    ))}
            </ul>
        </>
    );
}