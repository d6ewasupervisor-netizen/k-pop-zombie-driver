// Complete route from New York to Spokane mapped to TORCS tracks

export const routeMilestones = [
  { 
    mile: 0, 
    city: 'New York, NY', 
    weather: 'rain', 
    torcsTrack: 'street-1',
    desc: 'Urban neighborhood with stop signs',
    scenario: 'city_driving',
    emoji: '🏙️'
  },
  { 
    mile: 300, 
    city: 'Syracuse, NY', 
    weather: 'sun', 
    torcsTrack: 'spring',
    desc: 'Technical street circuit',
    scenario: 'downtown_navigation',
    emoji: '🌆'
  },
  { 
    mile: 600, 
    city: 'Cleveland, OH', 
    weather: 'rain', 
    torcsTrack: 'a-speedway',
    desc: 'Interstate highway I-90',
    scenario: 'highway_merging',
    emoji: '🛣️'
  },
  { 
    mile: 900, 
    city: 'Chicago, IL', 
    weather: 'wind', 
    torcsTrack: 'c-speedway',
    desc: 'Urban expressway',
    scenario: 'heavy_traffic',
    emoji: '🌃'
  },
  { 
    mile: 1200, 
    city: 'Madison, WI', 
    weather: 'sun', 
    torcsTrack: 'e-speedway',
    desc: 'Rural interstate',
    scenario: 'open_road',
    emoji: '🌾'
  },
  { 
    mile: 1500, 
    city: 'Minneapolis, MN', 
    weather: 'rain', 
    torcsTrack: 'g-speedway',
    desc: 'MAINTENANCE STOP - Oil Change',
    scenario: 'pit_stop',
    emoji: '🔧'
  },
  { 
    mile: 1800, 
    city: 'Fargo, ND', 
    weather: 'wind', 
    torcsTrack: 'alpine-1',
    desc: 'Rolling hills',
    scenario: 'elevation_changes',
    emoji: '⛰️'
  },
  { 
    mile: 2100, 
    city: 'Billings, MT', 
    weather: 'sun', 
    torcsTrack: 'alpine-2',
    desc: 'High elevation pass',
    scenario: 'altitude_driving',
    emoji: '🏔️'
  },
  { 
    mile: 2400, 
    city: 'Butte, MT', 
    weather: 'fog', 
    torcsTrack: 'mixed-2',
    desc: 'K-POP ZOMBIE APOCALYPSE MODE!',
    scenario: 'zombie_survival',
    emoji: '🧟'
  },
  { 
    mile: 2650, 
    city: 'Coeur d\'Alene, ID', 
    weather: 'rain', 
    torcsTrack: 'dirt-1',
    desc: 'Gravel road approach',
    scenario: 'loose_surface',
    emoji: '🌲'
  },
  { 
    mile: 2800, 
    city: 'Spokane, WA', 
    weather: 'sun', 
    torcsTrack: 'spring',
    desc: 'FINAL EXAM - DOL Test',
    scenario: 'drivers_test',
    emoji: '🎓'
  }
];

export const weatherEffects = {
  rain: { 
    desc: 'Slippery roads; reduce speed', 
    physics: { slip: 0.5, visibility: 0.7 },
    emoji: '🌧️'
  },
  snow: { 
    desc: 'Icy conditions; ease on gas', 
    physics: { slip: 0.8, visibility: 0.5 },
    emoji: '❄️'
  },
  wind: { 
    desc: 'Gusty winds; steady steering', 
    physics: { sway: 0.3 },
    emoji: '💨'
  },
  sun: { 
    desc: 'Blinding glare; use visors', 
    physics: { glare: true },
    emoji: '☀️'
  },
  fog: { 
    desc: 'Low visibility; slow down', 
    physics: { visibility: 0.3 },
    emoji: '🌫️'
  }
};

export const maneuverChallenges = [
  { 
    type: 'parallel_parking', 
    desc: 'Parallel park in city spot',
    question: 'When parallel parking, you should be within how many inches of the curb?',
    options: ['6 inches', '12 inches', '18 inches', '24 inches'],
    correct: '12 inches',
    emoji: '🅿️'
  },
  { 
    type: 'following_distance', 
    desc: 'Maintain safe following distance',
    question: 'The recommended following distance in good conditions is:',
    options: ['1 second', '2 seconds', '3 seconds', '4 seconds'],
    correct: '3 seconds',
    emoji: '🚗'
  },
  { 
    type: 'freeway_merging', 
    desc: 'Merge onto freeway safely',
    question: 'When merging onto a freeway, you should:',
    options: ['Stop and wait for an opening', 'Match the speed of traffic', 'Drive slowly in the merge lane', 'Honk to signal merge'],
    correct: 'Match the speed of traffic',
    emoji: '🛣️'
  },
  { 
    type: 'mountain_driving', 
    desc: 'Navigate steep grades',
    question: 'When driving downhill on a steep grade, you should:',
    options: ['Use brakes continuously', 'Use lower gear', 'Coast in neutral', 'Accelerate slightly'],
    correct: 'Use lower gear',
    emoji: '⛰️'
  },
  { 
    type: 'wet_conditions', 
    desc: 'Handle rain and reduced traction',
    question: 'To avoid hydroplaning in heavy rain, you should:',
    options: ['Drive faster to get through water', 'Reduce speed significantly', 'Pump brakes repeatedly', 'Turn on high beams'],
    correct: 'Reduce speed significantly',
    emoji: '🌧️'
  },
  { 
    type: 'blind_spots', 
    desc: 'Check blind spots before lane changes',
    question: 'Before changing lanes, you should:',
    options: ['Use mirrors only', 'Turn head to check blind spot', 'Signal and move immediately', 'Check GPS'],
    correct: 'Turn head to check blind spot',
    emoji: '👁️'
  },
  { 
    type: 'emergency_braking', 
    desc: 'Stop safely in emergency',
    question: 'When using ABS (Anti-lock Braking System), you should:',
    options: ['Pump the brakes', 'Apply firm constant pressure', 'Brake lightly', 'Turn off the car'],
    correct: 'Apply firm constant pressure',
    emoji: '🛑'
  },
  { 
    type: 'night_driving', 
    desc: 'Drive safely with limited visibility',
    question: 'High beam headlights should be dimmed within what distance of oncoming traffic?',
    options: ['100 feet', '300 feet', '500 feet', '1000 feet'],
    correct: '500 feet',
    emoji: '🌙'
  },
  { 
    type: 'zombie_defense', 
    desc: 'K-Pop zombie encounter!',
    question: 'When encountering K-Pop zombies, you should:',
    options: ['Join their dance', 'Play BTS at max volume', 'Drive cautiously around them', 'Stop and take selfies'],
    correct: 'Drive cautiously around them',
    emoji: '🧟'
  },
  { 
    type: 'dashboard_lights', 
    desc: 'Identify warning lights',
    question: 'A red warning light on your dashboard means:',
    options: ['Check soon', 'Stop immediately', 'Low fuel', 'Needs maintenance'],
    correct: 'Stop immediately',
    emoji: '🚨'
  }
];

export const emergencyKit = [
  { item: 'First aid kit', emoji: '🩹' },
  { item: 'Flashlight', emoji: '🔦' },
  { item: 'Jumper cables', emoji: '🔌' },
  { item: 'Spare tire & jack', emoji: '🛞' },
  { item: 'Water & non-perishable food', emoji: '🥤' },
  { item: 'Blanket', emoji: '🧣' },
  { item: 'Road flares or reflectors', emoji: '🔺' },
  { item: 'Basic tool kit', emoji: '🔧' },
  { item: 'Ice scraper (WA essential!)', emoji: '❄️' },
  { item: 'Emergency contact card', emoji: '📱' }
];

export const quizQuestions = {
  roadSigns: [
    {
      question: 'What does a yellow diamond sign indicate?',
      options: ['Stop required', 'Warning/caution', 'Speed limit', 'One way'],
      correct: 'Warning/caution',
      explanation: 'Yellow diamond signs warn of potential hazards ahead.'
    },
    {
      question: 'A red octagon sign means:',
      options: ['Yield', 'Stop', 'No entry', 'Speed limit'],
      correct: 'Stop',
      explanation: 'The octagonal red sign is universally recognized as STOP.'
    },
    {
      question: 'A white rectangular sign with black text indicates:',
      options: ['Warning', 'Regulatory', 'Guide', 'Construction'],
      correct: 'Regulatory',
      explanation: 'White rectangular signs provide regulatory information like speed limits.'
    }
  ],
  rightOfWay: [
    {
      question: 'At a four-way stop, who has right of way?',
      options: ['Largest vehicle', 'First to arrive', 'Vehicle on right', 'Newest car'],
      correct: 'First to arrive',
      explanation: 'The first vehicle to reach the intersection has right of way.'
    },
    {
      question: 'When turning left at an intersection, yield to:',
      options: ['All traffic', 'Oncoming traffic only', 'Pedestrians only', 'No one'],
      correct: 'All traffic',
      explanation: 'Left turns must yield to oncoming traffic and pedestrians.'
    }
  ],
  speedLimits: [
    {
      question: 'WA State residential speed limit (unless posted):',
      options: ['15 mph', '20 mph', '25 mph', '30 mph'],
      correct: '25 mph',
      explanation: 'Washington State default residential limit is 25 mph.'
    },
    {
      question: 'WA State highway speed limit (unless posted):',
      options: ['55 mph', '60 mph', '65 mph', '70 mph'],
      correct: '60 mph',
      explanation: 'Washington State default highway limit is 60 mph.'
    }
  ]
};
