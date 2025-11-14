async function getData() {
  const res = await fetch("https://68e797e510e3f82fbf3fd6dc.mockapi.io/todos", {
    next: {
      revalidate: 10,
    },
  });
  return res.json();
}

async function ISR() {
  const todos = await getData();
  return (
    <div>
      <div className="grid grid-cols-4">
        {todos.map((todo) => (
          <p key={todo.id}>{todo.name}</p>
        ))}
      </div>
    </div>
  );
}

export default ISR;
