import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Receiver() {
  const [password, setPassword] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1. Load ID from URL
  useEffect(() => {
    try {
      const hash = window.location.hash.substring(1); 
      if (hash) {
        const json = JSON.parse(atob(hash));
        setCollectionId(json.collectionName);
      }
    } catch (e) {}
  }, []);

  // 2. The Loop: Ask for messages every 2 seconds
  useEffect(() => {
    let interval = null;
    if (isLoggedIn && collectionId && password) {
      interval = setInterval(fetchMessages, 2000); // Check every 2s
    }
    return () => clearInterval(interval);
  }, [isLoggedIn, collectionId, password]);

  const fetchMessages = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/read', {
        password, collection: collectionId
      });
      if (res.data.messages) {
        setChatLog(res.data.messages);
      }
    } catch (e) { console.log(e); }
  };

  const handleSend = async () => {
    if(!newMessage) return;
    await axios.post('http://localhost:5000/api/send', {
      password, collection: collectionId, message: newMessage
    });
    setNewMessage('');
    fetchMessages(); // Update immediately
  };

  if (!isLoggedIn) {
    return (
      <div className="card">
        <h2>Join Chat</h2>
        <input type="text" placeholder="Enter Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button onClick={() => setIsLoggedIn(true)}>Enter Room</button>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Secret Chat Room</h2>
      
      {/* Chat History Box */}
      <div style={{ 
        height: '300px', overflowY: 'scroll', border: '1px solid #444', 
        padding: '10px', marginBottom: '10px', textAlign: 'left', background: '#222' 
      }}>
        {chatLog.map((msg, index) => (
          <div key={index} style={{ marginBottom: '8px', padding: '5px', background: '#333', borderRadius: '5px' }}>
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={newMessage} 
          onChange={e=>setNewMessage(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1 }}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default Receiver;