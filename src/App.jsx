import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import SignIn from './SignIn';
import Chat from './Chat';
import ProfileSetup from './ProfileSetup';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Check if user already has a profile
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data());
          } else {
            setProfile(null);
          }
        } catch (error) {
          console.error("Error fetching profile:", error);
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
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
        {!user ? (
          <SignIn />
        ) : !profile ? (
          <ProfileSetup user={user} setProfile={setProfile} />
        ) : (
          <Chat user={user} profile={profile} />
        )}
      </main>
    </div>
  );
}

export default App;