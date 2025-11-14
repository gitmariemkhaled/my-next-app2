/*
"use client";

import { useEffect, useState } from "react";

function TodosPage() {
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APIURL}/todos`);
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    (() => {
      getTodos();
    })();
  }, []);

  if (todos.length === 0) {
    return (
      <h1 className="text-5xl text-blue-600 text-center">
        NO TODOS FOUND . PLEASE ADD SOME
      </h1>
    );
  }

  return (
    <div className="grid grid-cols-4">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
        >
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {todo.title}
            </h5>

            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              {todo.author}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodosPage;
*/

import { GET } from "../api/todos/route";

async function TodosPage() {
  const res = await GET();
  const todos = await res.json();

  if (todos.length === 0) {
    return (
      <h1 className="text-5xl text-blue-600 text-center">
        NO TODOS FOUND . PLEASE ADD SOME
      </h1>
    );
  }

  return (
    <div className="grid grid-cols-4">
      {todos.map((todo) => (
        <div
          key={todo._id.toString()}
          className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
        >
          <div className="p-5">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {todo.title}
            </h5>

            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              {todo.author}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodosPage;
