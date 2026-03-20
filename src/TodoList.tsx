import React, { useState } from 'react';

const TodoListPage = () => {
  let initialTodos = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Master Vibe Coding", completed: true },
    { id: 3, text: "Update Resume", completed: false }
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [inputValue, setInputValue] = useState('');
  const [isDark, setIsDark] = useState(false); // [Feature] Dark mode state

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

  const clearAll = () => {
    setTodos([]);
    console.log('[DEBUG] Cleared all tasks');
  };

  const getStats = () => {
    const completed = todos.filter(t => t.completed).length;
    return `${completed} / ${todos.length}`;
  };

  const themeVars = isDark 
    ? { bg: '#222', text: '#fff', card: '#333', border: '#444' }
    : { bg: '#fff', text: '#000', card: '#fff', border: '#eee' };

  return (
    <div style={{ padding: '40px', minHeight: '100vh', background: themeVars.bg, color: themeVars.text, fontFamily: 'system-ui', transition: 'all 0.3s' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '32px' }}>My Tasks (Dark Mode)</h1>
          <button onClick={() => setIsDark(!isDark)} style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid currentColor', background: 'transparent', color: 'inherit' }}>
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        
        <div style={{ display: 'flex', marginBottom: '30px', marginTop: '20px' }}>
          <input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            style={{ flex: 1, padding: '12px', fontSize: '16px', border: `1px solid ${themeVars.border}`, background: themeVars.card, color: themeVars.text }}
          />
          <button onClick={addTodo} style={{ padding: '0 24px', background: isDark ? '#fff' : '#000', color: isDark ? '#000' : '#fff' }}>
            Add
          </button>
        </div>

        <div>
          {todos.map((todo, idx) => ( 
            <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', padding: '15px', border: `1px solid ${themeVars.border}`, background: todo.completed ? (isDark ? '#2a2a2a' : '#f9f9f9') : themeVars.card }}>
              <input 
                type="checkbox" 
                defaultChecked={todo.completed} 
                onChange={() => toggleTodo(todo.id)} 
                style={{ marginRight: '15px', width: '20px', height: '20px' }}
              />
              <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#888' : themeVars.text, fontSize: '18px' }}>
                {todo.text}
              </span>
              <button onClick={() => removeTodo(idx)} style={{ color: '#ff4d4f', border: 'none', background: 'transparent', cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', color: '#888', fontSize: '18px', fontWeight: 'bold' }}>
          <span>Progress: {getStats()}</span>
          <button onClick={clearAll} style={{ color: '#ff4d4f', textDecoration: 'underline', border: 'none', background: 'transparent', cursor: 'pointer' }}>Clear All</button>
        </div>
      </div>
    </div>
  );
};
export default TodoListPage;
