import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import SignIn from './SignIn';
import Chat from './Chat';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <div className="loading">Loading connection...</div>;

  return (
    <div className="App">
      <header>
        <h1>Divulge chat</h1>
        {user && <span className="user-id">ID: {user.uid.slice(0, 5)}...</span>}
      </header>
      <main>
        {user ? <Chat user={user} /> : <SignIn />}
      </main>
    </div>
  );
}

export default App;