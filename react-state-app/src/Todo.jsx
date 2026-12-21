import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todolist() {
    let [task, setTask] = useState("");
    let [todos, setTodos] = useState([]);

    let addTask = () => {
        if (task.trim() === "") return;

        setTodos((prevTodos) => [
            ...prevTodos,
            { task: task, id: uuidv4(), isDone: false }
        ]);

        setTask("");
    };

    let deleteTask = (id) => {
        setTodos((prevTodos) =>
            prevTodos.filter((todo) => todo.id !== id)
        );
    };

    let upperCase = () => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => ({
                ...todo,
                task: todo.task.toUpperCase()
            }))
        );
    };

    let markAsDone = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, isDone: true } : todo
            )
        );
    };

    return (
        <div>
            <h2>Todo List</h2>

            <input
                placeholder="Add a task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            &nbsp;&nbsp;
            &nbsp;&nbsp;
            &nbsp;&nbsp;
            &nbsp;&nbsp;
            <button onClick={addTask}>Add</button>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            style={{
                                textDecoration: todo.isDone ? "line-through" : "none"
                            }}
                        >
                            {todo.task}
                        </span>

                        <button onClick={() => deleteTask(todo.id)}>Delete</button>
                        &nbsp;&nbsp;
                        <button onClick={upperCase}>Uppercase</button>
                        &nbsp;&nbsp;
                        <button onClick={() => markAsDone(todo.id)}>Done</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}