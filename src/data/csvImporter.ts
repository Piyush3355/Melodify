import { Song } from './songs';

export interface CSVSong {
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

export function parseCSVToSongs(csvText: string): Song[] {
  const lines = csvText.split('\n');
  const songs: Song[] = [];
  
  // Skip header if present
  const startIndex = lines[0].toLowerCase().includes('title') ? 1 : 0;
  
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Simple CSV parsing (assuming comma-separated values)
    const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
    
    if (values.length >= 7) {
      songs.push({
        id: values[0] || `song${i}`,
        title: values[1] || 'Unknown Title',
        artist: values[2] || 'Unknown Artist',
        album: values[3] || 'Unknown Album',
        duration: parseInt(values[4]) || 180,
        coverUrl: values[5] || `https://picsum.photos/seed/song${i}/300/300.jpg`,
        audioUrl: values[6] || `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(i % 20) + 1}.mp3`,
        genre: values[7] || 'Pop',
        category: (values[8] as 'bollywood' | 'hollywood' | 'international') || 'hollywood',
        year: parseInt(values[9]) || 2023
      });
    }
  }
  
  return songs;
}

// Sample CSV template for users
export const csvTemplate = `id,title,artist,album,duration,coverUrl,audioUrl,genre,category,year
bw001,Tum Hi Ho,Arijit Singh,Aashiqui 2,265,https://picsum.photos/seed/tumhiho/300/300.jpg,https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3,Romantic,bollywood,2013
hw001,Shape of You,Ed Sheeran,÷ (Divide),233,https://picsum.photos/seed/shapeofyou/300/300.jpg,https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3,Pop,hollywood,2017`;

export function downloadCSVTemplate() {
  const blob = new Blob([csvTemplate], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'songs_template.csv';
  a.click();
  URL.revokeObjectURL(url);
}
