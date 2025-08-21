import React, { useContext, useState } from "react";
import { ToDoContext } from "../context/ToDoContext";

const ToDoForm = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const { dispatch } = useContext(ToDoContext);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      alert("Task name is required!");
      return;
    }

    try {
      const payload = {
        id: Date.now(), // unique id
        name: name.trim(),
        description: description.trim(),
        isComplete: false,
      };
      dispatch({ type: "ADD_TODO", payload });
      // reset fields after submit
      setName("");
      setDescription("");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container my-4">
      {/* App Title */}
      <h1 className="text-center text-success mb-4">
        <b>📋 To Do Application</b>
      </h1>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="card shadow-sm border-0 rounded-3"
      >
        <div className="card-body">
          <h5 className="card-title mb-3 text-primary">➕ Create New Task</h5>

          {/* Task Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Task Name</label>
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="e.g., Learn React"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Task Description */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control shadow-sm"
              placeholder="Details about the task..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <div className="text-end">
            <button type="submit" className="btn btn-primary px-4">
              Add Task
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ToDoForm;
