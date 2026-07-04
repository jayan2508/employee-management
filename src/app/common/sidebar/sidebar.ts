import { Component, signal } from '@angular/core';
import { SidebarItem } from './side-bar-data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  SidebarItem = SidebarItem;

  isExpand = signal<boolean>(false);

  openSideBar(): void {
    this.isExpand.set(!this.isExpand());
  }
}
