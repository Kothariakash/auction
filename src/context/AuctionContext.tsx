import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Player, Team, AuctionState, PlayerCategory } from '../types';
import { placeholderTeams } from '../data/teams';

interface AuctionContextType {
  state: AuctionState;
  teams: Team[];
  players: Player[];
  currentCategory: PlayerCategory | null;
  dispatch: React.Dispatch<AuctionAction>;
  assignPlayerToTeam: (playerId: string, teamId: string) => void;
  startAuction: () => void;
  nextPlayer: () => void;
  selectCategory: (category: PlayerCategory) => void;
  uploadPlayers: (players: Player[]) => void;
}

type AuctionAction =
  | { type: 'SET_PLAYERS'; payload: Player[] }
  | { type: 'START_AUCTION' }
  | { type: 'SELECT_CATEGORY'; payload: PlayerCategory }
  | { type: 'NEXT_PLAYER' }
  | { type: 'ASSIGN_PLAYER'; payload: { playerId: string; teamId: string } }
  | { type: 'COMPLETE_AUCTION' };

const initialState: AuctionState = {
  currentCategory: null,
  currentPlayer: null,
  auctionStatus: 'not_started',
  soldPlayers: [],
  unsoldPlayers: []
};

const auctionReducer = (state: AuctionState, action: AuctionAction): AuctionState => {
  switch (action.type) {
    case 'SET_PLAYERS':
      return {
        ...state,
        unsoldPlayers: action.payload
      };
    
    case 'START_AUCTION':
      return {
        ...state,
        auctionStatus: 'in_progress'
      };
    
    case 'SELECT_CATEGORY':
      return {
        ...state,
        currentCategory: action.payload,
        currentPlayer: null
      };
    
    case 'NEXT_PLAYER':
      if (!state.currentCategory) return state;
      
      const categoryPlayers = state.unsoldPlayers.filter(
        p => p.category.id === state.currentCategory?.id
      );
      
      if (categoryPlayers.length === 0) return state;
      
      const nextPlayer = categoryPlayers[0];
      
      return {
        ...state,
        currentPlayer: nextPlayer
      };
    
    case 'ASSIGN_PLAYER':
      if (!state.currentPlayer) return state;
      
      const updatedSoldPlayers = [...state.soldPlayers, { ...state.currentPlayer, status: 'sold' as const }];
      const updatedUnsoldPlayers = state.unsoldPlayers.filter(p => p.id !== state.currentPlayer?.id);
      
      return {
        ...state,
        currentPlayer: null,
        soldPlayers: updatedSoldPlayers,
        unsoldPlayers: updatedUnsoldPlayers
      };
    
    case 'COMPLETE_AUCTION':
      return {
        ...state,
        auctionStatus: 'completed',
        currentPlayer: null
      };
    
    default:
      return state;
  }
};

const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

export const AuctionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(auctionReducer, initialState);
  const [teams, setTeams] = React.useState<Team[]>(placeholderTeams);
  const [players, setPlayers] = React.useState<Player[]>([]);
  const [currentCategory, setCurrentCategory] = React.useState<PlayerCategory | null>(null);

  const assignPlayerToTeam = (playerId: string, teamId: string) => {
    const player = state.soldPlayers.find(p => p.id === playerId) || state.currentPlayer;
    if (!player) return;

    setTeams(prevTeams => 
      prevTeams.map(team => {
        if (team.id === teamId) {
          return {
            ...team,
            players: [...team.players, { ...player, teamId, status: 'sold' as const }]
          };
        }
        return team;
      })
    );

    if (state.currentPlayer?.id === playerId) {
      dispatch({ type: 'ASSIGN_PLAYER', payload: { playerId, teamId } });
    }
  };

  const startAuction = () => {
    dispatch({ type: 'START_AUCTION' });
  };

  const nextPlayer = () => {
    dispatch({ type: 'NEXT_PLAYER' });
  };

  const selectCategory = (category: PlayerCategory) => {
    setCurrentCategory(category);
    dispatch({ type: 'SELECT_CATEGORY', payload: category });
  };

  const uploadPlayers = (newPlayers: Player[]) => {
    setPlayers(newPlayers);
    dispatch({ type: 'SET_PLAYERS', payload: newPlayers });
  };

  return (
    <AuctionContext.Provider
      value={{
        state,
        teams,
        players,
        currentCategory,
        dispatch,
        assignPlayerToTeam,
        startAuction,
        nextPlayer,
        selectCategory,
        uploadPlayers
      }}
    >
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuction = () => {
  const context = useContext(AuctionContext);
  if (context === undefined) {
    throw new Error('useAuction must be used within an AuctionProvider');
  }
  return context;
};
