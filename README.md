# 🚗🧟 K-Pop Zombie Road Warrior

**Washington State Driver's Education Game**

A fun, interactive web-based driving education game featuring:
- 2800-mile journey from New York to Spokane, WA
- Educational quizzes based on WA State driver's test
- K-Pop zombie survival mode
- TORCS racing simulator track integration
- 100% frontend - no backend required!

## 🎮 Features

- **Pure Frontend**: No backend, no database, runs entirely in browser
- **LocalStorage**: Progress saved automatically
- **GitHub Pages Ready**: Deploy instantly
- **Mobile Friendly**: Touch controls for driving
- **21 Realistic Tracks**: Using TORCS racing simulator tracks
- **Educational Content**: WA State driver's test preparation
- **Neo-Brutalist UI**: Bold, colorful, fun design

## 🚀 Quick Start

### Option 1: Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview
```

### Option 2: Deploy to GitHub Pages

```bash
# 1. Create GitHub repo: kpop-zombie-driver-ed
# 2. Update package.json homepage field
# 3. Install and deploy:

npm install
npm run deploy
```

Your game will be live at: `https://yourusername.github.io/kpop-zombie-driver-ed/`

## 📁 Project Structure

```
kpop-zombie-driver-ed/
├── public/
│   └── assets/           # Place TORCS assets here
│       ├── tracks/       # 21 race tracks
│       ├── cars/         # 42 car models
│       └── textures/     # Track textures
├── src/
│   ├── components/       # React components
│   ├── data/            # Game data (routes, vehicles, quizzes)
│   ├── utils/           # LocalStorage & helpers
│   └── styles/          # Tailwind CSS
├── index.html
├── package.json
└── README.md
```

## 🎯 Game Flow

1. **Welcome Screen**: Enter name or continue saved game
2. **Garage**: View Pink Bug Beast stats, purchase upgrades
3. **Drive**: 3D driving with touch/keyboard controls
4. **Quiz Events**: Educational questions every 20 miles
5. **Victory**: Complete 2800 miles, ready for WA driver's test!

## 🗺️ Journey Route

| Miles | City | Track | Scenario |
|-------|------|-------|----------|
| 0 | New York | street-1 | Urban driving |
| 300 | Syracuse | spring | Downtown |
| 600 | Cleveland | a-speedway | I-90 highway |
| 900 | Chicago | c-speedway | Expressway |
| 1500 | Minneapolis | g-speedway | Oil change |
| 1800 | Fargo | alpine-1 | Mountains |
| 2400 | Butte | mixed-2 | 🧟 ZOMBIES! |
| 2800 | Spokane | spring | Final exam |

## 🛠️ Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Tailwind CSS** - Styling
- **LocalStorage API** - Data persistence
- **GitHub Pages** - Hosting

## 🎨 Design System

**Neo-Brutalism**: Bold borders, bright colors, hard shadows
- **Pink Bug**: #ffb6c1 (Light pink)
- **Neo Pink**: #ec4899
- **Neo Yellow**: #facc15
- **Neo Indigo**: #6366f1
- **Stone Dark**: #1c1917

## 📝 Data Persistence

All data stored in browser's LocalStorage:
- Username
- Current mileage
- Total mileage
- Z-Coins (currency)
- Upgrades purchased
- Quiz scores
- Completed tracks

**Export/Import**: Users can backup their progress as JSON.

## 🚀 Deployment

### GitHub Pages (Recommended)

```bash
# 1. Create repo on GitHub
# 2. Update vite.config.js base URL
# 3. Deploy:

npm run deploy
```

### Other Hosting

Build the project and upload the `dist/` folder to any static host:
- Netlify
- Vercel
- Cloudflare Pages
- Any static web server

## 🎓 Educational Content

Based on Washington State driver's test material:
- Road signs
- Right of way rules
- Speed limits
- Weather conditions
- Emergency procedures
- Vehicle maintenance
- Safe driving practices

## 🧟 K-Pop Zombie Mode

At mile 2400 (Butte, MT), encounter K-Pop zombies!
- Special music
- Obstacle avoidance
- Bonus Z-Coins
- Easter eggs

## 📱 Controls

**Desktop**:
- Arrow Keys: Steer
- Space: Brake
- Enter: Gas

**Mobile**:
- Touch & Drag: Steer
- Drag Up: Gas
- Drag Down: Brake

## 🏆 Achievements

- First 100 miles
- Pass first quiz
- Reach Minneapolis (oil change)
- Survive zombie mode
- Complete journey to Spokane
- Perfect quiz streak

## 🤝 Contributing

This is an educational project! Feel free to:
- Add more quiz questions
- Create new tracks
- Improve graphics
- Fix bugs
- Add features

## 📄 License

MIT License - Feel free to use for educational purposes!

## 🙏 Credits

- **TORCS**: Racing simulator tracks & assets
- **Three.js**: 3D graphics engine
- **React**: UI framework
- **Tailwind**: CSS framework

## 📧 Support

Questions? Issues? Suggestions?
- Open an issue on GitHub
- Check the Wiki for FAQs

---

**Made with 💖 for Washington State driver's education**

**Good luck on your driver's test! 🎓🚗**
