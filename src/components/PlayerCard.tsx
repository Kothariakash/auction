import React from 'react';
import { User, Calendar, Shield, Star, Check } from 'lucide-react';
import { Player } from '../types';
import { getPlayerImageUrl } from '../utils/csvParser';

interface PlayerCardProps {
  player: Player;
  isCurrent?: boolean;
  isSold?: boolean;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, isCurrent = false, isSold = false }) => {
  const imageUrl = getPlayerImageUrl(player.photo);

  return (
    <div
      className={`player-card relative overflow-hidden ${
        isCurrent
          ? 'ring-2 ring-cricket-gold glow-effect'
          : isSold
          ? 'opacity-75'
          : ''
      }`}
    >
      {/* Status Badge */}
      <div className="absolute top-2 right-2 z-10">
        {isCurrent && (
          <div className="category-badge bg-cricket-gold text-stadium-dark animate-pulse-slow">
            Current
          </div>
        )}
        {isSold && (
          <div className="category-badge bg-cricket-green/20 text-cricket-green">
            <Check className="w-3 h-3 inline mr-1" />
            Sold
          </div>
        )}
      </div>

      {/* Player Image */}
      <div className="relative h-32 bg-gradient-to-br from-stadium-light to-stadium-dark overflow-hidden">
        <img
          src={imageUrl}
          alt={`${player.firstName} ${player.lastName}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://ui-avatars.com/api/?name=${player.firstName}+${player.lastName}&background=264653&color=fff&size=128`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Category Badge on Image */}
        <div className="absolute bottom-2 left-2">
          <div
            className="category-badge text-white text-xs"
            style={{ backgroundColor: player.category.color }}
          >
            {player.category.name}
          </div>
        </div>
      </div>

      {/* Player Info */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-white mb-1">
            {player.firstName} {player.lastName}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <User className="w-3 h-3" />
            <span>{player.playingStyle}</span>
          </div>
        </div>

        {/* Player Stats */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-cricket-blue" />
            <span className="text-gray-300">Age: {player.age}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-cricket-green" />
            <span className="text-gray-300">ID: {player.id.split('-')[1]}</span>
          </div>
        </div>

        {/* Team Assignment (if sold) */}
        {isSold && player.teamId && (
          <div className="mt-3 pt-3 border-t border-cricket-green/20">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Team</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 rounded-full bg-cricket-gold" />
                <span className="text-xs text-cricket-gold font-semibold">
                  Team {player.teamId.split('-')[1]}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Current Player Indicator */}
        {isCurrent && (
          <div className="mt-3 pt-3 border-t border-cricket-gold/20">
            <div className="flex items-center justify-center space-x-1 text-cricket-gold">
              <Star className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-semibold">Up for Auction</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerCard;
