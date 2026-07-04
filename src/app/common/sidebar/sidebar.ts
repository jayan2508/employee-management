import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { financeMenuItems, mainMenuItems } from './side-bar-data';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  @Input() isCollapsed = false;
  mainMenuItems = mainMenuItems;
  financeMenuItems = financeMenuItems;
  currentUrl = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.currentUrl = this.router.url;

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentUrl = event.urlAfterRedirects;
      });
  }

  isActive(route: string): boolean {
    return this.currentUrl === route;
  }
}
