import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-section-header',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="section-header">
      <div class="header-decoration">
        <span class="decoration-dot"></span>
        <span class="decoration-dot"></span>
        <span class="decoration-dot"></span>
      </div>
      <h2 class="title">{{ title }}</h2>
      <div class="divider"></div>
      <p class="subtitle" *ngIf="subtitle">{{ subtitle }}</p>
    </div>
  `,
    styles: [`
    .section-header {
      text-align: center;
      margin-bottom: 50px;
      animation: fadeInDown 0.8s ease-out;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .header-decoration {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .decoration-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      opacity: 0.6;
      animation: float 3s infinite ease-in-out;
    }

    .decoration-dot:nth-child(2) {
      animation-delay: 0.1s;
      opacity: 1;
    }

    .decoration-dot:nth-child(3) {
      animation-delay: 0.2s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    .title {
      font-size: 2.8rem;
      margin: 0 0 16px 0;
      font-weight: 800;
      background: linear-gradient(135deg, #3f51b5, #2196f3, #ff4081);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 300% 300%;
      animation: gradientFlow 8s ease infinite;
      letter-spacing: -1px;
    }

    @keyframes gradientFlow {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    .divider {
      width: 80px;
      height: 5px;
      background: linear-gradient(90deg, #3f51b5, #2196f3, #ff4081);
      margin: 0 auto 20px;
      border-radius: 3px;
      box-shadow: 0 5px 20px rgba(63,81,181,0.3);
      animation: expandWidth 0.8s ease-out;
    }

    @keyframes expandWidth {
      from {
        width: 0;
      }
      to {
        width: 80px;
      }
    }

    .subtitle {
      font-size: 1.2rem;
      color: rgba(0, 0, 0, 0.75);
      margin: 0;
      font-weight: 500;
      opacity: 1;
      animation: fadeInUp 0.8s ease-out 0.2s backwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    :host-context(.light-theme) .subtitle {
      color: rgba(0, 0, 0, 0.6);
    }

    :host-context(.dark-theme) .subtitle {
      color: rgba(255, 255, 255, 0.7);
    }

    @media (max-width: 1024px) {
      .section-header {
        margin-bottom: 40px;
      }

      .title {
        font-size: 2.3rem;
      }

      .subtitle {
        font-size: 1.05rem;
      }
    }

    @media (max-width: 768px) {
      .section-header {
        margin-bottom: 30px;
      }

      .title {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1rem;
      }

      .divider {
        width: 60px;
      }
    }

    @media (max-width: 480px) {
      .section-header {
        margin-bottom: 25px;
      }

      .title {
        font-size: 1.6rem;
      }

      .header-decoration {
        gap: 8px;
      }

      .decoration-dot {
        width: 6px;
        height: 6px;
      }

      .subtitle {
        font-size: 0.95rem;
      }
    }
  `]
})
export class SectionHeaderComponent {
    @Input() title: string = '';
    @Input() subtitle: string = '';
}
