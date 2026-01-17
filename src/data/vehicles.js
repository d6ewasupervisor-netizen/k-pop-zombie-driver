export const vehicles = [
  {
    name: 'Pink Bug Beast',
    type: 'Volkswagen Bug Convertible',
    color: '#ffb6c1',
    desc: 'Light pink convertible with spikes on wheels, armor on doors, and hood-mounted shotguns.',
    stats: { 
      handling: 8, 
      fuel: 100, 
      durability: 80,
      speed: 85
    },
    driver: 'The Slayer',
    emoji: '🚗',
    features: [
      'Wheel spikes for zombie defense',
      'Door armor plating',
      'Twin hood-mounted shotguns',
      'Open-top convertible style',
      'K-Pop audio system'
    ]
  }
];

export const upgrades = [
  { 
    type: 'handling', 
    cost: 50, 
    boost: 2, 
    desc: 'Improved Steering',
    emoji: '🎯'
  },
  { 
    type: 'fuel', 
    cost: 30, 
    boost: 20, 
    desc: 'Better Fuel Efficiency',
    emoji: '⛽'
  },
  { 
    type: 'durability', 
    cost: 40, 
    boost: 15, 
    desc: 'Enhanced Armor',
    emoji: '🛡️'
  },
  {
    type: 'speed',
    cost: 60,
    boost: 10,
    desc: 'Engine Turbo Boost',
    emoji: '⚡'
  }
];
