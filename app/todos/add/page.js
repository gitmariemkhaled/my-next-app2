/*
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

function AddPage() {
  const [todos, setTodos] = useState({ title: "", author: "" });

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    // validation

    const res = await fetch("http://localhost:3000/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todos),
    });

    router.push("/todos");
  }

  return (
    <form className="max-w-sm mx-auto" onSubmit={(e) => handleSubmit(e)}>
      <div className="mb-5">
        <label
          htmlFor="title"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Your title
        </label>
        <input
          type="title"
          id="title"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="Ex.Ebrahim"
          required
          name="title"
          value={todos.title}
          onChange={(e) => setTodos({ ...todos, title: e.target.value })}
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="author"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Your author
        </label>
        <input
          type="author"
          id="author"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          required
          name="author"
          value={todos.author}
          onChange={(e) => setTodos({ ...todos, author: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      >
        Submit
      </button>
    </form>
  );
}

export default AddPage;
*/

import { saveNewTodo } from "@/lib/action";

function AddPage() {
  return (
    <form className="max-w-sm mx-auto" action={saveNewTodo}>
      <div className="mb-5">
        <label
          htmlFor="title"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Your title
        </label>
        <input
          type="title"
          id="title"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="Ex.Ebrahim"
          required
          name="title"
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="author"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Your author
        </label>
        <input
          type="author"
          id="author"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500"
          required
          name="author"
        />
      </div>

      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      >
        Submit
      </button>
    </form>
  );
}

export default AddPage;

/// SERVER ACTION
