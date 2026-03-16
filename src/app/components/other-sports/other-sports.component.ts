import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-other-sports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './other-sports.component.html',
  styleUrls: ['./other-sports.component.css']
})
export class OtherSportsComponent {
  sports = [
    {
      name: 'Football',
      description: 'International football rankings and match statistics',
      icon: '⚽',
      color: '#FF6B6B'
    },
    {
      name: 'Tennis',
      description: 'ATP and WTA world rankings',
      icon: '🎾',
      color: '#4ECDC4'
    },
    {
      name: 'Basketball',
      description: 'NBA and international league standings',
      icon: '🏀',
      color: '#FFE66D'
    },
    {
      name: 'Hockey',
      description: 'Ice hockey league rankings and stats',
      icon: '🏒',
      color: '#95E1D3'
    },
    {
      name: 'Rugby',
      description: 'World rugby rankings and tournament results',
      icon: '🏈',
      color: '#F38181'
    },
    {
      name: 'Badminton',
      description: 'Badminton world rankings by category',
      icon: '🏸',
      color: '#AA96DA'
    }
  ];
}
