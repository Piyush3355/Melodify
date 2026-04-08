export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  coverUrl: string;
  audioUrl: string;
  genre: string;
  category: 'bollywood' | 'hollywood' | 'international';
  year: number;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

export const bollywoodSongs: Song[] = [
  {
    id: 'bw1',
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    album: 'Aashiqui 2',
    duration: 265,
    coverUrl: 'https://picsum.photos/seed/tumhiho/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Romantic',
    category: 'bollywood',
    year: 2013
  },
  {
    id: 'bw2',
    title: 'Dil Dil Pakistan',
    artist: 'Vital Signs',
    album: 'Vital Signs 1',
    duration: 300,
    coverUrl: 'https://picsum.photos/seed/dildil/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Patriotic',
    category: 'bollywood',
    year: 1990
  },
  {
    id: 'bw3',
    title: 'Mere Rashke Qamar',
    artist: 'Nusrat Fateh Ali Khan',
    album: 'Badrinath Ki Dulhania',
    duration: 180,
    coverUrl: 'https://picsum.photos/seed/rashke/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Sufi',
    category: 'bollywood',
    year: 2017
  },
  {
    id: 'bw4',
    title: 'Laila Main Laila',
    artist: 'Pawni Pandey, Raftaar',
    album: 'Raees',
    duration: 240,
    coverUrl: 'https://picsum.photos/seed/laila/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Dance',
    category: 'bollywood',
    year: 2017
  },
  {
    id: 'bw5',
    title: 'Kala Chashma',
    artist: 'Amar Arshi, Badshah, Neha Kakkar',
    album: 'Baar Baar Dekho',
    duration: 200,
    coverUrl: 'https://picsum.photos/seed/kalachashma/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Party',
    category: 'bollywood',
    year: 2016
  },
  {
    id: 'bw6',
    title: 'Garmi',
    artist: 'Badshah, Neha Kakkar',
    album: 'Street Dancer 3D',
    duration: 190,
    coverUrl: 'https://picsum.photos/seed/garmi/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Dance',
    category: 'bollywood',
    year: 2020
  },
  {
    id: 'bw7',
    title: 'Mann Mera',
    artist: 'Gajendra Verma',
    album: 'Table No. 21',
    duration: 210,
    coverUrl: 'https://picsum.photos/seed/mannmera/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Romantic',
    category: 'bollywood',
    year: 2013
  },
  {
    id: 'bw8',
    title: 'O Saki Saki',
    artist: 'Neha Kakkar, Tulsi Kumar, B Praak',
    album: 'Batla House',
    duration: 220,
    coverUrl: 'https://picsum.photos/seed/osaki/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Party',
    category: 'bollywood',
    year: 2019
  }
];

export const hollywoodSongs: Song[] = [
  {
    id: 'hw1',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    duration: 233,
    coverUrl: 'https://picsum.photos/seed/shapeofyou/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    genre: 'Pop',
    category: 'hollywood',
    year: 2017
  },
  {
    id: 'hw2',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
    coverUrl: 'https://picsum.photos/seed/blindinglights/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Synth-pop',
    category: 'hollywood',
    year: 2020
  },
  {
    id: 'hw3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: 203,
    coverUrl: 'https://picsum.photos/seed/levitating/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    genre: 'Disco-pop',
    category: 'hollywood',
    year: 2020
  },
  {
    id: 'hw4',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: 174,
    coverUrl: 'https://picsum.photos/seed/watermelon/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    genre: 'Pop Rock',
    category: 'hollywood',
    year: 2019
  },
  {
    id: 'hw5',
    title: 'Stay',
    artist: 'The Kid LAROI, Justin Bieber',
    album: 'Stay',
    duration: 141,
    coverUrl: 'https://picsum.photos/seed/stay/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    genre: 'Pop',
    category: 'hollywood',
    year: 2021
  },
  {
    id: 'hw6',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    duration: 178,
    coverUrl: 'https://picsum.photos/seed/good4u/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    genre: 'Pop Punk',
    category: 'hollywood',
    year: 2021
  },
  {
    id: 'hw7',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    duration: 238,
    coverUrl: 'https://picsum.photos/seed/heatwaves/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    genre: 'Indie Pop',
    category: 'hollywood',
    year: 2020
  },
  {
    id: 'hw8',
    title: 'Montero',
    artist: 'Lil Nas X',
    album: 'Montero',
    duration: 137,
    coverUrl: 'https://picsum.photos/seed/montero/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    genre: 'Pop Rap',
    category: 'hollywood',
    year: 2021
  }
];

export const internationalSongs: Song[] = [
  {
    id: 'int1',
    title: 'Despacito',
    artist: 'Luis Fonsi, Daddy Yankee',
    album: 'Despacito',
    duration: 229,
    coverUrl: 'https://picsum.photos/seed/despacito/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
    genre: 'Latin Pop',
    category: 'international',
    year: 2017
  },
  {
    id: 'int2',
    title: 'Gangnam Style',
    artist: 'PSY',
    album: 'PSY 6 Part 1',
    duration: 252,
    coverUrl: 'https://picsum.photos/seed/gangnam/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3',
    genre: 'K-Pop',
    category: 'international',
    year: 2012
  },
  {
    id: 'int3',
    title: 'Bailando',
    artist: 'Enrique Iglesias',
    album: 'Sex and Love',
    duration: 258,
    coverUrl: 'https://picsum.photos/seed/bailando/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3',
    genre: 'Latin Pop',
    category: 'international',
    year: 2014
  },
  {
    id: 'int4',
    title: 'Dynamite',
    artist: 'BTS',
    album: 'Dynamite',
    duration: 199,
    coverUrl: 'https://picsum.photos/seed/dynamite/300/300.jpg',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3',
    genre: 'K-Pop',
    category: 'international',
    year: 2020
  }
];

// Import real songs
import { getRealSongs } from './realSongs';

// Use real songs for better experience
export const allSongs = getRealSongs();

// Keep the original smaller datasets for reference
export const originalSongs = [...bollywoodSongs, ...hollywoodSongs, ...internationalSongs];

// For larger database, you can still use the generator
// export const allSongs = generateLargeSongDatabase();

export const genres = [
  'Romantic',
  'Party',
  'Dance',
  'Pop',
  'Sufi',
  'Patriotic',
  'Synth-pop',
  'Disco-pop',
  'Pop Rock',
  'Pop Punk',
  'Indie Pop',
  'Pop Rap',
  'Latin Pop',
  'K-Pop'
];

export const categories = [
  { id: 'bollywood', name: 'Bollywood', icon: ' Bollywood' },
  { id: 'hollywood', name: 'Hollywood', icon: ' Hollywood' },
  { id: 'international', name: 'International', icon: ' International' }
];
