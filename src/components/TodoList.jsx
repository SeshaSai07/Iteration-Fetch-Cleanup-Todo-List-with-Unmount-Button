import React, { useState, useEffect } from 'react';
import TodoCard from './TodoCard';

const TodoList = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    // 1. Fetch data on mount
    const fetchTodos = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();
        // 2. Store only the first 15 todos
        setTodos(data.slice(0, 15));
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };

    fetchTodos();

    // 5. Cleanup function: triggers when component unmounts
    return () => {
      alert("cleanup worked");
    };
  }, []); // Empty array ensures this runs once

  return (
    <div>
      <h2>Todo List</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {todos.map((todo) => (
          <TodoCard 
            key={todo.id}
            userId={todo.userId}
            title={todo.title}
            completed={todo.completed}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;