# GPL Cricket Auction Application

A modern, production-quality cricket auction application built for GPL with a premium sports theme and real-time auction functionality.

## Features

- **Live Auction Interface**: Real-time player auction with smooth transitions and animations
- **Player Management**: CSV upload support for player data with intelligent categorization
- **Team Squads**: Complete team view with player assignments and squad composition
- **Smart Categories**: Automatic player categorization (Icon, A, B, C, D lists)
- **Premium UI**: Cricket-stadium inspired dark theme with gold/green/blue accents
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom cricket-themed design system
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Lucide React
- **CSV Parsing**: Papa Parse
- **Build Tool**: Vite

## File Structure

```
gpl-auction/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation component
│   │   ├── PlayerCard.tsx      # Player display card
│   │   └── TeamSelector.tsx    # Team selection interface
│   ├── context/
│   │   └── AuctionContext.tsx  # Global state management
│   ├── data/
│   │   └── teams.ts            # Placeholder team data
│   ├── pages/
│   │   ├── HomePage.tsx        # Landing page with CSV upload
│   │   ├── AuctionPage.tsx     # Main auction interface
│   │   └── TeamsPage.tsx       # Team squads view
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── utils/
│   │   └── csvParser.ts        # CSV parsing and categorization
│   ├── App.tsx                 # Main application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles
├── public/
│   └── gpl-icon.svg           # GPL logo (to be added)
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gpl-auction
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### 1. Upload Player Data

- Go to the Home page
- Upload a CSV file with the following columns:
  - `First Name`
  - `Last Name`
  - `Age`
  - `Playing Style`
  - `Upload Your Photo` (optional)

### 2. Start Auction

- Navigate to the Auction page
- Select a player category (Icon, A, B, C, or D list)
- Click "Start Auction" to begin
- Use "Next Player" to bring up players for auction
- Select a team and assign the player

### 3. View Teams

- Go to the Teams page to see all team squads
- View player compositions by category
- Monitor team budgets and squad sizes

## Player Categorization

Players are automatically categorized based on age and playing style:

- **Icon Players**: Age 30+ with specialist skills
- **A List**: Age 25+ or all-rounders
- **B List**: Age 20+ with specific skills
- **C List**: Age 18+ emerging talent
- **D List**: Youngest players and beginners

## Customization

### Replacing Placeholder Teams

Update `src/data/teams.ts` with your actual team data:

```typescript
export const teams: Team[] = [
  {
    id: 'your-team-id',
    name: 'Your Team Name',
    shortName: 'YTN',
    logo: '/path/to/logo.png', // Add your logo
    color: '#your-brand-color',
    players: [],
    budget: 100,
    maxPlayers: 11
  },
  // ... more teams
];
```

### Adding GPL Branding

1. Replace the placeholder icon in `public/gpl-icon.svg`
2. Update the branding colors in `tailwind.config.js`
3. Modify team names and logos in `src/data/teams.ts`

## CSV Format

Your CSV file should include these columns:

```csv
Submission ID,Respondent ID,Submitted at,Upload Your Photo,First Name,Last Name,Whatsapp Number,Age,Playing Style
1,resp1,2024-01-01,,John,Doe,+1234567890,25,Batsman
2,resp2,2024-01-01,,Jane,Smith,+1234567891,28,Bowler
```

## Features for Future Enhancement

- [ ] Real-time bidding system
- [ ] Team budget management
- [ ] Live auction timer
- [ ] Player statistics dashboard
- [ ] Export auction results
- [ ] Multi-language support
- [ ] Dark/light theme toggle

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository or contact the development team.

---

**Note**: This application uses placeholder team names and logos. Replace them with your actual GPL teams and branding before production use.
