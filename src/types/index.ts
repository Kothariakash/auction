export interface Player {
  id: string;
  submissionId: string;
  respondentId: string;
  submittedAt: string;
  photo?: string;
  firstName: string;
  lastName: string;
  whatsappNumber: string;
  age: number;
  playingStyle: string;
  category: PlayerCategory;
  teamId?: string;
  soldPrice?: number;
  status: 'unsold' | 'sold';
}

export interface PlayerCategory {
  id: string;
  name: string;
  color: string;
  priority: number;
  description: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
  color: string;
  players: Player[];
  budget: number;
  maxPlayers: number;
}

export interface AuctionState {
  currentCategory: PlayerCategory | null;
  currentPlayer: Player | null;
  auctionStatus: 'not_started' | 'in_progress' | 'completed';
  soldPlayers: Player[];
  unsoldPlayers: Player[];
}

export interface CSVPlayerData {
  'Submission ID': string;
  'Respondent ID': string;
  'Submitted at': string;
  'Upload Your Photo': string;
  'First Name': string;
  'Last Name': string;
  'Whatsapp Number': string;
  Age: string;
  'Playing Style': string;
}
