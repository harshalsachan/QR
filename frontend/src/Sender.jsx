import React, { useState } from 'react';
import axios from 'axios';

function Sender() {
  const [senderMessage, setSenderMessage] = useState('');
  const [senderPassword, setSenderPassword] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');

  const handleGenerate = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/scanqr', {
        message: senderMessage,
        password: senderPassword
      });
      
      // The backend returns a full URL. 
      // We want to make sure it points to OUR frontend Receiver page, not the backend API.
      // We extract the hash part (the #... stuff)
      const fullBackendUrl = response.data.url;
      const hashPart = fullBackendUrl.split('#')[1];
      
      // Construct the link for the Receiver Page
      const frontendLink = `${window.location.origin}/receive#${hashPart}`;
      
      setGeneratedLink(frontendLink);
    } catch (error) {
      console.error("Error generating:", error);
      alert('Failed to connect to backend');
    }
  };

  return (
    <div className="card">
      <h2>1. Send a Secret Message</h2>
      <input 
        type="text" 
        placeholder="Secret Message" 
        value={senderMessage}
        onChange={(e) => setSenderMessage(e.target.value)} 
      />
      <br /><br />
      <input 
        type="text" 
        placeholder="Set a Password" 
        value={senderPassword}
        onChange={(e) => setSenderPassword(e.target.value)} 
      />
      <br /><br />
      <button onClick={handleGenerate}>Generate Link</button>

      {generatedLink && (
        <div style={{ marginTop: '20px', background: '#2a2a2a', padding: '15px', wordBreak: 'break-all' }}>
          <p style={{color: '#4caf50'}}>Link Generated!</p>
          <small>Share this with your friend:</small>
          <br/>
          <a href={generatedLink} style={{color: '#61dafb'}} target="_blank" rel="noopener noreferrer">
            {generatedLink}
          </a>
        </div>
      )}
    </div>
  );
}

export default Sender;