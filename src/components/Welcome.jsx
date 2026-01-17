import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../utils/storage';

function Welcome() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = storage.getUserData();
    if (data.username) {
      setUserData(data);
    }
  }, []);

  const handleStart = () => {
    if (!username.trim() && !userData) {
      alert('Please enter your name!');
      return;
    }
    
    if (username.trim()) {
      storage.setUsername(username.trim());
    }
    
    navigate('/garage');
  };

  const handleContinue = () => {
    navigate('/garage');
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all progress?')) {
      storage.reset();
      setUserData(null);
      setUsername('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold uppercase mb-4 text-pink-bug text-shadow-hard">
            🚗 K-Pop Zombie 🧟
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold uppercase text-neo-yellow text-shadow-hard">
            Road Warrior
          </h2>
          <p className="text-xl mt-4 text-white">
            Washington State Driver's Education
          </p>
          <p className="text-sm mt-2 text-gray-400">
            🎵 Drive • Learn • Survive • Pass Your Test 🎓
          </p>
        </div>

        <div className="card animate-slide-up">
          {userData && userData.username ? (
            <div className="text-center">
              <h3 className="text-3xl font-bold uppercase mb-6">
                Welcome Back, {userData.username}! 👋
              </h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6 text-left">
                <div className="stat">
                  <span className="stat-label">Miles</span>
                  <span className="stat-value">{userData.mileage}/2800</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Z-Coins</span>
                  <span className="stat-value">💰 {userData.zCoins}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Quizzes</span>
                  <span className="stat-value">{userData.quizzesCorrect}/{userData.quizzesAttempted}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Progress</span>
                  <span className="stat-value">{Math.round((userData.mileage / 2800) * 100)}%</span>
                </div>
              </div>

              <button 
                onClick={handleContinue}
                className="btn-pink w-full mb-4"
              >
                Continue Journey
              </button>
              
              <button 
                onClick={handleReset}
                className="btn-red w-full"
              >
                Reset Progress
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-2xl font-bold uppercase mb-4 text-center">
                Start Your Journey
              </h3>
              
              <div className="mb-6">
                <label className="block text-neo-yellow font-bold uppercase mb-2">
                  Enter Your Name:
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                  placeholder="The Slayer"
                  className="input"
                  maxLength={20}
                />
              </div>

              <button 
                onClick={handleStart}
                className="btn-pink w-full"
              >
                Start Adventure 🚗
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          <p>🎮 Pure frontend • No backend • Data saved in browser</p>
          <p className="mt-2">🧟 Features K-Pop zombies, educational quizzes, and 2800 miles of adventure!</p>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
