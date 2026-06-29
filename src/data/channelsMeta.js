/**
 * channelsMeta.js — channel METADATA only (name, type, ytChannel, brief).
 *
 * portfolioCategory maps each channel to one of the 10 visual-style
 * categories shown in the Thumbnails tab.
 */

const CHANNEL_META = [
  {
    id: 'ancient-engineer', name: 'Ancient Engineer', type: 'history', ytChannel: 'Ancient Engineer',
    portfolioCategory: 'pov-history',
    brief: 'Ancient builds, modern punch — engineering-history thumbnails with bold scale, texture and contrast.',
  },
  {
    id: 'animal-pov', name: 'Animal POV', type: 'animal-pov', ytChannel: 'Animal POV',
    portfolioCategory: 'wildlife-animal',
    brief: 'First-person animal drama — eyes, motion and tension framed to pull the click.',
  },
  {
    id: 'candlelit-stories', name: 'Candlelit Stories', type: 'commentary', ytChannel: 'Candlelit Stories',
    portfolioCategory: 'storytelling-fantasy',
    brief: 'Warm, moody storytelling — candlelit tones around a single human focal point.',
  },
  {
    id: 'gangster-stories', name: 'Gangster Stories', type: 'history', ytChannel: 'Gangster Stories',
    portfolioCategory: 'documentary-crime',
    brief: 'Gritty crime-era thumbnails — hard shadows, period grit and a face you can\u2019t ignore.',
  },
  {
    id: 'health-channel', name: 'Health Channel', type: 'health', ytChannel: 'Health Channel',
    portfolioCategory: 'fitness-health',
    brief: 'Clean, trustworthy health thumbnails — calm palette, clear subject, zero clutter.',
  },
  {
    id: 'health-old-people', name: 'Health Old People', type: 'health', ytChannel: 'Health Old People',
    portfolioCategory: 'fitness-health',
    brief: 'Friendly senior-health thumbnails — gentle tones, readable faces, reassuring energy.',
  },
  {
    id: 'marked-by-moonlight', name: 'Marked by Moonlight', type: 'commentary', ytChannel: 'Marked by Moonlight',
    portfolioCategory: 'storytelling-fantasy',
    brief: 'Dark romantic-thriller thumbnails — moonlit blues and a charged, cinematic mood.',
  },
  {
    id: 'midnight-mysteries', name: 'Midnight Mysteries', type: 'history', ytChannel: 'Midnight Mysteries',
    portfolioCategory: 'sleep-mystery',
    brief: 'Eerie mystery thumbnails — fog, low light and one detail that begs a click.',
  },
  {
    id: 'old-iron', name: 'Old Iron', type: 'history', ytChannel: 'Old Iron',
    portfolioCategory: 'boomer-stories',
    brief: 'Rugged machine-history thumbnails — rust, steel and heavy industrial contrast.',
  },
  {
    id: 'pov-history', name: 'POV History', type: 'history', ytChannel: 'POV History',
    portfolioCategory: 'pov-history',
    brief: 'You-are-there history thumbnails — first-person framing dropped straight into the past.',
  },
  {
    id: 'scribble-scholar', name: 'Scribble Scholar', type: 'history', ytChannel: 'Scribble Scholar',
    portfolioCategory: 'educational-explainer',
    brief: 'Dark, dramatic history thumbnails — ruined cities, bold type and high contrast built to stop the scroll.',
  },
  {
    id: 'space-documentary', name: 'Space Documentary', type: 'tech', ytChannel: 'Space Documentary',
    portfolioCategory: 'space-science',
    brief: 'Vast, cinematic space thumbnails — deep blacks, glowing scale and documentary weight.',
  },
  {
    id: 'steady-farmer', name: 'The Steady Farmer', type: 'vlog', ytChannel: 'The Steady Farmer',
    portfolioCategory: 'boomer-stories',
    brief: 'Honest farm-life thumbnails — earthy tones, real moments, calm everyday storytelling.',
  },
  {
    id: 'sticky-stories', name: 'Sticky Stories', type: 'commentary', ytChannel: 'Sticky Stories',
    portfolioCategory: 'storytelling-fantasy',
    brief: 'Bright, punchy story thumbnails — bold colour blocks and a hook you read instantly.',
  },
  {
    id: 'strength-mode', name: 'Strength Mode', type: 'fitness', ytChannel: 'Strength Mode',
    portfolioCategory: 'fitness-health',
    brief: 'Punchy fitness thumbnails — strong faces, clean focal point, energy that reads at a glance.',
  },
]

export default CHANNEL_META
