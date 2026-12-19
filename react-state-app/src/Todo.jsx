
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todolist() {
    let [task, setTask] = useState("");
    let [todos, setTodos] = useState([]);

    let addTask = () => {
        if (task.trim() === "") return;

        setTodos((prevTodos) => {
            return [...prevTodos, { task: task, id: uuidv4() }];
        });

        setTask("");
    };

    let deleteTask = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.filter((todo) => todo.id !== id);
        });
    };

    return (
        <div>
            <h2>Todo List</h2>

            <input
                placeholder="Add a task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>Add</button>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.task}
                        {" "}
                        <button onClick={() => deleteTask(todo.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
