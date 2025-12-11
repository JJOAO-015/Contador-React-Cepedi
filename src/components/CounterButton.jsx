
import React from 'react';

function CounterButton({ onClick, label }) {
  return (
    <button onClick={onClick} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
      {label}
    </button>
  );
}

export default CounterButton;