import React from 'react';

const TodoCard = ({ userId, title, completed }) => {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      margin: '10px auto', 
      padding: '15px', 
      maxWidth: '400px',
      borderRadius: '10px',
      textAlign: 'left',
      backgroundColor: completed ? '#d4edda' : '#f8d7da' 
    }}>
      <h3>{title}</h3>
      <p><strong>User ID:</strong> {userId}</p>
      <p><strong>Status:</strong> {completed ? "✅ Finished" : "❌ Incomplete"}</p>
    </div>
  );
};

export default TodoCard;