
import React from 'react';

function Message({ count }) {
  return (
    <div className="message-container">
      <h3>Monitoramento do Contador</h3>
      <p>O valor atual do contador é: <strong>{count}</strong></p>
    </div>
  );
}

export default Message;