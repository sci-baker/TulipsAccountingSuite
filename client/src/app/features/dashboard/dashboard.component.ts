import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  isCollapsed = signal(false);
  pageTitle = signal('Dashboard');

  get user() { return this.auth.currentUser; }

  ngOnInit(): void {
    // تحديث العنوان فوراً عند التنقل
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let route = this.activatedRoute.firstChild;
        while (route?.firstChild) route = route.firstChild;
        return route?.snapshot.data['title'] || 'Overview';
      })
    ).subscribe(title => {
      this.pageTitle.set(title);
    });
  }

  toggleSidebar() { this.isCollapsed.update(v => !v); }
  
  logout() { this.auth.logout(); }
}