import React from "react"
import { useSelector, useDispatch } from "react-redux"
import { addTodo, toggleTodo, removeTodo } from "../features/todos/todosSlice"

function Todos() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()
  const [title, setTitle] = React.useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      dispatch(addTodo(title))
      setTitle("") 
    }
  }

  return (
    <>
      <div>
        <h2>Todo List</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите задачу"
          />
          <button type="submit">Добавить</button>
        </form>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                onClick={() => dispatch(toggleTodo(todo.id))}
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {todo.title}
              </span>
              <button onClick={() => dispatch(removeTodo(todo.id))}>
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Todos
