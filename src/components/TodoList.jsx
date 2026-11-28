
import { useState } from 'react';

function TodoList() {
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const title = text.trim();

    if (!title) return;

    const newTask = {
      id: crypto.randomUUID(),
      text: title,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setText('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const activeTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className="task">
      <h2>9. Список задач</h2>

      <input
        type="text"
        placeholder="Новая задача"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTask}>
        Добавить задачу
      </button>

      <p>Невыполненных задач: {activeTasks}</p>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.completed
                  ? 'line-through'
                  : 'none',
                cursor: 'pointer'
              }}
            >
              {task.text}
            </span>

            <button onClick={() => removeTask(task.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
