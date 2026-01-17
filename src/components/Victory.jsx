import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../utils/storage';

function Victory() {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = storage.getUserData();
    if (!data.username) {
      navigate('/');
      return;
    }
    setStats(storage.getStats());
  }, [navigate]);

  const handleRestart = () => {
    if (window.confirm('Start a new journey? This will reset your progress.')) {
      storage.reset();
      navigate('/');
    }
  };

  const handleGarage = () => {
    navigate('/garage');
  };

  if (!stats) {
    return (
      <div className="min-h-screen bg-stone-900 text-white flex items-center justify-center">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Main Victory Card */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="text-8xl mb-4 animate-pulse-pink">
            🎓
          </div>
          <h1 className="text-5xl md:text-7xl font-bold uppercase text-pink-bug text-shadow-hard mb-4">
            Victory!
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold uppercase text-neo-yellow text-shadow-hard">
            You Made It to Spokane!
          </h2>
          <p className="text-xl mt-4">
            2,800 miles completed • Ready for your WA driver's test!
          </p>
        </div>

        {/* Stats Card */}
        <div className="card mb-6 animate-slide-up">
          <h3 className="text-3xl font-bold uppercase mb-6 text-center">
            📊 Journey Statistics
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="stat">
                <span className="stat-label">🚗 Total Miles</span>
                <span className="stat-value">{stats.totalMileage}</span>
              </div>
              <div className="stat">
                <span className="stat-label">💰 Z-Coins Earned</span>
                <span className="stat-value">{stats.zCoins}</span>
              </div>
              <div className="stat">
                <span className="stat-label">📝 Quizzes Passed</span>
                <span className="stat-value">{storage.getUserData().quizzesCorrect}</span>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="stat">
                <span className="stat-label">🎯 Quiz Accuracy</span>
                <span className="stat-value">{stats.quizAccuracy}%</span>
              </div>
              <div className="stat">
                <span className="stat-label">🏁 Tracks Completed</span>
                <span className="stat-value">{stats.tracksCompleted}</span>
              </div>
              <div className="stat">
                <span className="stat-label">📅 Days Played</span>
                <span className="stat-value">{stats.daysPlayed}</span>
              </div>
            </div>
          </div>

          {/* Accuracy Grade */}
          <div className="mt-6 pt-6 border-t-4 border-black">
            <h4 className="text-xl font-bold uppercase mb-4 text-center text-neo-yellow">
              Your Grade
            </h4>
            <div className="text-center">
              <div className={`inline-block text-6xl font-bold px-8 py-4 border-4 border-black ${
                stats.quizAccuracy >= 90 ? 'bg-green-500' :
                stats.quizAccuracy >= 80 ? 'bg-neo-yellow text-black' :
                stats.quizAccuracy >= 70 ? 'bg-neo-indigo' :
                'bg-neo-red'
              }`}>
                {stats.quizAccuracy >= 90 ? 'A' :
                 stats.quizAccuracy >= 80 ? 'B' :
                 stats.quizAccuracy >= 70 ? 'C' :
                 'D'}
              </div>
              <p className="mt-4 text-lg">
                {stats.quizAccuracy >= 90 && '🌟 Excellent! You\'re ready for the test!'}
                {stats.quizAccuracy >= 80 && stats.quizAccuracy < 90 && '👍 Great job! Study a bit more for perfection.'}
                {stats.quizAccuracy >= 70 && stats.quizAccuracy < 80 && '📚 Good progress! Review the material again.'}
                {stats.quizAccuracy < 70 && '💪 Keep studying! Practice makes perfect.'}
              </p>
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="card mb-6 animate-slide-up bg-neo-indigo">
          <h3 className="text-2xl font-bold uppercase mb-4 text-center">
            🏆 Achievements Unlocked
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-stone-900 border-4 border-black">
              <div className="text-4xl mb-2">🗽</div>
              <p className="font-bold text-sm">Started in NYC</p>
            </div>
            <div className="text-center p-4 bg-stone-900 border-4 border-black">
              <div className="text-4xl mb-2">⛰️</div>
              <p className="font-bold text-sm">Crossed Mountains</p>
            </div>
            <div className="text-center p-4 bg-stone-900 border-4 border-black">
              <div className="text-4xl mb-2">🧟</div>
              <p className="font-bold text-sm">Survived Zombies</p>
            </div>
            <div className="text-center p-4 bg-stone-900 border-4 border-black">
              <div className="text-4xl mb-2">🎓</div>
              <p className="font-bold text-sm">Reached Spokane</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-4 animate-slide-up">
          <button
            onClick={handleGarage}
            className="btn-indigo w-full"
          >
            🏠 Return to Garage
          </button>
          <button
            onClick={handleRestart}
            className="btn-yellow w-full"
          >
            🔄 Start New Journey
          </button>
        </div>

        {/* Share Message */}
        <div className="mt-6 text-center text-sm text-gray-400 animate-slide-up">
          <p>🎉 Congratulations! You're now ready for the Washington State driver's test!</p>
          <p className="mt-2">Share your achievement with friends and help them learn too!</p>
        </div>
      </div>
    </div>
  );
}

export default Victory;
