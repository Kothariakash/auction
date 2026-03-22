import React from 'react';
import { Users, DollarSign, Check } from 'lucide-react';
import { Team } from '../types';

interface TeamSelectorProps {
  teams: Team[];
  selectedTeamId: string;
  onTeamSelect: (teamId: string) => void;
  onAssignPlayer: () => void;
  disabled: boolean;
}

const TeamSelector: React.FC<TeamSelectorProps> = ({
  teams,
  selectedTeamId,
  onTeamSelect,
  onAssignPlayer,
  disabled
}) => {
  const selectedTeam = teams.find(t => t.id === selectedTeamId);

  return (
    <div className="stadium-card p-6">
      <h3 className="text-xl font-bold text-cricket-gold mb-6">Select Team</h3>
      
      {/* Team Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {teams.map((team) => (
          <button
            key={team.id}
            onClick={() => onTeamSelect(team.id)}
            className={`p-3 rounded-lg border-2 transition-all duration-200 ${
              selectedTeamId === team.id
                ? 'border-cricket-gold bg-cricket-gold/20'
                : 'border-cricket-green/30 hover:border-cricket-green/60 bg-stadium-light'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              {/* Placeholder Logo */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: team.color }}
              >
                {team.shortName}
              </div>
              <div className="text-center">
                <div className="text-xs font-semibold text-white">{team.name}</div>
                <div className="text-xs text-gray-400">{team.players.length}/{team.maxPlayers} players</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Selected Team Details */}
      {selectedTeam && (
        <div className="mb-6 p-4 bg-cricket-green/10 rounded-lg border border-cricket-green/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: selectedTeam.color }}
              >
                {selectedTeam.shortName}
              </div>
              <div>
                <div className="font-semibold text-white">{selectedTeam.name}</div>
                <div className="text-xs text-gray-400">
                  {selectedTeam.players.length} players assigned
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-cricket-gold">
                <DollarSign className="w-4 h-4" />
                <span className="font-semibold">{selectedTeam.budget}</span>
              </div>
              <div className="text-xs text-gray-400">Budget</div>
            </div>
          </div>

          {/* Team Players Preview */}
          {selectedTeam.players.length > 0 && (
            <div className="border-t border-cricket-green/20 pt-3">
              <div className="text-xs text-gray-400 mb-2">Current Squad:</div>
              <div className="flex flex-wrap gap-1">
                {selectedTeam.players.slice(0, 5).map((player) => (
                  <div
                    key={player.id}
                    className="text-xs bg-stadium-light px-2 py-1 rounded border border-cricket-green/20"
                  >
                    {player.firstName} {player.lastName}
                  </div>
                ))}
                {selectedTeam.players.length > 5 && (
                  <div className="text-xs bg-stadium-light px-2 py-1 rounded border border-cricket-green/20">
                    +{selectedTeam.players.length - 5} more
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Assign Button */}
      <button
        onClick={onAssignPlayer}
        disabled={disabled || !selectedTeamId}
        className={`w-full py-3 rounded-lg font-bold transition-all duration-200 ${
          disabled || !selectedTeamId
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : 'gold-accent hover:shadow-xl transform hover:scale-105'
        }`}
      >
        {disabled ? (
          'Select a Team'
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <Check className="w-5 h-5" />
            <span>Assign Player to {selectedTeam?.name}</span>
          </div>
        )}
      </button>

      {/* Instructions */}
      {!selectedTeamId && (
        <div className="mt-4 text-center text-xs text-gray-400">
          Select a team to assign the current player
        </div>
      )}
    </div>
  );
};

export default TeamSelector;
