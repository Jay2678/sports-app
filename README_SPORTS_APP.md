# Sports Dashboard - Angular Web Application

A modern, responsive Angular web application for viewing sports content with Cricket rankings and other sports information.

## Features

### 🔐 Authentication
- **Login Page** with demo credentials
- Demo Username: `demo`
- Demo Password: `demo123`
- Session management with localStorage persistence
- Protected routes using AuthGuard

### 🏏 Cricket Module
- **Team Rankings** by format:
  - T20 International
  - ODI (One Day International)
  - Test Cricket
- **Player Rankings** with three categories:
  - Batting Rankings
  - Bowling Rankings
  - All-rounder Rankings
- Displays comprehensive statistics including:
  - Current rank and rating
  - Points/rating score
  - Number of matches played
  - Country representation

### ⚽ Other Sports
- Overview cards for multiple sports:
  - Football
  - Tennis
  - Basketball
  - Hockey
  - Rugby
  - Badminton
- Ready for expansion with additional sport data

## Project Structure

```
sports-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.css
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.css
│   │   │   ├── cricket/
│   │   │   │   ├── cricket.component.ts
│   │   │   │   ├── cricket.component.html
│   │   │   │   └── cricket.component.css
│   │   │   └── other-sports/
│   │   │       ├── other-sports.component.ts
│   │   │       ├── other-sports.component.html
│   │   │       └── other-sports.component.css
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   └── cricket.service.ts
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── app.ts
│   │   ├── app.routes.ts
│   │   ├── app.config.ts
│   │   └── app.html
│   ├── styles.css
│   └── main.ts
├── package.json
├── angular.json
└── README.md
```

## Technology Stack

- **Angular 18+**: Latest version with standalone components
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming with Observables
- **CSS3**: Modern styling with gradients and transitions
- **HttpClientModule**: For API calls (mock data currently)

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd sports-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Application

1. **Start the development server:**
   ```bash
   npm start
   ```
   Or alternatively:
   ```bash
   node node_modules/@angular/cli/bin/ng.js serve
   ```

2. **Open your browser:**
   ```
   http://localhost:4200
   ```

3. **Login with demo credentials:**
   - Username: `demo`
   - Password: `demo123`

## Components Overview

### Login Component (`login.component.ts`)
- Handles user authentication
- Validates credentials against demo account
- Shows helpful error messages
- Provides visual feedback during login

### Dashboard Component (`dashboard.component.ts`)
- Main layout after login
- Displays Cricket and Other Sports tiles
- Shows current user and logout button
- Routes to appropriate content based on selection

### Cricket Component (`cricket.component.ts`)
- **Format Tabs**: Switch between T20, ODI, and Test
- **Content Tabs**: 
  - Team Rankings
  - Player Rankings
- **Player Type Selection**: Batting, Bowling, Allrounder
- Real-time data loading with loading states

### Other Sports Component (`other-sports.component.ts`)
- Grid layout of sports cards
- Each card shows sport icon, name, and description
- Ready for implementation of individual sport pages

## Services

### AuthService
- Manages authentication state
- Handles login/logout operations
- Persists user session in localStorage
- Observable-based for reactive updates

### CricketService
- Provides cricket team and player rankings
- Mock data implementation (ready for API integration)
- Separate methods for different formats (T20, ODI, Test)
- Returns TypeScript interfaces for type safety

## Styling Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Gradients**: Purple and blue color schemes
- **Smooth Animations**: Transitions and fade effects
- **Interactive Elements**: Hover effects and active states
- **Accessibility**: Proper contrast ratios and semantic HTML

## Authentication Flow

1. User navigates to `/login` or root URL
2. Enters demo credentials (demo/demo123)
3. AuthService validates credentials
4. On success:
   - User session saved to localStorage
   - Navigation to `/dashboard`
   - AuthGuard allows access
5. On logout:
   - Session cleared from localStorage
   - Navigation back to `/login`

## Data Structure

### TeamRanking Interface
```typescript
interface TeamRanking {
  rank: number;
  team: string;
  country: string;
  points: number;
  matches: number;
}
```

### PlayerRanking Interface
```typescript
interface PlayerRanking {
  rank: number;
  player: string;
  team: string;
  country: string;
  rating: number;
  matches: number;
}
```

## Future Enhancements

1. **API Integration**: Connect to real Cricbuzz API or similar service
2. **Individual Sport Pages**: Implement detailed views for Football, Tennis, etc.
3. **Real-time Updates**: Add WebSocket support for live rankings
4. **User Preferences**: Save favorite teams/players
5. **Search Functionality**: Filter teams and players by name or country
6. **Charts and Graphs**: Visualize statistics with charts
7. **Mobile App**: Convert to React Native or Flutter
8. **Dark Mode**: Theme switching capability
9. **Notifications**: Push notifications for ranking updates
10. **Social Features**: Share rankings and compare stats

## API Endpoints (Ready for Integration)

The cricket service methods are structured to work with REST APIs:

- `GET /api/cricket/rankings/t20/teams` - T20 Team Rankings
- `GET /api/cricket/rankings/odi/teams` - ODI Team Rankings
- `GET /api/cricket/rankings/test/teams` - Test Team Rankings
- `GET /api/cricket/rankings/t20/players/batting` - T20 Batting Rankings
- `GET /api/cricket/rankings/t20/players/bowling` - T20 Bowling Rankings
- `GET /api/cricket/rankings/odi/players/batting` - ODI Batting Rankings
- `GET /api/cricket/rankings/odi/players/bowling` - ODI Bowling Rankings
- `GET /api/cricket/rankings/test/players/batting` - Test Batting Rankings
- `GET /api/cricket/rankings/test/players/bowling` - Test Bowling Rankings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- **Bundle Size**: Optimized with Angular's tree-shaking
- **Load Time**: Fast initial load with lazy loading ready
- **Memory**: Efficient state management with RxJS
- **Rendering**: OnPush change detection ready

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliant
- Screen reader friendly

## Security

- Password validation (demo only)
- Session timeout ready
- localStorage for safe credential storage
- HTTPS ready for production
- CORS configured for API calls

## Contributing

To extend this application:

1. Create new components in appropriate folders
2. Add services for new data requirements
3. Follow the existing code style and patterns
4. Update routing in `app.routes.ts`
5. Add unit tests for new features

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the Angular documentation:
- [Angular Official Docs](https://angular.dev)
- [Angular CLI Docs](https://angular.dev/tools/cli)

## Version Information

- **Angular**: 18.0.0+
- **Node.js**: 18.0.0+
- **TypeScript**: 5.2.0+
- **RxJS**: 7.8.0+

---

**Application Created**: March 16, 2026

**Last Updated**: March 16, 2026
