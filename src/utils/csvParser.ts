import Papa from 'papaparse';
import { CSVPlayerData, Player, PlayerCategory } from '../types';

export const parseCSV = (file: File): Promise<CSVPlayerData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data as CSVPlayerData[]);
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};

export const categorizePlayer = (age: number, playingStyle: string): PlayerCategory => {
  const style = playingStyle.toLowerCase();
  
  // Icon players - experienced all-rounders or specialists
  if (age >= 30 && (style.includes('all-rounder') || style.includes('batsman') || style.includes('bowler'))) {
    return {
      id: 'icon',
      name: 'Icon',
      color: '#ffd60a',
      priority: 1,
      description: 'Elite players with proven track record'
    };
  }
  
  // A list - experienced players or skilled all-rounders
  if (age >= 25 || style.includes('all-rounder')) {
    return {
      id: 'a-list',
      name: 'A List',
      color: '#00f5ff',
      priority: 2,
      description: 'Experienced performers and specialists'
    };
  }
  
  // B list - developing players with good skills
  if (age >= 20 || style.includes('batsman') || style.includes('bowler')) {
    return {
      id: 'b-list',
      name: 'B List',
      color: '#2a9d8f',
      priority: 3,
      description: 'Reliable players with potential'
    };
  }
  
  // C list - young promising players
  if (age >= 18) {
    return {
      id: 'c-list',
      name: 'C List',
      color: '#f4a261',
      priority: 4,
      description: 'Emerging talent and prospects'
    };
  }
  
  // D list - youngest players or beginners
  return {
    id: 'd-list',
    name: 'D List',
    color: '#e76f51',
    priority: 5,
    description: 'Rookie and developmental players'
  };
};

export const transformCSVData = (csvData: CSVPlayerData[]): Player[] => {
  return csvData.map((row, index) => {
    const age = parseInt(row.Age) || 18;
    const category = categorizePlayer(age, row['Playing Style']);
    
    return {
      id: `player-${index + 1}`,
      submissionId: row['Submission ID'],
      respondentId: row['Respondent ID'],
      submittedAt: row['Submitted at'],
      photo: row['Upload Your Photo'] || undefined,
      firstName: row['First Name'],
      lastName: row['Last Name'],
      whatsappNumber: row['Whatsapp Number'],
      age,
      playingStyle: row['Playing Style'],
      category,
      status: 'unsold'
    };
  });
};

export const getPlayerImageUrl = (photoUrl?: string): string => {
  if (!photoUrl || photoUrl.trim() === '') {
    return `https://ui-avatars.com/api/?name=Player&background=264653&color=fff&size=128`;
  }
  
  // If it's already a full URL, return as is
  if (photoUrl.startsWith('http')) {
    return photoUrl;
  }
  
  // Otherwise, assume it needs a base URL (adjust as needed)
  return photoUrl;
};
