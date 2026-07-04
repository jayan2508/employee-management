import { Sidebar } from '../../common/sidebar/sidebar';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Header } from '../../common/header/header';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  imports: [
    Sidebar,
    Header,
    NzIconModule,
    NzMenuModule,
    NzLayoutModule,
    NzButtonModule,
    RouterOutlet,
    CommonModule,
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  isCollapsed = false;
  protected readonly date = new Date();
}
