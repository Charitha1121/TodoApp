export default function TodoItem({ todo, fetchTodos }) {
  const toggleComplete = async () => {
    await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: todo._id, completed: !todo.completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async () => {
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: todo._id }),
    });
    fetchTodos();
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleComplete}
      />
      {todo.text}
      <button onClick={deleteTodo}>Delete</button>
    </li>
  );
}
