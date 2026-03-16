import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface TeamRanking {
  rank: number;
  team: string;
  country: string;
  points: number;
  matches: number;
}

export interface PlayerRanking {
  rank: number;
  player: string;
  team: string;
  country: string;
  rating: number;
  matches: number;
}

export interface CricketData {
  t20TeamRankings: TeamRanking[];
  odiTeamRankings: TeamRanking[];
  testTeamRankings: TeamRanking[];
  t20BattingRankings: PlayerRanking[];
  t20BowlingRankings: PlayerRanking[];
  odiBattingRankings: PlayerRanking[];
  odiBowlingRankings: PlayerRanking[];
  testBattingRankings: PlayerRanking[];
  testBowlingRankings: PlayerRanking[];
}

@Injectable({
  providedIn: 'root'
})
export class CricketService {

  constructor(private http: HttpClient) { }

  // Mock data - In production, this would be fetched from an API
  getCricketData(): Observable<CricketData> {
    return of(this.getMockCricketData());
  }

  getT20TeamRankings(): Observable<TeamRanking[]> {
    return this.getCricketData().pipe(
      map(data => data.t20TeamRankings)
    );
  }

  getODITeamRankings(): Observable<TeamRanking[]> {
    return this.getCricketData().pipe(
      map(data => data.odiTeamRankings)
    );
  }

  getTestTeamRankings(): Observable<TeamRanking[]> {
    return this.getCricketData().pipe(
      map(data => data.testTeamRankings)
    );
  }

  getT20PlayerRankings(type: 'batting' | 'bowling' | 'allrounder'): Observable<PlayerRanking[]> {
    return this.getCricketData().pipe(
      map(data => {
        if (type === 'batting') return data.t20BattingRankings;
        if (type === 'bowling') return data.t20BowlingRankings;
        return data.t20BattingRankings.slice(0, 10);
      })
    );
  }

  getODIPlayerRankings(type: 'batting' | 'bowling' | 'allrounder'): Observable<PlayerRanking[]> {
    return this.getCricketData().pipe(
      map(data => {
        if (type === 'batting') return data.odiBattingRankings;
        if (type === 'bowling') return data.odiBowlingRankings;
        return data.odiBattingRankings.slice(0, 10);
      })
    );
  }

  getTestPlayerRankings(type: 'batting' | 'bowling' | 'allrounder'): Observable<PlayerRanking[]> {
    return this.getCricketData().pipe(
      map(data => {
        if (type === 'batting') return data.testBattingRankings;
        if (type === 'bowling') return data.testBowlingRankings;
        return data.testBattingRankings.slice(0, 10);
      })
    );
  }

  private getMockCricketData(): CricketData {
    return {
      t20TeamRankings: [
        { rank: 1, team: 'Afghanistan', country: 'AFG', points: 270, matches: 25 },
        { rank: 2, team: 'India', country: 'IND', points: 268, matches: 26 },
        { rank: 3, team: 'Pakistan', country: 'PAK', points: 265, matches: 24 },
        { rank: 4, team: 'Australia', country: 'AUS', points: 260, matches: 25 },
        { rank: 5, team: 'Bangladesh', country: 'BAN', points: 255, matches: 23 },
        { rank: 6, team: 'West Indies', country: 'WI', points: 250, matches: 22 },
        { rank: 7, team: 'England', country: 'ENG', points: 245, matches: 24 },
        { rank: 8, team: 'South Africa', country: 'SA', points: 240, matches: 21 },
      ],
      odiTeamRankings: [
        { rank: 1, team: 'India', country: 'IND', points: 130, matches: 50 },
        { rank: 2, team: 'Pakistan', country: 'PAK', points: 128, matches: 48 },
        { rank: 3, team: 'England', country: 'ENG', points: 125, matches: 49 },
        { rank: 4, team: 'Australia', country: 'AUS', points: 120, matches: 47 },
        { rank: 5, team: 'South Africa', country: 'SA', points: 115, matches: 46 },
        { rank: 6, team: 'New Zealand', country: 'NZ', points: 112, matches: 45 },
        { rank: 7, team: 'Bangladesh', country: 'BAN', points: 108, matches: 44 },
        { rank: 8, team: 'West Indies', country: 'WI', points: 105, matches: 43 },
      ],
      testTeamRankings: [
        { rank: 1, team: 'India', country: 'IND', points: 133, matches: 80 },
        { rank: 2, team: 'Australia', country: 'AUS', points: 130, matches: 79 },
        { rank: 3, team: 'Pakistan', country: 'PAK', points: 128, matches: 78 },
        { rank: 4, team: 'England', country: 'ENG', points: 125, matches: 77 },
        { rank: 5, team: 'South Africa', country: 'SA', points: 118, matches: 76 },
        { rank: 6, team: 'New Zealand', country: 'NZ', points: 115, matches: 75 },
        { rank: 7, team: 'West Indies', country: 'WI', points: 110, matches: 74 },
        { rank: 8, team: 'Bangladesh', country: 'BAN', points: 108, matches: 73 },
      ],
      t20BattingRankings: [
        { rank: 1, player: 'Babar Azam', team: 'Pakistan', country: 'PAK', rating: 890, matches: 85 },
        { rank: 2, player: 'Virat Kohli', team: 'India', country: 'IND', rating: 875, matches: 110 },
        { rank: 3, player: 'Rohit Sharma', team: 'India', country: 'IND', rating: 865, matches: 145 },
        { rank: 4, player: 'Aaron Finch', team: 'Australia', country: 'AUS', rating: 855, matches: 95 },
        { rank: 5, player: 'Eoin Morgan', team: 'England', country: 'ENG', rating: 840, matches: 108 },
        { rank: 6, player: 'Jos Buttler', team: 'England', country: 'ENG', rating: 835, matches: 92 },
        { rank: 7, player: 'David Warner', team: 'Australia', country: 'AUS', rating: 820, matches: 110 },
        { rank: 8, player: 'Kane Williamson', team: 'New Zealand', country: 'NZ', rating: 810, matches: 70 },
        { rank: 9, player: 'Marcus Stoinis', team: 'Australia', country: 'AUS', rating: 800, matches: 65 },
        { rank: 10, player: 'Suryakumar Yadav', team: 'India', country: 'IND', rating: 790, matches: 55 },
      ],
      t20BowlingRankings: [
        { rank: 1, player: 'Rashid Khan', team: 'Afghanistan', country: 'AFG', rating: 885, matches: 75 },
        { rank: 2, player: 'Jasprit Bumrah', team: 'India', country: 'IND', rating: 875, matches: 80 },
        { rank: 3, player: 'Pat Cummins', team: 'Australia', country: 'AUS', rating: 860, matches: 68 },
        { rank: 4, player: 'Yuzvendra Chahal', team: 'India', country: 'IND', rating: 850, matches: 90 },
        { rank: 5, player: 'Ish Sodhi', team: 'New Zealand', country: 'NZ', rating: 840, matches: 60 },
        { rank: 6, player: 'Adil Rashid', team: 'England', country: 'ENG', rating: 835, matches: 65 },
        { rank: 7, player: 'Anrich Nortje', team: 'South Africa', country: 'SA', rating: 825, matches: 55 },
        { rank: 8, player: 'Mark Wood', team: 'England', country: 'ENG', rating: 815, matches: 58 },
      ],
      odiBattingRankings: [
        { rank: 1, player: 'Virat Kohli', team: 'India', country: 'IND', rating: 900, matches: 260 },
        { rank: 2, player: 'Babar Azam', team: 'Pakistan', country: 'PAK', rating: 890, matches: 95 },
        { rank: 3, player: 'Kane Williamson', team: 'New Zealand', country: 'NZ', rating: 885, matches: 165 },
        { rank: 4, player: 'Rohit Sharma', team: 'India', country: 'IND', rating: 880, matches: 220 },
        { rank: 5, player: 'Steve Smith', team: 'Australia', country: 'AUS', rating: 875, matches: 156 },
        { rank: 6, player: 'Jonny Bairstow', team: 'England', country: 'ENG', rating: 865, matches: 120 },
        { rank: 7, player: 'Faf du Plessis', team: 'South Africa', country: 'SA', rating: 860, matches: 140 },
        { rank: 8, player: 'Shai Hope', team: 'West Indies', country: 'WI', rating: 850, matches: 135 },
      ],
      odiBowlingRankings: [
        { rank: 1, player: 'Jasprit Bumrah', team: 'India', country: 'IND', rating: 885, matches: 135 },
        { rank: 2, player: 'Pat Cummins', team: 'Australia', country: 'AUS', rating: 875, matches: 112 },
        { rank: 3, player: 'Shaheen Shah Afridi', team: 'Pakistan', country: 'PAK', rating: 870, matches: 85 },
        { rank: 4, player: 'Trent Boult', team: 'New Zealand', country: 'NZ', rating: 860, matches: 144 },
        { rank: 5, player: 'Chris Woakes', team: 'England', country: 'ENG', rating: 850, matches: 124 },
        { rank: 6, player: 'Kagiso Rabada', team: 'South Africa', country: 'SA', rating: 840, matches: 118 },
        { rank: 7, player: 'Anrich Nortje', team: 'South Africa', country: 'SA', rating: 835, matches: 98 },
        { rank: 8, player: 'Jason Holder', team: 'West Indies', country: 'WI', rating: 830, matches: 110 },
      ],
      testBattingRankings: [
        { rank: 1, player: 'Virat Kohli', team: 'India', country: 'IND', rating: 910, matches: 110 },
        { rank: 2, player: 'Kane Williamson', team: 'New Zealand', country: 'NZ', rating: 905, matches: 162 },
        { rank: 3, player: 'Steve Smith', team: 'Australia', country: 'AUS', rating: 900, matches: 156 },
        { rank: 4, player: 'Babar Azam', team: 'Pakistan', country: 'PAK', rating: 890, matches: 88 },
        { rank: 5, player: 'Root Joe', team: 'England', country: 'ENG', rating: 885, matches: 164 },
        { rank: 6, player: 'Ben Stokes', team: 'England', country: 'ENG', rating: 880, matches: 146 },
        { rank: 7, player: 'Marnus Labuschagne', team: 'Australia', country: 'AUS', rating: 875, matches: 98 },
        { rank: 8, player: 'Cheteshwar Pujara', team: 'India', country: 'IND', rating: 870, matches: 103 },
      ],
      testBowlingRankings: [
        { rank: 1, player: 'Jasprit Bumrah', team: 'India', country: 'IND', rating: 895, matches: 45 },
        { rank: 2, player: 'Pat Cummins', team: 'Australia', country: 'AUS', rating: 885, matches: 42 },
        { rank: 3, player: 'Neil Wagner', team: 'New Zealand', country: 'NZ', rating: 875, matches: 65 },
        { rank: 4, player: 'Josh Hazlewood', team: 'Australia', country: 'AUS', rating: 870, matches: 58 },
        { rank: 5, player: 'Ishant Sharma', team: 'India', country: 'IND', rating: 860, matches: 113 },
        { rank: 6, player: 'Stuart Broad', team: 'England', country: 'ENG', rating: 855, matches: 161 },
        { rank: 7, player: 'James Anderson', team: 'England', country: 'ENG', rating: 850, matches: 168 },
        { rank: 8, player: 'Kagiso Rabada', team: 'South Africa', country: 'SA', rating: 845, matches: 56 },
      ]
    };
  }
}
