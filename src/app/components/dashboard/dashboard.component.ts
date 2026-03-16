import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CricketComponent } from '../cricket/cricket.component';
import { OtherSportsComponent } from '../other-sports/other-sports.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CricketComponent, OtherSportsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  activeSection: any = 'cricket';
  currentUser: string | null = null;

  constructor(private authService: AuthService, private router: Router) {
    this.currentUser = this.authService.getCurrentUser();
  }

  selectSection(section: any): void {
    this.activeSection = section;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
