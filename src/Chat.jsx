import React, { useState, useEffect, useRef } from 'react';
import { db } from './firebase';
import { collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from 'firebase/firestore';

function Chat({ user, profile }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const bottomRef = useRef();

  // Fetch messages in real-time
  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('createdAt'), limit(50));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedMessages = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setMessages(fetchedMessages);
    });

    return unsubscribe;
  }, []);

  // Auto-scroll to the bottom when a new message arrives
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const { uid } = user;

    // Send message to Firestore
    await addDoc(collection(db, 'messages'), {
      text: newMessage,
      createdAt: serverTimestamp(),
      uid,
      nickname: profile.nickname,
      gender: profile.gender
    });

    setNewMessage('');
  };

  const getGenderIcon = (gender) => {
    if (gender === 'Male') return '🧔🏻';
    if (gender === 'Female') return '👩🏻‍🦰';
    return '⚧️';
  };

  return (
    <div className="chat-room">
      <div className="messages-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.uid === user.uid ? 'sent' : 'received'}`}>
            <div className="message-header">
              <span className="message-nickname">{msg.nickname || 'Anonymous'}</span>
              <span className="message-gender">{getGenderIcon(msg.gender)}</span>
            </div>
            <div className="message">
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <form onSubmit={sendMessage} className="message-form">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type an anonymous message..."
          required
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Chat;