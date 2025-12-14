import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input) {
      setTasks([...tasks, { text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = [...tasks];
    // newTasks.splice(index, 1);
    newTasks = todos.filter(todo => todo.id !== idToDelete);
    setTasks(newTasks);
  };

  // add change content by lib as description

  return (
    <div className="App">
      <h1>Todo App List</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add new task here!..."
      />
      <button onClick={addTask}>Add</button>
      <ul style={{
        border: "1px solid black"
      }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            
            <table>
              <tr>
                <th>{task.text}</th>
                <th><button className='mr-20' onClick={() => toggleComplete(index)}>Complete</button></th>
                <th><button onClick={() => deleteTask(index)}>Delete</button></th>
              </tr>
            </table>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;