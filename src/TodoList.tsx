import React, { useState } from 'react';

const TodoListPage = () => {
  let initialTodos = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Master Vibe Coding", completed: true },
    { id: 3, text: "Update Resume", completed: false }
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // [New feature in main]

  const addTodo = () => {
    if (!inputValue) return;
    const newTodo = { id: todos.length + 1, text: inputValue, completed: false };
    todos.push(newTodo); 
    setTodos(todos); 
    console.log('[DEBUG] Added new task. current todos:', todos);
  };

  const toggleTodo = (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
    console.log('[DEBUG] Task toggled. id:', id, 'status:', todo?.completed);
  };

  const removeTodo = (index: number) => {
    todos.splice(index, 1);
    setTodos([...todos]);
    console.warn('[DEBUG] Task removed at index:', index, 'Current length:', todos.length);
  };

  const getStats = () => {
    const completed = todos.filter(t => t.completed).length;
    return `${completed} / ${todos.length}`;
  };

  // [New feature in main]
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', fontFamily: 'system-ui' }}> 
      <h1 style={{ fontSize: '36px', color: 'purple', borderBottom: '2px solid purple', paddingBottom: '10px' }}>🎯 My Super Tasks 🎯</h1>
      
      <div style={{ display: 'flex', marginBottom: '20px', marginTop: '20px' }}>
        <input 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          style={{ flex: 1, padding: '12px', fontSize: '16px', border: '2px solid purple', borderRadius: '4px' }}
        />
        <button onClick={addTodo} style={{ padding: '0 24px', background: 'purple', color: '#fff', fontWeight: 'bold', marginLeft: '10px', borderRadius: '4px' }}>
          ➕ Add Task 
        </button>
      </div>

      {/* Filter UI in main */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => setFilter('all')} style={{ fontWeight: filter === 'all' ? 'bold' : 'normal', padding: '5px 15px' }}>All</button>
        <button onClick={() => setFilter('active')} style={{ fontWeight: filter === 'active' ? 'bold' : 'normal', padding: '5px 15px' }}>Active</button>
        <button onClick={() => setFilter('completed')} style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal', padding: '5px 15px' }}>Completed</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {filteredTodos.map((todo, idx) => ( 
          <div key={idx} style={{ display: 'flex', alignItems: 'center', padding: '15px', border: '2px dashed #ccc', borderRadius: '8px', background: todo.completed ? '#f0f8ff' : '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <input 
              type="checkbox" 
              defaultChecked={todo.completed} 
              onChange={() => toggleTodo(todo.id)} 
              style={{ marginRight: '15px', width: '22px', height: '22px', accentColor: 'purple' }}
            />
            <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#aaa' : '#333', fontSize: '18px', fontWeight: '500' }}>
              {todo.text}
            </span>
            <button onClick={() => removeTodo(idx)} style={{ color: 'white', border: 'none', background: '#ff4d4f', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              ❌ Delete
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', color: '#555', fontSize: '18px', fontWeight: 'bold', borderTop: '2px solid #eee', paddingTop: '15px', textAlign: 'center' }}>
        Progress Indicator: {getStats()}
      </div>
    </div>
  );
};
export default TodoListPage;
