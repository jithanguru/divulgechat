import React, { useState } from 'react';
import { db } from './firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

function ProfileSetup({ user, setProfile }) {
    const [nickname, setNickname] = useState('');
    const [gender, setGender] = useState('Male');
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!nickname.trim()) return;

        setSaving(true);
        try {
            const profileData = {
                nickname: nickname.trim(),
                gender,
                createdAt: serverTimestamp()
            };

            await setDoc(doc(db, 'users', user.uid), profileData);
            setProfile(profileData);
        } catch (error) {
            console.error("Error saving profile:", error);
            alert("Failed to save profile. Make sure Firestore rules allow writes to users collection.");
            setSaving(false);
        }
    };

    return (
        <div className="profile-setup-container">
            <h2>Create Profile</h2>
            <p>Choose how others will see you in the secret room.</p>

            <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                    <label>Nickname</label>
                    <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="e.g. ShadowHunter"
                        maxLength={20}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>do you have stick or hole?</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value)}>
                        <option value="Male">stick</option>
                        <option value="Female">hole</option>

                    </select>
                </div>

                <button type="submit" disabled={saving || !nickname.trim()} className="save-btn">
                    {saving ? 'Entering...' : 'Enter Chat'}
                </button>
            </form>
        </div>
    );
}

export default ProfileSetup;
