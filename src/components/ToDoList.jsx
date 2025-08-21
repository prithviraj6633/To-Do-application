import React, { useContext, useState } from "react";
import { ToDoContext } from "../context/ToDoContext";

const ToDoList = () => {
  const { state, dispatch } = useContext(ToDoContext);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // ✅ Correct Filtering Logic
  const filteredTodos = state.todos.filter((todo) => {
    const matchesSearch =
      todo.name.toLowerCase().includes(search.toLowerCase()) ||
      todo.description.toLowerCase().includes(search.toLowerCase());

    if (filter === "completed") return matchesSearch && todo.isComplete;
    if (filter === "notCompleted") return matchesSearch && !todo.isComplete;
    return matchesSearch; // for "all"
  });

  return (
    <div style={{ padding: "20px" }}>
      {/* 🔎 Search Input */}
      <div>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control mb-3 shadow-sm"
        />
      </div>

      {/* 📋 Filter Dropdown */}
      <select
        className="form-select rounded-pill shadow-sm text-primary fw-semibold mb-3"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">📋 All Tasks</option>
        <option value="completed">✅ Completed</option>
        <option value="notCompleted">⌛ Not Completed</option>
      </select>

      <h2 className="text-center text-success mb-4">All Tasks</h2>

      {filteredTodos.length === 0 ? (
        <p className="text-muted text-center">No tasks found 🚫</p>
      ) : (
        <div className="row">
          {filteredTodos.map((todo) => (
            <div key={todo.id} className="col-sm-12 col-md-6 col-lg-3 mb-3">
              <div
                className={`card shadow-sm border-0 ${
                  todo.isComplete ? "bg-light" : ""
                }`}
              >
                <div className="card-body">
                  <h5 className="card-title text-primary fw-bold">
                    {todo.name}
                  </h5>
                  <p className="card-text text-muted">{todo.description}</p>

                  <span>
                    {todo.isComplete ? (
                      <span className="badge bg-success">✅ Completed</span>
                    ) : (
                      <span className="badge bg-warning text-dark">
                        ⌛ Pending
                      </span>
                    )}
                  </span>

                  <div className="mt-3">
                    <button
                      onClick={() =>
                        dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                      }
                      className="btn btn-sm btn-outline-success me-2"
                    >
                      {todo.isComplete ? "Undo" : "Toggle"}
                    </button>

                    <button
                      onClick={() =>
                        dispatch({ type: "DELETE_TODO", payload: todo.id })
                      }
                      className="btn btn-sm btn-outline-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ToDoList;
