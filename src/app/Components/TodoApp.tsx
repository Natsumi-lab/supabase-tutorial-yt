"use client";

import { useEffect, useState } from "react";
import TodoList from "./TodoList";
import { getAllTodos, addTodo } from "../../../utils/supabaseFunction";
import type { Todo } from "../../../utils/interface";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      const data = await getAllTodos();
      setTodos(data);
    };
    fetchTodos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addTodo(title);

    const latest = await getAllTodos();
    setTodos(latest);

    setTitle("");
  };

  return (
    <section className="text-center mb-2 text-2xl font-medium">
      <h3>Supabase Todo App</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          className="mr-2 shadow-lg p-1 outline-none"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="shadow-md border-2 px-1 py-1 rounded-lg bg-green-200">
          Add
        </button>
      </form>

      <TodoList todos={todos} setTodos={setTodos} />
    </section>
  );
}
