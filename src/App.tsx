import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Player from './components/Player';
import { MusicProvider } from './context/MusicContext';

function App() {
  return (
    <MusicProvider>
      <div className="flex h-screen bg-black text-white overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <MainContent />
          <Player />
        </div>
      </div>
    </MusicProvider>
  );
}

export default App;
