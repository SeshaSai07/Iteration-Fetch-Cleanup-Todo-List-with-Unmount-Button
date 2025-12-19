import React, { useState } from 'react';
import TodoList from './components/TodoList';

function App() {
  const [isMounted, setIsMounted] = useState(true);

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1>Iteration + Fetch + Cleanup</h1>
      
      {/* 4. Button to unmount/mount the list */}
      <button 
        onClick={() => setIsMounted(!isMounted)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        {isMounted ? "Unmount Todos" : "Mount Todos"}
      </button>

      <hr style={{ margin: '20px 0' }} />

      {/* Conditional Rendering logic */}
      {isMounted ? <TodoList /> : <p>The list has been unmounted. Check for alert!</p>}
    </div>
  );
}

export default App;