"use client";

import { useEffect, useState } from "react";

function CSR() {
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const res = await fetch(
      "https://68e797e510e3f82fbf3fd6dc.mockapi.io/todos"
    );
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    (() => {
      getTodos();
    })();
  }, []);

  return (
    <div className="grid grid-cols-4">
      {todos.map((todo) => (
        <p key={todo.id}>{todo.name}</p>
      ))}
    </div>
  );
}

export default CSR;
