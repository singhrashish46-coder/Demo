/**
 * channels.js — source of truth
 * Each image can be a string path OR an object with optional metadata.
 * Flat thumbnail array is generated in thumbnails.js from this data.
 *
 * Image object format: { src, ytUrl?, description? }
 * If string, it's treated as { src: string, ytUrl: null, description: null }
 */

const CHANNELS = [
  {
    id: 'scribble-scholar', name: 'Scribble Scholar',
    type: 'history', ytChannel: 'Scribble Scholar',
    images: [
      '/assets/ss-how-every-gangster-died.jpg',
      '/assets/ss-how-every-celebrity-died.jpg',
      '/assets/ss-world-leaders-killed-by-us.jpg',
      '/assets/ss-celebrity-deaths-2.jpg',
      '/assets/history-rap-legend-died.jpg',
      '/assets/history-pirate-crew-rank.jpg',
      '/assets/history-samurai-died.jpg',
      '/assets/history-gladiator-died.jpg',
    ],
  },
  {
    id: 'strength-mode', name: 'Strength Mode',
    type: 'fitness', ytChannel: 'Strength Mode',
    images: [
      '/assets/strength-73yo-bodybuilder.jpg',
      '/assets/strength-pavel-greasing-the-groove.jpg',
      '/assets/strength-mr-olympia-70-bodyweight.jpg',
      '/assets/strength-mr-olympia-70-bodyweight-2.jpg',
      '/assets/fitness-monastery-movements-mobility.jpg',
      '/assets/fitness-monastery-movements-mobility-2.jpg',
    ],
  },
  {
    id: 'steady-farmer', name: 'The Steady Farmer',
    type: 'vlog', ytChannel: 'The Steady Farmer',
    images: [
      '/assets/farmer-crankshafts-field.jpg',
      '/assets/farmer-water-pumps-lot.jpg',
      '/assets/farmer-broken-shafts-yard.jpg',
      '/assets/farmer-paper-maps-didnt-miss-a-row.jpg',
    ],
  },
  {
    id: 'old-iron', name: 'Old Iron',
    type: 'history', ytChannel: 'Old Iron',
    images: [
      '/assets/oldiron-girl-salvage-barge.jpg',
      '/assets/oldiron-girl-pipeline-frozen.jpg',
      '/assets/oldiron-girl-crane-pier.jpg',
      '/assets/oldiron-girl-quarry-allis.jpg',
    ],
  },
  {
    id: 'ancient-engineer', name: 'Ancient Engineer',
    type: 'history', ytChannel: 'Ancient Engineer',
    images: [
      '/assets/oldiron-japanese-swordsmith.jpg',
      '/assets/oldiron-medieval-blacksmith-forge.jpg',
      '/assets/oldiron-roman-road-construction.jpg',
      '/assets/oldiron-viking-shipbuilders.jpg',
    ],
  },
  {
    id: 'pov-history', name: 'POV History',
    type: 'history', ytChannel: 'POV History',
    images: [
      '/assets/povhistory-roman-gladiator-arena.jpg',
      '/assets/povhistory-medieval-london-plague-doctor.jpg',
      '/assets/povhistory-ancient-rome-colosseum-collapse.jpg',
      '/assets/povhistory-gladiator-tunnel-entrance.jpg',
    ],
  },
  {
    id: 'midnight-mysteries', name: 'Midnight Mysteries',
    type: 'history', ytChannel: 'Midnight Mysteries',
    images: [
      '/assets/mystery-unsolved-giant.jpg',
      '/assets/mystery-cosmic-pyramids.jpg',
      '/assets/mystery-unsolved-statues-cave.jpg',
      '/assets/mystery-ancient-unsolved-loch.jpg',
      '/assets/mystery-unexplained-ancient-designs.jpg',
      '/assets/mystery-cosmic-moai.jpg',
      '/assets/mystery-ancient-china.jpg',
      '/assets/mystery-aliens-or-gods.jpg',
    ],
  },
  {
    id: 'marked-by-moonlight', name: 'Marked by Moonlight',
    type: 'history', ytChannel: 'Marked by Moonlight',
    images: [
      '/assets/mystery-aliens-or-gods.jpg',
      '/assets/mystery-cosmic-moai.jpg',
      '/assets/mystery-unexplained-ancient-designs.jpg',
      '/assets/mystery-ancient-china.jpg',
    ],
  },
  {
    id: 'candlelit-stories', name: 'Candlelit Stories',
    type: 'history', ytChannel: 'Candlelit Stories',
    images: [
      '/assets/mystery-ancient-unsolved-loch.jpg',
      '/assets/mystery-unsolved-statues-cave.jpg',
      '/assets/mystery-cosmic-pyramids.jpg',
      '/assets/mystery-unsolved-giant.jpg',
    ],
  },
  {
    id: 'space-documentary', name: 'Space Documentary',
    type: 'tech', ytChannel: 'Space Documentary',
    images: [
      '/assets/space-does-space-has-limits.jpg',
      '/assets/space-planet-changes-space.jpg',
      '/assets/space-biggest-ever-found.jpg',
      '/assets/space-too-big-for-space.jpg',
    ],
  },
  {
    id: 'health-channel', name: 'Health Channel',
    type: 'health', ytChannel: 'Health Channel',
    images: [
      '/assets/health-back-pain-do-this.jpg',
      '/assets/health-fast-sciatica-relief.jpg',
      '/assets/health-no-more-knee-pain.jpg',
      '/assets/health-fast-shoulder-pain-relief.jpg',
    ],
  },
  {
    id: 'health-old-people', name: 'Health Old People',
    type: 'health', ytChannel: 'Health Old People',
    images: [
      '/assets/health2-shower-stroke.jpg',
      '/assets/health2-medications-brain.jpg',
      '/assets/health2-medication-dementia.jpg',
      '/assets/health2-blueberries-warning.jpg',
      '/assets/health2-seniors-avoid-foods.jpg',
      '/assets/health2-nuts-live-longer.jpg',
      '/assets/health2-chia-seed-mistakes.jpg',
      '/assets/health2-herbal-tea-cancer.jpg',
    ],
  },
  {
    id: 'gangster-stories', name: 'Gangster Stories',
    type: 'history', ytChannel: 'Gangster Stories',
    images: [
      '/assets/ss-how-every-gangster-died.jpg',
      '/assets/ss-world-leaders-killed-by-us.jpg',
      '/assets/ss-celebrity-deaths-2.jpg',
    ],
  },
  {
    id: 'animal-pov', name: 'Animal POV',
    type: 'animal-pov', ytChannel: 'Animal POV',
    images: [
      '/assets/animal-only-one-place.jpg',
      '/assets/animal-secretly-terrifying.jpg',
      '/assets/animal-cute-going-extinct.jpg',
    ],
  },
]

export default CHANNELS

export const CHANNEL_TYPES = [
  { id: 'all',        label: 'All' },
  { id: 'history',    label: 'History' },
  { id: 'animal-pov', label: 'Animal POV' },
  { id: 'fitness',    label: 'Fitness' },
  { id: 'tech',       label: 'Tech' },
  { id: 'vlog',       label: 'Vlog' },
  { id: 'health',     label: 'Health' },
  { id: 'finance',    label: 'Finance' },
  { id: 'gaming',     label: 'Gaming' },
  { id: 'commentary', label: 'Commentary' },
]
