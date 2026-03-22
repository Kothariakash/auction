import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Upload, Users, Gavel, Star, TrendingUp, Clock, Target } from 'lucide-react';
import { useAuction } from '../context/AuctionContext';
import { parseCSV, transformCSVData } from '../utils/csvParser';
import { PlayerCategory } from '../types';

const categories: PlayerCategory[] = [
  {
    id: 'icon',
    name: 'Icon',
    color: '#ffd60a',
    priority: 1,
    description: 'Elite players with proven track record'
  },
  {
    id: 'a-list',
    name: 'A List',
    color: '#00f5ff',
    priority: 2,
    description: 'Experienced performers and specialists'
  },
  {
    id: 'b-list',
    name: 'B List',
    color: '#2a9d8f',
    priority: 3,
    description: 'Reliable players with potential'
  },
  {
    id: 'c-list',
    name: 'C List',
    color: '#f4a261',
    priority: 4,
    description: 'Emerging talent and prospects'
  },
  {
    id: 'd-list',
    name: 'D List',
    color: '#e76f51',
    priority: 5,
    description: 'Rookie and developmental players'
  }
];

const HomePage: React.FC = () => {
  const { uploadPlayers, players } = useAuction();
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
      alert('Please upload a CSV file');
      return;
    }

    try {
      const csvData = await parseCSV(file);
      const transformedPlayers = transformCSVData(csvData);
      uploadPlayers(transformedPlayers);
      alert(`Successfully loaded ${transformedPlayers.length} players!`);
    } catch (error) {
      console.error('Error parsing CSV:', error);
      alert('Error parsing CSV file. Please check the format.');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const getCategoryStats = (categoryId: string) => {
    return players.filter(p => p.category.id === categoryId).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stadium-dark via-stadium-light to-stadium-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src="/GPL_logo.jpg" 
              alt="GPL Logo" 
              className="w-24 h-24 rounded-full object-cover glow-effect"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="w-24 h-24 bg-cricket-gold rounded-full flex items-center justify-center glow-effect hidden">
              <Trophy className="w-16 h-16 text-stadium-dark" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-cricket-gold mb-4">
            GPL Auction 2024
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the thrill of cricket's premier auction platform. Build your dream team with the best talent.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auction"
              className="auction-button inline-flex items-center justify-center space-x-2"
            >
              <Gavel className="w-5 h-5" />
              <span>Start Auction</span>
            </Link>
            <Link
              to="/teams"
              className="bg-stadium-light border border-cricket-green/50 px-6 py-3 rounded-lg font-bold text-lg text-cricket-green hover:bg-cricket-green/20 transition-all duration-200 inline-flex items-center justify-center space-x-2"
            >
              <Users className="w-5 h-5" />
              <span>View Teams</span>
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="stadium-card text-center p-6">
            <Users className="w-8 h-8 text-cricket-gold mx-auto mb-2" />
            <div className="text-3xl font-bold text-cricket-gold">{players.length}</div>
            <div className="text-gray-400">Total Players</div>
          </div>
          <div className="stadium-card text-center p-6">
            <Star className="w-8 h-8 text-cricket-blue mx-auto mb-2" />
            <div className="text-3xl font-bold text-cricket-blue">{categories.length}</div>
            <div className="text-gray-400">Categories</div>
          </div>
          <div className="stadium-card text-center p-6">
            <Target className="w-8 h-8 text-cricket-green mx-auto mb-2" />
            <div className="text-3xl font-bold text-cricket-green">16</div>
            <div className="text-gray-400">Teams</div>
          </div>
          <div className="stadium-card text-center p-6">
            <TrendingUp className="w-8 h-8 text-cricket-red mx-auto mb-2" />
            <div className="text-3xl font-bold text-cricket-red">
              {players.filter(p => p.status === 'sold').length}
            </div>
            <div className="text-gray-400">Players Sold</div>
          </div>
        </div>

        {/* CSV Upload Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-cricket-gold mb-8 text-center">
            Upload Player Data
          </h2>
          <div
            className={`stadium-card p-8 text-center border-2 border-dashed transition-all duration-300 ${
              isDragging
                ? 'border-cricket-gold bg-cricket-gold/10'
                : 'border-cricket-green/50 hover:border-cricket-gold'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-cricket-gold mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Drop CSV file here or click to upload
            </h3>
            <p className="text-gray-400 mb-4">
              Upload your player data CSV with columns: First Name, Last Name, Age, Playing Style, etc.
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileInput}
              className="hidden"
              id="csv-upload"
            />
            <label
              htmlFor="csv-upload"
              className="bg-cricket-green text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-cricket-green/80 transition-colors inline-block"
            >
              Choose File
            </label>
            {players.length > 0 && (
              <p className="mt-4 text-cricket-gold">
                {players.length} players loaded successfully!
              </p>
            )}
          </div>
        </div>

        {/* Player Categories */}
        <div>
          <h2 className="text-3xl font-bold text-cricket-gold mb-8 text-center">
            Player Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="stadium-card p-6 hover:border-cricket-gold/50 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="category-badge bg-cricket-green/20 text-cricket-green">
                    {getCategoryStats(category.id)} Players
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cricket-gold transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-cricket-gold mb-8">
            Auction Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="stadium-card p-6">
              <Clock className="w-8 h-8 text-cricket-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Live Auction</h3>
              <p className="text-gray-400 text-sm">
                Real-time auction experience with smooth player transitions
              </p>
            </div>
            <div className="stadium-card p-6">
              <Users className="w-8 h-8 text-cricket-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Team Management</h3>
              <p className="text-gray-400 text-sm">
                Complete team squad view with player assignments
              </p>
            </div>
            <div className="stadium-card p-6">
              <Star className="w-8 h-8 text-cricket-red mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Smart Categories</h3>
              <p className="text-gray-400 text-sm">
                Intelligent player categorization based on skills and experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
