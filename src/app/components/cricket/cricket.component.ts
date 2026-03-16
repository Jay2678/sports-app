import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CricketService, TeamRanking, PlayerRanking } from '../../services/cricket.service';

@Component({
  selector: 'app-cricket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cricket.component.html',
  styleUrls: ['./cricket.component.css']
})
export class CricketComponent implements OnInit {
  activeFormat: 'T20' | 'ODI' | 'Test' = 'T20';
  activeTab: 'teams' | 'players' = 'teams';
  activePlayerType: 'batting' | 'bowling' | 'allrounder' = 'batting';
  
  playerTypes: string[] = ['batting', 'bowling', 'allrounder'];

  teamRankings: TeamRanking[] = [];
  playerRankings: PlayerRanking[] = [];
  isLoading: boolean = true;

  constructor(private cricketService: CricketService) {}

  ngOnInit(): void {
    this.loadTeamRankings();
  }

  loadTeamRankings(): void {
    this.isLoading = true;
    const format = this.activeFormat;

    if (format === 'T20') {
      this.cricketService.getT20TeamRankings().subscribe(data => {
        this.teamRankings = data;
        this.isLoading = false;
      });
    } else if (format === 'ODI') {
      this.cricketService.getODITeamRankings().subscribe(data => {
        this.teamRankings = data;
        this.isLoading = false;
      });
    } else {
      this.cricketService.getTestTeamRankings().subscribe(data => {
        this.teamRankings = data;
        this.isLoading = false;
      });
    }
  }

  loadPlayerRankings(): void {
    this.isLoading = true;
    const format = this.activeFormat;
    const type = this.activePlayerType;

    if (format === 'T20') {
      this.cricketService.getT20PlayerRankings(type).subscribe(data => {
        this.playerRankings = data;
        this.isLoading = false;
      });
    } else if (format === 'ODI') {
      this.cricketService.getODIPlayerRankings(type).subscribe(data => {
        this.playerRankings = data;
        this.isLoading = false;
      });
    } else {
      this.cricketService.getTestPlayerRankings(type).subscribe(data => {
        this.playerRankings = data;
        this.isLoading = false;
      });
    }
  }

  selectFormat(format: any): void {
    this.activeFormat = format;
    if (this.activeTab === 'teams') {
      this.loadTeamRankings();
    } else {
      this.loadPlayerRankings();
    }
  }

  selectTab(tab: 'teams' | 'players'): void {
    this.activeTab = tab;
    if (tab === 'teams') {
      this.loadTeamRankings();
    } else {
      this.loadPlayerRankings();
    }
  }

  selectPlayerType(type: any): void {
    this.activePlayerType = type;
    this.loadPlayerRankings();
  }
}
