import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-section-header',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="section-header">
      <h2 class="title">{{ title }}</h2>
      <div class="divider"></div>
      <p class="subtitle" *ngIf="subtitle">{{ subtitle }}</p>
    </div>
  `,
    styles: [`
    .section-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .title {
      font-size: 2.5rem;
      margin-bottom: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .divider {
      width: 60px;
      height: 4px;
      background-color: var(--mat-primary-color, #3f51b5); /* Fallback */
      margin: 0 auto 16px;
      border-radius: 2px;
    }
    .subtitle {
      font-size: 1.1rem;
      color: rgba(255, 255, 255, 0.7);
    }
    :host-context(.light-theme) .subtitle {
        color: rgba(0,0,0,0.6);
    }
  `]
})
export class SectionHeaderComponent {
    @Input() title: string = '';
    @Input() subtitle: string = '';
}
