import { NavigationEnd, Router } from '@angular/router';
import { filter, interval, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  pageTitle = 'Dashboard';
  selectedTheme = 'light';
  themeData = [
    {
      id: 1,
      activeIcon: 'icons/light-active.svg',
      inactiveIcon: 'icons/light.svg',
      value: 'light',
    },
    { id: 2, activeIcon: 'icons/dark-active.svg', inactiveIcon: 'icons/dark.svg', value: 'dark' },
  ];

  private now = toSignal(
    interval(1000).pipe(
      startWith(0),
      map(() => new Date()),
    ),
    { initialValue: new Date() },
  );

  readonly greeting = this.getGreeting();
  readonly date = this.formatDate(new Date());

  // time getter (only this updates)
  get time(): string {
    return this.now().toLocaleTimeString('en-US');
  }

  private getGreeting(): string {
    const hour = new Date().getHours();

    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';

    return 'Good Evening';
  }

  private formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.setPageTitle(this.router.url);

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.setPageTitle(event.urlAfterRedirects);
      });
  }

  setPageTitle(url: string): void {
    const titles: Record<string, string> = {
      '/admin/admin-dashboard': 'Dashboard',
      '/admin/user-management': 'User Management',
      '/admin/client-details': 'Client Details',
      '/admin/my-details': 'My Details',
      '/admin/profile': 'User Profile',
      '/admin/bill-management': 'Bill Management',
      '/admin/my-cost': 'My Cost',

      '/user/user-dashboard': 'Dashboard',
      '/user/profile': 'Profile',
    };

    this.pageTitle = titles[url] ?? 'Dashboard';
  }

  toggleTheme(theme: string): void {
    this.selectedTheme = theme;
  }
}
