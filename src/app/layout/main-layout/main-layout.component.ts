import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
    template: `
    <app-navbar>
      <div class="content-container">
        <router-outlet></router-outlet>
      </div>
      <app-footer></app-footer>
    </app-navbar>
  `,
    styles: [`
    .content-container {
      min-height: calc(100vh - 64px - 64px); /* Rough calc */
      padding-top: 20px;
    }
  `]
})
export class MainLayoutComponent { }
