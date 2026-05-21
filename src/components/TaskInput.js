import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask } from '../features/tasks/taskSlice';

function TaskInput() {
  const [task, setTask] = useState('');

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === '') {
      alert('Task cannot be empty');
      return;
    }

    dispatch(addTask(task));
    setTask('');
  };

  const handleDelete = (index) => {
    dispatch(deleteTask(index));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.title}>Task Manager</h1>

        <p style={styles.counter}>
          Total Tasks: {tasks.length}
        </p>

        {/* INPUT */}
        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onFocus={(e) => {
              e.target.style.outline = 'none';
              e.target.style.boxShadow = 'none';
            }}
            style={styles.input}
          />

          <button onClick={handleAddTask} style={styles.addButton}>
            Add
          </button>
        </div>

        {/* LIST BOX */}
        <div style={styles.listBox}>
          {tasks.map((item, index) => (
            <div key={index} style={styles.listItem}>

              <div style={styles.left}>
                <span style={styles.number}>{index + 1}.</span>
                <span style={styles.text}>{item}</span>
              </div>

              <button
                onClick={() => handleDelete(index)}
                style={styles.deleteButton}
              >
                Delete
              </button>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

const styles = {

  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #4facfe, #ff6ec4)',
    fontFamily: 'Arial, sans-serif',
  },

  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    width: '450px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.15)',
  },

  title: {
    textAlign: 'center',
    color: '#4facfe',
    marginBottom: '10px',
  },

  counter: {
    textAlign: 'center',
    color: '#555',
    marginBottom: '20px',
    fontWeight: 'bold',
  },

  inputContainer: {
    display: 'flex',
    gap: '10px',
  },

  input: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },

  addButton: {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#4facfe',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
  },

  listBox: {
    marginTop: '20px',
    padding: '15px',
    borderRadius: '12px',
    backgroundColor: '#fff0f6',
    border: '1px solid #ffd1e8',
  },

  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
  },

  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flex: 1,
  },

  number: {
    fontWeight: 'bold',
    color: '#4facfe',
  },

  text: {
    color: '#333',
  },

  deleteButton: {
    backgroundColor: '#ff6ec4',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
  },

};

export default TaskInput;