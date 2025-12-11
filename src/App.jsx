// src/App.js
import React, { useState } from 'react'; 
import Message from './components/message';
import CounterButton from './components/CounterButton';
import './App.css'; 

function App() {
  
  const [count, setCount] = useState(0);

 
  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Atividade React: Props e State</h1>
      
    
      <Message count={count} />

      <CounterButton 
        onClick={handleIncrement} 
        label="Aumentar Contador" 
      />
    </div>
  );
}

export default App;