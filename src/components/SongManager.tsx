import React, { useState } from 'react';
import { Upload, Download, Plus, Database } from 'lucide-react';
import { parseCSVToSongs, downloadCSVTemplate } from '../data/csvImporter';

const SongManager: React.FC = () => {
  const [importStatus, setImportStatus] = useState<string>('');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        try {
          const songs = parseCSVToSongs(text);
          setImportStatus(`Successfully imported ${songs.length} songs!`);
        } catch (error) {
          setImportStatus('Error parsing CSV file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleDownloadTemplate = () => {
    downloadCSVTemplate();
  };

  return (
    <div className="p-6 bg-gray-900 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <Database className="mr-2" />
        Song Manager
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CSV Import Section */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Import Songs from CSV</h3>
          <p className="text-gray-400 mb-4">
            Upload a CSV file with song data to add multiple songs at once.
          </p>
          
          <div className="space-y-4">
            <button
              onClick={handleDownloadTemplate}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download size={16} />
              <span>Download CSV Template</span>
            </button>
            
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-4">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="cursor-pointer flex items-center justify-center space-x-2 text-gray-400 hover:text-white"
              >
                <Upload size={20} />
                <span>Click to upload CSV file</span>
              </label>
            </div>
            
            {importStatus && (
              <div className={`p-3 rounded ${importStatus.includes('Error') ? 'bg-red-600' : 'bg-green-600'} text-white`}>
                {importStatus}
              </div>
            )}
          </div>
        </div>

        {/* Manual Add Section */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Manual Song Entry</h3>
          <p className="text-gray-400 mb-4">
            Add songs manually by filling out the form.
          </p>
          
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus size={16} />
            <span>Add New Song</span>
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-6 bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Database Statistics</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-green-500">1000+</div>
            <div className="text-gray-400">Total Songs</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-500">400</div>
            <div className="text-gray-400">Bollywood</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-500">400</div>
            <div className="text-gray-400">Hollywood</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongManager;
