import React from 'react';
import { Users, Trophy, DollarSign, Shield, Star } from 'lucide-react';
import { useAuction } from '../context/AuctionContext';
import PlayerCard from '../components/PlayerCard';

const TeamsPage: React.FC = () => {
  const { teams } = useAuction();

  const getTeamStats = () => {
    return teams.map(team => ({
      ...team,
      totalValue: team.players.length * 5, // Simplified value calculation
      iconPlayers: team.players.filter(p => p.category.id === 'icon').length,
      aListPlayers: team.players.filter(p => p.category.id === 'a-list').length,
      bListPlayers: team.players.filter(p => p.category.id === 'b-list').length,
      cListPlayers: team.players.filter(p => p.category.id === 'c-list').length,
      dListPlayers: team.players.filter(p => p.category.id === 'd-list').length,
    }));
  };

  const teamStats = getTeamStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-stadium-dark via-stadium-light to-stadium-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cricket-gold mb-2">Team Squads</h1>
          <p className="text-gray-300">
            View all teams and their current squad compositions
          </p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="stadium-card text-center p-4">
            <Users className="w-6 h-6 text-cricket-gold mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-gold">{teams.length}</div>
            <div className="text-gray-400 text-sm">Total Teams</div>
          </div>
          <div className="stadium-card text-center p-4">
            <Trophy className="w-6 h-6 text-cricket-blue mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-blue">
              {teams.reduce((sum, team) => sum + team.players.length, 0)}
            </div>
            <div className="text-gray-400 text-sm">Players Assigned</div>
          </div>
          <div className="stadium-card text-center p-4">
            <Star className="w-6 h-6 text-cricket-green mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-green">
              {teams.reduce((sum, team) => sum + team.players.filter(p => p.category.id === 'icon').length, 0)}
            </div>
            <div className="text-gray-400 text-sm">Icon Players</div>
          </div>
          <div className="stadium-card text-center p-4">
            <DollarSign className="w-6 h-6 text-cricket-red mx-auto mb-1" />
            <div className="text-2xl font-bold text-cricket-red">
              {teams.reduce((sum, team) => sum + team.budget, 0)}
            </div>
            <div className="text-gray-400 text-sm">Total Budget</div>
          </div>
        </div>

        {/* Teams Grid */}
        <div className="space-y-8">
          {teamStats.map((team) => (
            <div key={team.id} className="team-card">
              {/* Team Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  {/* Team Logo */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg"
                    style={{ backgroundColor: team.color }}
                  >
                    {team.shortName}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{team.name}</h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>{team.players.length}/{team.maxPlayers} Players</span>
                      <span>•</span>
                      <span>Budget: ${team.budget}</span>
                    </div>
                  </div>
                </div>

                {/* Category Breakdown */}
                <div className="flex space-x-2">
                  {team.iconPlayers > 0 && (
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold text-stadium-dark">
                        I
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{team.iconPlayers}</div>
                    </div>
                  )}
                  {team.aListPlayers > 0 && (
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-cyan-400 flex items-center justify-center text-xs font-bold text-stadium-dark">
                        A
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{team.aListPlayers}</div>
                    </div>
                  )}
                  {team.bListPlayers > 0 && (
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-cricket-green flex items-center justify-center text-xs font-bold text-white">
                        B
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{team.bListPlayers}</div>
                    </div>
                  )}
                  {team.cListPlayers > 0 && (
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-xs font-bold text-white">
                        C
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{team.cListPlayers}</div>
                    </div>
                  )}
                  {team.dListPlayers > 0 && (
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-xs font-bold text-white">
                        D
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{team.dListPlayers}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Team Players */}
              {team.players.length > 0 ? (
                <div>
                  <h3 className="text-lg font-semibold text-cricket-gold mb-4">Current Squad</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {team.players.map((player) => (
                      <PlayerCard key={player.id} player={player} isSold={true} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">No players assigned yet</p>
                  <p className="text-sm text-gray-500 mt-1">
                    This team is waiting for the auction to begin
                  </p>
                </div>
              )}

              {/* Team Stats Footer */}
              {team.players.length > 0 && (
                <div className="mt-6 pt-6 border-t border-cricket-green/20">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-400">Icon</div>
                      <div className="text-lg font-bold text-yellow-400">{team.iconPlayers}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">A List</div>
                      <div className="text-lg font-bold text-cyan-400">{team.aListPlayers}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">B-D List</div>
                      <div className="text-lg font-bold text-cricket-green">
                        {team.bListPlayers + team.cListPlayers + team.dListPlayers}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Total Value</div>
                      <div className="text-lg font-bold text-cricket-gold">${team.totalValue}M</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {teams.every(team => team.players.length === 0) && (
          <div className="text-center py-16">
            <Trophy className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Teams Built Yet</h3>
            <p className="text-gray-400 mb-6">
              Start the auction to assign players to teams
            </p>
            <a
              href="/auction"
              className="auction-button inline-flex items-center space-x-2"
            >
              <Trophy className="w-5 h-5" />
              <span>Go to Auction</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamsPage;
