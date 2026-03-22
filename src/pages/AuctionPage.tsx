import React, { useState } from 'react';
import { Gavel, Users, Star, ArrowRight, Trophy, Clock } from 'lucide-react';
import { useAuction } from '../context/AuctionContext';
import { PlayerCategory } from '../types';
import PlayerCard from '../components/PlayerCard';
import TeamSelector from '../components/TeamSelector';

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

const AuctionPage: React.FC = () => {
  const { 
    state, 
    teams, 
    players, 
    currentCategory, 
    selectCategory, 
    startAuction, 
    nextPlayer, 
    assignPlayerToTeam 
  } = useAuction();
  
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');

  const handleCategorySelect = (category: PlayerCategory) => {
    selectCategory(category);
  };

  const handleStartAuction = () => {
    startAuction();
  };

  const handleNextPlayer = () => {
    nextPlayer();
  };

  const handleAssignPlayer = () => {
    if (state.currentPlayer && selectedTeamId) {
      assignPlayerToTeam(state.currentPlayer.id, selectedTeamId);
      setSelectedTeamId('');
    }
  };

  const getCategoryPlayers = (categoryId: string) => {
    return players.filter(p => p.category.id === categoryId && p.status === 'unsold');
  };

  const getSoldPlayersByCategory = (categoryId: string) => {
    return state.soldPlayers.filter(p => p.category.id === categoryId);
  };

  const isCategoryComplete = (categoryId: string) => {
    return getCategoryPlayers(categoryId).length === 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stadium-dark via-stadium-light to-stadium-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cricket-gold mb-2">Live Auction</h1>
          <p className="text-gray-300">
            {state.auctionStatus === 'not_started' 
              ? 'Select a category to begin the auction'
              : state.auctionStatus === 'in_progress'
              ? 'Auction in progress'
              : 'Auction completed'
            }
          </p>
        </div>

        {/* Auction Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="stadium-card text-center p-4">
            <Users className="w-6 h-6 text-cricket-gold mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-gold">{players.length}</div>
            <div className="text-gray-400 text-sm">Total Players</div>
          </div>
          <div className="stadium-card text-center p-4">
            <Trophy className="w-6 h-6 text-cricket-blue mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-blue">{state.soldPlayers.length}</div>
            <div className="text-gray-400 text-sm">Sold Players</div>
          </div>
          <div className="stadium-card text-center p-4">
            <Clock className="w-6 h-6 text-cricket-green mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-green">{players.filter(p => p.status === 'unsold').length}</div>
            <div className="text-gray-400 text-sm">Available</div>
          </div>
          <div className="stadium-card text-center p-4">
            <Star className="w-6 h-6 text-cricket-red mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-red">{currentCategory?.name || 'None'}</div>
            <div className="text-gray-400 text-sm">Current Category</div>
          </div>
        </div>

        {/* Category Selection */}
        {!currentCategory && (
          <div>
            <h2 className="text-2xl font-bold text-cricket-gold mb-6 text-center">Select Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {categories.map((category) => {
                const categoryPlayers = getCategoryPlayers(category.id);
                const isComplete = isCategoryComplete(category.id);
                
                return (
                  <div
                    key={category.id}
                    onClick={() => !isComplete && handleCategorySelect(category)}
                    className={`stadium-card p-6 cursor-pointer transition-all duration-300 ${
                      isComplete 
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:border-cricket-gold/50 hover:shadow-xl hover:shadow-cricket-gold/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {isComplete && (
                        <span className="text-xs bg-cricket-green/20 text-cricket-green px-2 py-1 rounded-full">
                          Complete
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{category.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-cricket-gold font-semibold">
                        {categoryPlayers.length} players
                      </span>
                      {!isComplete && (
                        <ArrowRight className="w-4 h-4 text-cricket-gold" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Current Category View */}
        {currentCategory && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: currentCategory.color }}
                />
                <h2 className="text-2xl font-bold text-white">{currentCategory.name} Players</h2>
                <span className="category-badge bg-cricket-green/20 text-cricket-green">
                  {getCategoryPlayers(currentCategory.id).length} available
                </span>
              </div>
              <button
                onClick={() => selectCategory(null)}
                className="bg-stadium-light border border-cricket-green/50 px-4 py-2 rounded-lg text-cricket-green hover:bg-cricket-green/20 transition-colors"
              >
                Change Category
              </button>
            </div>

            {/* Current Player Auction */}
            {state.currentPlayer && (
              <div className="mb-8">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-cricket-gold mb-2">Current Player</h3>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <PlayerCard player={state.currentPlayer} isCurrent={true} />
                  </div>
                  <div>
                    <TeamSelector
                      teams={teams}
                      selectedTeamId={selectedTeamId}
                      onTeamSelect={setSelectedTeamId}
                      onAssignPlayer={handleAssignPlayer}
                      disabled={!selectedTeamId}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Auction Controls */}
            <div className="flex justify-center space-x-4 mb-8">
              {state.auctionStatus === 'not_started' && (
                <button
                  onClick={handleStartAuction}
                  className="auction-button"
                >
                  <Gavel className="w-5 h-5" />
                  <span>Start Auction</span>
                </button>
              )}
              {state.auctionStatus === 'in_progress' && !state.currentPlayer && (
                <button
                  onClick={handleNextPlayer}
                  className="auction-button"
                >
                  <ArrowRight className="w-5 h-5" />
                  <span>Next Player</span>
                </button>
              )}
            </div>

            {/* Players in Current Category */}
            <div>
              <h3 className="text-xl font-bold text-cricket-gold mb-4">
                Available {currentCategory.name} Players
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getCategoryPlayers(currentCategory.id).map((player) => (
                  <PlayerCard 
                    key={player.id} 
                    player={player} 
                    isCurrent={player.id === state.currentPlayer?.id}
                  />
                ))}
              </div>
            </div>

            {/* Sold Players in Current Category */}
            {getSoldPlayersByCategory(currentCategory.id).length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-cricket-green mb-4">
                  Sold {currentCategory.name} Players
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getSoldPlayersByCategory(currentCategory.id).map((player) => (
                    <PlayerCard key={player.id} player={player} isSold={true} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuctionPage;
