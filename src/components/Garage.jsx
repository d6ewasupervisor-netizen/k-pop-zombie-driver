import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../utils/storage';
import { vehicles, upgrades } from '../data/vehicles';
import { routeMilestones } from '../data/route';

function Garage() {
  const [userData, setUserData] = useState(null);
  const [selectedVehicle] = useState(vehicles[0]); // Always Pink Bug Beast
  const navigate = useNavigate();

  useEffect(() => {
    // Load user data from LocalStorage
    const data = storage.getUserData();
    setUserData(data);

    // If no username, redirect to welcome
    if (!data.username) {
      navigate('/');
    }
  }, [navigate]);

  const handleStartDrive = () => {
    navigate('/drive');
  };

  const handlePurchaseUpgrade = (upgrade) => {
    const result = storage.purchaseUpgrade(upgrade.type, upgrade.cost, upgrade.boost);
    
    if (result.success) {
      // Reload user data to show updated values
      setUserData(storage.getUserData());
    } else {
      alert(result.message);
    }
  };

  const handleViewDashboard = () => {
    navigate('/dashboard');
  };

  const handleLogout = () => {
    if (window.confirm('Return to welcome screen?')) {
      navigate('/');
    }
  };

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-900">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  // Calculate stats with upgrades
  const statsWithUpgrades = {
    handling: selectedVehicle.stats.handling + (userData.upgrades.handling || 0),
    fuel: selectedVehicle.stats.fuel + (userData.upgrades.fuel || 0),
    durability: selectedVehicle.stats.durability + (userData.upgrades.durability || 0),
    speed: selectedVehicle.stats.speed + (userData.upgrades.speed || 0)
  };

  // Get current location based on mileage
  const currentLocation = routeMilestones.reduce((prev, curr) => 
    userData.mileage >= curr.mile && curr.mile > prev.mile ? curr : prev, 
    routeMilestones[0]
  );

  const progressPercent = Math.round((userData.mileage / 2800) * 100);

  return (
    <div className="min-h-screen p-4 bg-stone-900 text-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold uppercase text-pink-bug text-shadow-hard">
            🏠 The Garage
          </h1>
          <button 
            onClick={handleLogout}
            className="btn-red"
          >
            Exit
          </button>
        </div>

        {/* User Stats Bar */}
        <div className="card mb-6 bg-stone-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat">
              <span className="stat-label">Miles</span>
              <span className="stat-value">{userData.mileage}/2800</span>
            </div>
            <div className="stat">
              <span className="stat-label">Progress</span>
              <span className="stat-value">{progressPercent}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Z-Coins</span>
              <span className="stat-value">💰 {userData.zCoins}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Location</span>
              <span className="stat-value text-base">{currentLocation.emoji} {currentLocation.city}</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vehicle Card */}
          <div className="card animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-3xl font-bold uppercase">{selectedVehicle.emoji} {selectedVehicle.name}</h2>
            </div>
            
            <p className="text-neo-yellow mb-2 font-bold">{selectedVehicle.type}</p>
            <p className="mb-4 text-gray-300">{selectedVehicle.desc}</p>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-neo-yellow">🎯 Handling:</span>
                <span className="text-2xl font-bold">{statsWithUpgrades.handling}/20</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neo-yellow">⛽ Fuel:</span>
                <span className="text-2xl font-bold">{statsWithUpgrades.fuel}/200</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neo-yellow">🛡️ Durability:</span>
                <span className="text-2xl font-bold">{statsWithUpgrades.durability}/150</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-neo-yellow">⚡ Speed:</span>
                <span className="text-2xl font-bold">{statsWithUpgrades.speed}/120</span>
              </div>
            </div>

            <div className="border-t-4 border-black pt-4">
              <h3 className="text-sm font-bold uppercase mb-2 text-neo-yellow">Features:</h3>
              <ul className="text-sm space-y-1 text-gray-300">
                {selectedVehicle.features.map((feature, i) => (
                  <li key={i}>• {feature}</li>
                ))}
              </ul>
            </div>

            <button 
              onClick={handleStartDrive}
              className="btn-pink w-full mt-6 text-xl"
            >
              🚗 Start Drive
            </button>
          </div>

          {/* Upgrades Card */}
          <div className="card animate-slide-up">
            <h2 className="text-3xl font-bold uppercase mb-6">⚙️ Upgrades Shop</h2>
            
            <div className="space-y-4">
              {upgrades.map((upgrade) => (
                <div key={upgrade.type} className="border-4 border-black p-4 bg-stone-800">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold uppercase">
                        {upgrade.emoji} {upgrade.desc}
                      </h3>
                      <p className="text-sm text-gray-400">
                        +{upgrade.boost} {upgrade.type}
                      </p>
                    </div>
                    <span className="text-2xl font-bold text-neo-yellow">
                      💰 {upgrade.cost}
                    </span>
                  </div>
                  <button
                    onClick={() => handlePurchaseUpgrade(upgrade)}
                    disabled={userData.zCoins < upgrade.cost}
                    className={`w-full ${userData.zCoins < upgrade.cost ? 'btn bg-gray-600 cursor-not-allowed' : 'btn-yellow'}`}
                  >
                    {userData.zCoins < upgrade.cost ? '🔒 Not Enough Coins' : '💰 Purchase'}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 border-4 border-black bg-neo-indigo">
              <p className="text-center text-sm">
                💡 <strong>Tip:</strong> Earn Z-Coins by answering quiz questions correctly!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="card bg-stone-800">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">📊 Quiz Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Attempted:</span>
                <span className="font-bold">{userData.quizzesAttempted}</span>
              </div>
              <div className="flex justify-between">
                <span>Correct:</span>
                <span className="font-bold text-green-400">{userData.quizzesCorrect}</span>
              </div>
              <div className="flex justify-between">
                <span>Accuracy:</span>
                <span className="font-bold">
                  {userData.quizzesAttempted > 0 
                    ? Math.round((userData.quizzesCorrect / userData.quizzesAttempted) * 100)
                    : 0}%
                </span>
              </div>
            </div>
          </div>

          <div className="card bg-stone-800">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">🎯 Progress</h3>
            <div className="w-full bg-black border-4 border-black h-8 mb-2">
              <div 
                className="h-full gradient-pink flex items-center justify-center text-black font-bold"
                style={{ width: `${progressPercent}%` }}
              >
                {progressPercent > 10 && `${progressPercent}%`}
              </div>
            </div>
            <p className="text-sm text-center text-gray-400">
              {2800 - userData.mileage} miles to Spokane, WA
            </p>
          </div>

          <div className="card bg-stone-800">
            <h3 className="text-xl font-bold uppercase mb-4 text-neo-yellow">🎮 Actions</h3>
            <button 
              onClick={handleViewDashboard}
              className="btn-indigo w-full mb-2"
            >
              📊 View Dashboard
            </button>
            <button 
              onClick={() => {
                const data = storage.export();
                console.log('Backup data:', data);
                alert('Check console for backup data!');
              }}
              className="btn bg-stone-700 border-stone-600 w-full"
            >
              💾 Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Garage;
