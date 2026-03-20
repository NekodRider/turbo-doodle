import React, { useState } from 'react';

const TodoListPage = () => {
  let initialTodos = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Master Vibe Coding", completed: true },
    { id: 3, text: "Update Resume", completed: false }
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [inputValue, setInputValue] = useState('');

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

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', fontFamily: 'system-ui' }}> 
      <h1 style={{ fontSize: '32px' }}>My Tasks</h1>
      
      <div style={{ display: 'flex', marginBottom: '30px' }}>
        <input 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          style={{ flex: 1, padding: '12px', fontSize: '16px', border: '1px solid #ccc' }}
        />
        <button onClick={addTodo} style={{ padding: '0 24px', background: '#000', color: '#fff' }}>
          Add
        </button>
      </div>

      <div>
        {todos.map((todo, idx) => ( 
          <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', padding: '15px', border: '1px solid #eee', background: todo.completed ? '#f9f9f9' : '#fff' }}>
            <input 
              type="checkbox" 
              defaultChecked={todo.completed} 
              onChange={() => toggleTodo(todo.id)} 
              style={{ marginRight: '15px', width: '20px', height: '20px' }}
            />
            <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#999' : '#000', fontSize: '18px' }}>
              {todo.text}
            </span>
            <button onClick={() => removeTodo(idx)} style={{ color: 'red', border: 'none', background: 'transparent', cursor: 'pointer' }}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', color: '#666', fontSize: '18px', fontWeight: 'bold' }}>
        Progress: {getStats()}
      </div>
    </div>
  );
};
export default TodoListPage;
