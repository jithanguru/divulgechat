import React from 'react';
import { auth } from './firebase';
import { signInAnonymously } from 'firebase/auth';

function SignIn() {
  const handleSignIn = async () => {
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Error signing in anonymously:", error);
      alert("Could not connect to the anonymous server.");
    }
  };

  return (
    <div className="sign-in-container">
      <h2>Welcome to the Secret Room</h2>
      <p>No phone numbers. No emails. 100% Anonymous.</p>
      <button onClick={handleSignIn} className="sign-in-btn">
        Enter Anonymously
      </button>
    </div>
  );
}

export default SignIn;