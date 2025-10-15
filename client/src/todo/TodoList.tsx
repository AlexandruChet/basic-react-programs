import { useState } from "react";
import "./Todo.css";

const Todo: React.FC = () => {
  interface Task {
    id: number;
    text: string;
    imgUrl: string;
  }

  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [imgUrl, setImgUrl] = useState("");

  const addTask = () => {
    if (!text.trim() || !imgUrl.trim()) {
      alert("Please write url and text");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      text,
      imgUrl,
    };

    setTasks([...tasks, newTask]);
    setText("");
    setImgUrl("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">📋 ToDo List with images</h1>

      <div className="input-group">
        <input
          className="todo-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task"
        />
        <input
          className="todo-input"
          type="text"
          value={imgUrl}
          onChange={(e) => setImgUrl(e.target.value)}
          placeholder="Image URL"
        />
        <button className="add-btn" onClick={addTask}>
          ➕ Add
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task.id}>
            <img className="task-image" src={task.imgUrl} alt={task.text} />
            <span className="task-text">{task.text}</span>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
              title="Delete task"
            >
              ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
