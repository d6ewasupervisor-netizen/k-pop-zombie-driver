// LocalStorage utility - replaces Firebase database
// All data stored in browser, no backend needed!

const STORAGE_KEY = 'kpop_zombie_driver_ed';

// Default user data structure
const DEFAULT_USER = {
  username: '',
  selectedVehicle: 'Pink Bug Beast',
  mileage: 0,
  totalMileage: 0,
  quizzesAttempted: 0,
  quizzesCorrect: 0,
  zCoins: 0,
  upgrades: {},
  pitStops: [],
  completedTracks: [],
  highScores: {},
  achievements: [],
  createdAt: new Date().toISOString(),
  lastPlayed: new Date().toISOString()
};

export const storage = {
  // Initialize storage
  init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USER));
    }
  },

  // Get all user data
  getUserData() {
    this.init();
    const data = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(data);
  },

  // Update user data
  updateUserData(updates) {
    const current = this.getUserData();
    const updated = {
      ...current,
      ...updates,
      lastPlayed: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  // Set username
  setUsername(username) {
    return this.updateUserData({ username });
  },

  // Update mileage
  updateMileage(mileage) {
    const current = this.getUserData();
    return this.updateUserData({
      mileage,
      totalMileage: Math.max(current.totalMileage, mileage)
    });
  },

  // Add Z-Coins
  addZCoins(amount) {
    const current = this.getUserData();
    return this.updateUserData({
      zCoins: current.zCoins + amount
    });
  },

  // Record quiz attempt
  recordQuiz(isCorrect) {
    const current = this.getUserData();
    return this.updateUserData({
      quizzesAttempted: current.quizzesAttempted + 1,
      quizzesCorrect: current.quizzesCorrect + (isCorrect ? 1 : 0),
      zCoins: current.zCoins + (isCorrect ? 10 : 0)
    });
  },

  // Purchase upgrade
  purchaseUpgrade(upgradeType, cost, boost) {
    const current = this.getUserData();
    if (current.zCoins < cost) {
      return { success: false, message: 'Not enough Z-Coins!' };
    }

    const newUpgrades = {
      ...current.upgrades,
      [upgradeType]: (current.upgrades[upgradeType] || 0) + boost
    };

    this.updateUserData({
      upgrades: newUpgrades,
      zCoins: current.zCoins - cost
    });

    return { success: true };
  },

  // Complete a track
  completeTrack(trackName, score) {
    const current = this.getUserData();
    const completedTracks = [...current.completedTracks];
    
    if (!completedTracks.includes(trackName)) {
      completedTracks.push(trackName);
    }

    const highScores = { ...current.highScores };
    if (!highScores[trackName] || score > highScores[trackName]) {
      highScores[trackName] = score;
    }

    return this.updateUserData({
      completedTracks,
      highScores
    });
  },

  // Set pit stops
  setPitStops(stops) {
    return this.updateUserData({ pitStops: stops });
  },

  // Reset progress (for testing/new game)
  reset() {
    const username = this.getUserData().username;
    const newData = {
      ...DEFAULT_USER,
      username,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    return newData;
  },

  // Export data (for backup)
  export() {
    return this.getUserData();
  },

  // Import data (from backup)
  import(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  },

  // Get stats
  getStats() {
    const data = this.getUserData();
    return {
      mileage: data.mileage,
      totalMileage: data.totalMileage,
      zCoins: data.zCoins,
      quizAccuracy: data.quizzesAttempted > 0 
        ? Math.round((data.quizzesCorrect / data.quizzesAttempted) * 100)
        : 0,
      tracksCompleted: data.completedTracks.length,
      daysPlayed: this.getDaysPlayed(data.createdAt, data.lastPlayed)
    };
  },

  // Helper: Calculate days played
  getDaysPlayed(created, lastPlayed) {
    const start = new Date(created);
    const end = new Date(lastPlayed);
    const diff = Math.abs(end - start);
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
};

// Initialize on load
storage.init();

export default storage;
