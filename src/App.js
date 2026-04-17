import { useState } from 'react';
import './App.css';

function App() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  const handleAddTask = (event) => {
    event.preventDefault();
    const trimmedText = taskText.trim();

    if (!trimmedText) {
      setError('Please enter a task before adding.');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmedText,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTaskText('');
    setError('');
  };

  const toggleTaskComplete = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const remainingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className="app-shell">
      <div className="todo-card">
        <div className="todo-header">
          <div>
            <h1>Daily To-Do List</h1>
            <p>Plan your day with ease. Add, complete, and remove tasks instantly.</p>
          </div>
          <span className="task-count">{remainingTasks} pending</span>
        </div>

        <form className="task-form" onSubmit={handleAddTask}>
          <input
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="Add a new task..."
            aria-label="New task description"
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Start by adding a new task above.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <button
                  className="task-checkbox"
                  type="button"
                  onClick={() => toggleTaskComplete(task.id)}
                  aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
                >
                  {task.completed ? '✓' : ''}
                </button>
                <span className="task-text">{task.text}</span>
                <button className="delete-button" type="button" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {tasks.some((task) => task.completed) && (
          <div className="clear-row">
            <button className="clear-button" type="button" onClick={clearCompleted}>
              Clear Completed Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
