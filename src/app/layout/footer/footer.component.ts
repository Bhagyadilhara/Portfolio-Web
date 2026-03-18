import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, MatToolbarModule],
    template: `
    <mat-toolbar class="footer">
      <span>&copy; {{currentYear}} Bhagya Dilhara. All rights reserved.</span>
      <span class="spacer"></span>
      <span class="version">v1.0.0</span>
    </mat-toolbar>
  `,
    styles: [`
    .footer {
      font-size: 14px;
      background: transparent;
      color: inherit;
      opacity: 0.7;
    }
    .spacer {
      flex: 1 1 auto;
    }
  `]
})
export class FooterComponent { currentYear: number = new Date().getFullYear(); // dynamically sets current year
  }
