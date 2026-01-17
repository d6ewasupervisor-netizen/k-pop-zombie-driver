import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../utils/storage';
import { routeMilestones } from '../data/route';

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = storage.getUserData();
    if (!data.username) {
      navigate('/');
      return;
    }
    setUserData(data);
    setStats(storage.getStats());
  }, [navigate]);

  const handleBack = () => {
    navigate('/garage');
  };

  const handleExportData = () => {
    const data = storage.export();
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `kpop-zombie-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleResetProgress = () => {
    if (window.confirm('⚠️ Are you sure you want to reset ALL progress? This cannot be undone!')) {
      if (window.confirm('Really? All miles, coins, and quizzes will be lost!')) {
        storage.reset();
        navigate('/');
      }
    }
  };

  if (!userData || !stats) {
    return (
      <div className="min-h-screen bg-stone-900 text-white flex items-center justify-center">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  const currentLocation = routeMilestones.reduce((prev, curr) => 
    userData.mileage >= curr.mile && curr.mile > prev.mile ? curr : prev, 
    routeMilestones[0]
  );

  const progressPercent = Math.round((userData.mileage / 2800) * 100);
  const nextMilestone = routeMilestones.find(m => m.mile > userData.mileage);

  return (
    <div className="min-h-screen bg-stone-900 text-white p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold uppercase text-neo-yellow text-shadow-hard">
            📊 Dashboard
          </h1>
          <button onClick={handleBack} className="btn-indigo">
            ← Back to Garage
          </button>
        </div>

        {/* User Info Card */}
        <div className="card mb-6 bg-neo-indigo animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">{userData.username}</h2>
              <p className="text-neo-yellow">The Slayer • Pink Bug Beast Driver</p>
            </div>
            <div className="text-6xl">
              🚗
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="card bg-stone-800 animate-slide-up">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">Journey Progress</h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-bug mb-2">
                {progressPercent}%
              </div>
              <div className="w-full bg-black border-4 border-black h-6 mb-4">
                <div 
                  className="h-full gradient-pink"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-sm text-gray-400">
                {userData.mileage} / 2,800 miles
              </p>
            </div>
          </div>

          <div className="card bg-stone-800 animate-slide-up">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">Quiz Performance</h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-400 mb-2">
                {stats.quizAccuracy}%
              </div>
              <p className="text-lg mb-2">
                {userData.quizzesCorrect} / {userData.quizzesAttempted}
              </p>
              <p className="text-sm text-gray-400">
                Correct Answers
              </p>
            </div>
          </div>

          <div className="card bg-stone-800 animate-slide-up">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">Z-Coins</h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-neo-yellow mb-2">
                💰 {userData.zCoins}
              </div>
              <p className="text-sm text-gray-400">
                Total Coins Earned
              </p>
            </div>
          </div>
        </div>

        {/* Current Location */}
        <div className="card mb-6 animate-slide-up">
          <h3 className="text-2xl font-bold uppercase mb-4">📍 Current Location</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{currentLocation.emoji}</span>
                <div>
                  <h4 className="text-2xl font-bold">{currentLocation.city}</h4>
                  <p className="text-gray-400">{currentLocation.desc}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neo-yellow">Mile Marker:</span>
                  <span className="font-bold">{currentLocation.mile}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neo-yellow">Weather:</span>
                  <span className="font-bold">{currentLocation.weather}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neo-yellow">Track:</span>
                  <span className="font-bold">{currentLocation.torcsTrack}</span>
                </div>
              </div>
            </div>

            {nextMilestone && (
              <div className="border-l-4 border-black pl-6">
                <h4 className="text-xl font-bold mb-3 text-neo-yellow">Next Milestone</h4>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{nextMilestone.emoji}</span>
                  <div>
                    <h5 className="text-lg font-bold">{nextMilestone.city}</h5>
                    <p className="text-sm text-gray-400">{nextMilestone.mile} miles</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-2">{nextMilestone.desc}</p>
                <div className="text-sm">
                  <span className="text-neo-yellow">Distance:</span> {nextMilestone.mile - userData.mileage} miles to go
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="card animate-slide-up">
            <h3 className="text-2xl font-bold uppercase mb-4">🎮 Playing Stats</h3>
            <div className="space-y-3">
              <div className="stat">
                <span className="stat-label">Days Played</span>
                <span className="stat-value">{stats.daysPlayed}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Tracks Completed</span>
                <span className="stat-value">{stats.tracksCompleted}</span>
              </div>
              <div className="stat">
                <span className="stat-label">First Played</span>
                <span className="stat-value text-base">{new Date(userData.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Last Played</span>
                <span className="stat-value text-base">{new Date(userData.lastPlayed).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="card animate-slide-up">
            <h3 className="text-2xl font-bold uppercase mb-4">⚙️ Vehicle Upgrades</h3>
            <div className="space-y-3">
              <div className="stat">
                <span className="stat-label">🎯 Handling</span>
                <span className="stat-value">+{userData.upgrades.handling || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">⛽ Fuel</span>
                <span className="stat-value">+{userData.upgrades.fuel || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">🛡️ Durability</span>
                <span className="stat-value">+{userData.upgrades.durability || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">⚡ Speed</span>
                <span className="stat-value">+{userData.upgrades.speed || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="card animate-slide-up">
          <h3 className="text-2xl font-bold uppercase mb-4">🔧 Actions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={handleExportData}
              className="btn-green w-full"
            >
              💾 Export Data
            </button>
            <button
              onClick={() => {
                const data = storage.getUserData();
                console.log('User Data:', data);
                alert('Check browser console for data!');
              }}
              className="btn-indigo w-full"
            >
              👁️ View Data
            </button>
            <button
              onClick={handleResetProgress}
              className="btn-red w-full"
            >
              🗑️ Reset Progress
            </button>
          </div>
          <p className="text-xs text-gray-400 text-center mt-4">
            💡 Data is stored in your browser's LocalStorage. Export regularly to backup your progress!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
