// News data for the daily world-news image of Thursday, 3 December 2026.
// Every fact here is taken from the verified reporting of that day. The
// composition code reads this module; nothing is invented at render time.

export const edition = {
  masthead: 'WORLD NEWS',
  kicker: 'GLOBAL DAILY BRIEFING',
  weekday: 'THURSDAY',
  date: '3 DECEMBER 2026',
  footerLeft: 'ALSO TODAY',
};

// The nine lead stories, each shown as a panel with its own drawn symbol.
// `icon` names a drawing function in lib/icons.mjs. `accent` picks the
// panel's colour. Headlines are short; sublabels state the reported fact.
export const stories = [
  {
    id: 'hormuz',
    icon: 'tanker',
    accent: 'ember',
    region: 'STRAIT OF HORMUZ',
    headline: 'Tankers Hit Mines',
    sub: 'Two oil tankers struck naval mines near Oman\u2019s Khasab; explosions and severe fires, Iran\u2019s IRGC navy says.',
  },
  {
    id: 'riyadh',
    icon: 'intercept',
    accent: 'sky',
    region: 'RIYADH, SAUDI ARABIA',
    headline: 'Missile Downed Over City',
    sub: 'Air defences destroy a Houthi cruise missile; falling debris hits a Riyadh office tower.',
  },
  {
    id: 'syria',
    icon: 'flags',
    accent: 'gold',
    region: 'UNITED STATES \u00B7 SYRIA',
    headline: 'Trump Opens Door to Syria',
    sub: 'Syria declared eligible for U.S. military aid; its embassy in Ankara reopens after 14 years.',
  },
  {
    id: 'ukraine',
    icon: 'spread',
    accent: 'ember',
    region: 'UKRAINE \u00B7 DIPLOMACY',
    headline: 'War \u2018Could Spread\u2019',
    sub: 'U.S. Secretary of State Rubio warns the Russia\u2013Ukraine war shows \u201Calarming\u201D signs of widening.',
  },
  {
    id: 'gaza',
    icon: 'storm',
    accent: 'teal',
    region: 'GAZA',
    headline: 'Storm Floods the Camps',
    sub: 'A winter storm floods or wrecks more than 20,000 tents sheltering displaced Palestinians.',
  },
  {
    id: 'senegal',
    icon: 'boat',
    accent: 'sky',
    region: 'SENEGAL \u00B7 MAURITANIA',
    headline: 'Nearly 200 Lost at Sea',
    sub: 'Senegal\u2019s president says close to 200 migrants are dead or missing off the Mauritanian coast.',
  },
  {
    id: 'nvidia',
    icon: 'chip',
    accent: 'green',
    region: 'WASHINGTON \u00B7 TECH',
    headline: 'Huang Defends Executive',
    sub: 'Nvidia\u2019s CEO tells a closed hearing he does not believe Megaspeed\u2019s Alice Huang is a Chinese spy.',
  },
  {
    id: 'japan',
    icon: 'island',
    accent: 'gold',
    region: 'JAPAN',
    headline: 'Rare-Earth and Missiles',
    sub: '\u00A5300bn eyed for seabed rare earths off Minamitorishima; counterstrike missiles to Hokkaido on Dec 11.',
  },
  {
    id: 'gaia',
    icon: 'galaxy',
    accent: 'sky',
    region: 'SPACE \u00B7 SCIENCE',
    headline: 'Gaia Maps the Galaxy',
    sub: 'ESA releases its largest Milky Way survey \u2014 about 2 billion stars and new dormant black holes.',
  },
];

// Shorter items that run as a ticker beneath the grid, for extra breadth.
export const ticker = [
  'YEMEN: UN envoy warns of a \u201Cdangerous downward spiral\u201D.',
  'GERMANY: \u20AC6.7bn for space defence.',
];
