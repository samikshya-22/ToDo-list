import React, { useState, useEffect } from "react";
import TodoItem from "./components/TodoItem";

function App() {
  
  const alarmSound = new Audio("https://www.soundjay.com/button/beep-07.wav");

  const [alarmEnabled, setAlarmEnabled] = useState(false);

<button
  className="btn btn-warning mb-3"
  onClick={() => {
    alarmSound.play(); // initial click to “unlock” audio
    setAlarmEnabled(true);
  }}
>
  Enable Alarms 🔔
</button>




  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React basics", completed: false, time: "09:33", alerted: false },
    { id: 2, text: "Build a To-Do List App", completed: true, time: "12:00", alerted: false },
    { id: 3, text: "Style with Bootstrap", completed: false, time: "15:00", alerted: false },
  ]);

  const [newTask, setNewTask] = useState("");
  const [taskTime, setTaskTime] = useState("");

  // Add new task
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask, completed: false, time: taskTime, alerted: false },
    ]);
    setNewTask("");
    setTaskTime("");
  };

  // Toggle completed
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Alarm check every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5); // HH:MM format

      setTasks((prevTasks) =>
        prevTasks.map((task) => {
          if (!task.completed && task.time === currentTime && !task.alerted) {
            alarmSound.play();
            alert(`⏰ Reminder: ${task.text}`);
            return { ...task, alerted: true }; // mark as alerted
          }
          return task;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [tasks]);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 text-primary">My To-Do List ✨</h1>

      <div className="input-group mb-4 shadow-sm p-3 rounded">
        <input
          type="text"
          className="form-control"
          placeholder="Add a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <input
          type="time"
          className="form-control"
          value={taskTime}
          onChange={(e) => setTaskTime(e.target.value)}
        />
        <button className="btn btn-success" onClick={addTask}>
          Add Task
        </button>
      </div>

      <ul className="list-group shadow-sm">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="text-center mt-3 text-muted">
          No tasks available. Enjoy your free time! 🌟
        </p>
      )}
    </div>
  );
}

export default App;
