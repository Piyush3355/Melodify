import { Song } from './songs';
import { getAudioForGenre } from './audioMapping';

// Bollywood song data templates
const bollywoodArtists = [
  'Arijit Singh', 'Shreya Ghoshal', 'Sonu Nigam', 'Udit Narayan', 'Alka Yagnik',
  'Kumar Sanu', 'Atif Aslam', 'Neha Kakkar', 'Badshah', 'Honey Singh',
  'Diljit Dosanjh', 'Guru Randhawa', 'Jass Manak', 'Sidhu Moose Wala', 'Yo Yo Honey Singh'
];

const bollywoodTitles = [
  'Tum Hi Ho', 'Dil Dil Pakistan', 'Mere Rashke Qamar', 'Laila Main Laila', 'Kala Chashma',
  'Garmi', 'Mann Mera', 'O Saki Saki', 'Teri Meri Kahani', 'Dilbar',
  'Chahun Ya Na', 'Sun Raha Hai', 'Mast Magan', 'Suno Na', 'Tum Mile',
  'Zara Sa', 'Kuch Is Tarah', 'Pani Da Rang', 'Viah', 'Brown Rang'
];

const bollywoodAlbums = [
  'Aashiqui 2', 'Dilwale Dulhania Le Jayenge', 'Kuch Kuch Hota Hai', 'Dhoom 3', 'Bajrangi Bhaijaan',
  'Sultan', 'Dangal', 'Padmaavat', 'Raazi', 'Gully Boy',
  'Street Dancer 3D', 'Baar Baar Dekho', 'Table No. 21', 'Batla House', 'Malang'
];

// Hollywood song data templates
const hollywoodArtists = [
  'Ed Sheeran', 'The Weeknd', 'Dua Lipa', 'Harry Styles', 'Taylor Swift',
  'Justin Bieber', 'Billie Eilish', 'Ariana Grande', 'Bruno Mars', 'Drake',
  'Post Malone', 'Olivia Rodrigo', 'The Kid LAROI', 'Doja Cat', 'Lil Nas X'
];

const hollywoodTitles = [
  'Shape of You', 'Blinding Lights', 'Levitating', 'Watermelon Sugar', 'Stay',
  'Good 4 U', 'Heat Waves', 'Montero', 'Positions', 'Cardigan',
  'Circles', 'Rockstar', 'Savage Love', 'Mood', 'Streets'
];

const hollywoodAlbums = [
  '÷ (Divide)', 'After Hours', 'Future Nostalgia', 'Fine Line', 'SOUR',
  'Positions', 'Happier Than Ever', 'Sweetener', '24K Magic', 'Scorpion',
  'Hollywoods Bleeding', 'Montero', 'Future Nostalgia', 'The Kid LAROI', 'Stoney'
];


function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateSongId(index: number, category: string): string {
  return `${category.substring(0, 2)}${index.toString().padStart(3, '0')}`;
}

function generateDuration(): number {
  return Math.floor(Math.random() * 180) + 120; // 2-5 minutes
}

function generateYear(): number {
  return Math.floor(Math.random() * 15) + 2010; // 2010-2024
}

export function generateBollywoodSongs(count: number): Song[] {
  const songs: Song[] = [];
  
  for (let i = 0; i < count; i++) {
    songs.push({
      id: generateSongId(i + 1, 'bollywood'),
      title: getRandomItem(bollywoodTitles) + (Math.random() > 0.7 ? ` ${Math.floor(Math.random() * 100)}` : ''),
      artist: getRandomItem(bollywoodArtists),
      album: getRandomItem(bollywoodAlbums),
      duration: generateDuration(),
      coverUrl: `https://picsum.photos/seed/bollywood${i}/300/300.jpg`,
      audioUrl: getAudioForGenre(getRandomItem(['Romantic', 'Party', 'Dance', 'Sufi', 'Patriotic'])),
      genre: getRandomItem(['Romantic', 'Party', 'Dance', 'Sufi', 'Patriotic']),
      category: 'bollywood',
      year: generateYear()
    });
  }
  
  return songs;
}

export function generateHollywoodSongs(count: number): Song[] {
  const songs: Song[] = [];
  
  for (let i = 0; i < count; i++) {
    songs.push({
      id: generateSongId(i + 1, 'hollywood'),
      title: getRandomItem(hollywoodTitles) + (Math.random() > 0.7 ? ` ${Math.floor(Math.random() * 100)}` : ''),
      artist: getRandomItem(hollywoodArtists),
      album: getRandomItem(hollywoodAlbums),
      duration: generateDuration(),
      coverUrl: `https://picsum.photos/seed/hollywood${i}/300/300.jpg`,
      audioUrl: getAudioForGenre(getRandomItem(['Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic'])),
      genre: getRandomItem(['Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic']),
      category: 'hollywood',
      year: generateYear()
    });
  }
  
  return songs;
}

export function generateInternationalSongs(count: number): Song[] {
  const songs: Song[] = [];
  const internationalArtists = ['PSY', 'Luis Fonsi', 'Daddy Yankee', 'BTS', 'Blackpink', 'J Balvin'];
  const internationalTitles = ['Gangnam Style', 'Despacito', 'Bailando', 'Dynamite', 'DDU-DU DDU-DU'];
  const internationalAlbums = ['PSY 6 Part 1', 'Despacito', 'Sex and Love', 'Dynamite', 'Square Up'];
  
  for (let i = 0; i < count; i++) {
    songs.push({
      id: generateSongId(i + 1, 'int'),
      title: getRandomItem(internationalTitles) + (Math.random() > 0.7 ? ` ${Math.floor(Math.random() * 100)}` : ''),
      artist: getRandomItem(internationalArtists),
      album: getRandomItem(internationalAlbums),
      duration: generateDuration(),
      coverUrl: `https://picsum.photos/seed/international${i}/300/300.jpg`,
      audioUrl: getAudioForGenre(getRandomItem(['Latin Pop', 'K-Pop', 'Reggaeton', 'J-Pop'])),
      genre: getRandomItem(['Latin Pop', 'K-Pop', 'Reggaeton', 'J-Pop']),
      category: 'international',
      year: generateYear()
    });
  }
  
  return songs;
}

// Generate 1000+ songs
export function generateLargeSongDatabase(): Song[] {
  const bollywoodCount = 400;
  const hollywoodCount = 400;
  const internationalCount = 200;
  
  return [
    ...generateBollywoodSongs(bollywoodCount),
    ...generateHollywoodSongs(hollywoodCount),
    ...generateInternationalSongs(internationalCount)
  ];
}
