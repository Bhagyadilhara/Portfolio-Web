import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ResumeDataService } from '../../core/services/resume-data.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatIconModule, SectionHeaderComponent],
    template: `
    <div class="container">
      <!-- Background Animation -->
      <div class="background-wrapper">
        <div class="gradient-orb orb-1"></div>
        <div class="gradient-orb orb-2"></div>
      </div>

      <app-section-header title="Professional Experience" subtitle="My Career Journey"></app-section-header>

      <div class="timeline">
        <div class="timeline-item" *ngFor="let job of resume().experience; let last = last">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <mat-card class="job-card">
              <div class="card-header">
                <div class="role-company">
                  <h3 class="role">{{ job.role }}</h3>
                  <h4 class="company">{{ job.company }}</h4>
                </div>
                <div class="period-badge">
                   <mat-icon class="calendar-icon">calendar_today</mat-icon>
                   {{ job.period }}
                </div>
              </div>
              
              <ul class="responsibilities">
                <li *ngFor="let item of job.description">
                  <span class="bullet-icon">→</span>
                  {{ item }}
                </li>
              </ul>
            </mat-card>
          </div>
          <div class="timeline-connector" *ngIf="!last"></div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 60px 20px;
      position: relative;
      overflow: hidden;
    }

    /* Background Animation */
    .background-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: -1;
      pointer-events: none;
    }

    .gradient-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.05;
    }

    .orb-1 {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, #3f51b5, transparent);
      top: 10%;
      right: -200px;
      animation: float 30s infinite ease-in-out;
    }

    .orb-2 {
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, #ff4081, transparent);
      bottom: 10%;
      left: -150px;
      animation: float 35s infinite ease-in-out reverse;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(50px, 50px); }
    }

    .timeline {
      position: relative;
      padding-left: 40px;
    }

    .timeline-item {
      position: relative;
      padding-bottom: 50px;
      animation: slideInUp 0.8s ease-out;
      animation-fill-mode: both;
    }

    .timeline-item:nth-child(1) { animation-delay: 0.1s; }
    .timeline-item:nth-child(2) { animation-delay: 0.2s; }
    .timeline-item:nth-child(3) { animation-delay: 0.3s; }
    .timeline-item:nth-child(4) { animation-delay: 0.4s; }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .timeline-marker {
      position: absolute;
      left: -49px;
      top: 8px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      border: 4px solid #fff;
      box-shadow: 0 0 0 3px #3f51b5, 0 0 15px rgba(63,81,181,0.4);
      z-index: 1;
      transition: all 0.3s ease;
    }

    .timeline-item:hover .timeline-marker {
      transform: scale(1.3);
      box-shadow: 0 0 0 3px #3f51b5, 0 0 25px rgba(63,81,181,0.8);
    }

    .timeline-connector {
      position: absolute;
      left: -39px;
      top: 28px;
      bottom: -50px;
      width: 2px;
      background: linear-gradient(180deg, #3f51b5, rgba(63,81,181,0.2));
    }

    .job-card {
      padding: 28px 32px;
      border-radius: 16px;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      border-left: 5px solid #3f51b5;
      transition: all 0.3s ease;
    }

    .job-card:hover {
      box-shadow: 0 20px 50px rgba(63,81,181,0.2);
      transform: translateX(10px);
      border-left-color: #ff4081;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 15px;
    }

    .role-company {
      flex: 1;
      min-width: 250px;
    }

    .role {
      font-size: 1.4rem;
      font-weight: 700;
      margin: 0 0 6px 0;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .company {
      font-size: 1rem;
      font-weight: 600;
      margin: 0;
      opacity: 1;
      color: #555;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .period-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.95rem;
      font-weight: 600;
      color: #3f51b5;
      background: linear-gradient(135deg, rgba(63,81,181,0.15), rgba(33,150,243,0.15));
      padding: 10px 16px;
      border-radius: 20px;
      border: 1px solid rgba(63,81,181,0.3);
      white-space: nowrap;
    }

    .calendar-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: #3f51b5;
    }

    .responsibilities {
      margin: 0;
      padding-left: 0;
      list-style: none;
    }

    .responsibilities li {
      margin-bottom: 12px;
      line-height: 1.7;
      opacity: 1;
      color: #333;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding-left: 0;
    }

    .bullet-icon {
      display: inline-block;
      width: 20px;
      flex-shrink: 0;
      color: #3f51b5;
      font-weight: 700;
      opacity: 1;
    }

    .responsibilities li:last-child {
      margin-bottom: 0;
    }

    @media (max-width: 1024px) {
      .job-card {
        padding: 24px 28px;
      }

      .role {
        font-size: 1.25rem;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 40px 20px;
      }

      .timeline {
        padding-left: 30px;
      }

      .timeline-marker {
        left: -39px;
      }

      .timeline-connector {
        left: -29px;
      }

      .card-header {
        flex-direction: column;
      }

      .period-badge {
        align-self: flex-start;
      }

      .job-card {
        padding: 20px 24px;
      }

      .role {
        font-size: 1.15rem;
      }

      .company {
        font-size: 0.9rem;
      }

      .responsibilities li {
        margin-bottom: 10px;
        font-size: 0.95rem;
      }
    }

    @media (max-width: 480px) {
      .timeline {
        padding-left: 20px;
      }

      .timeline-marker {
        left: -29px;
        width: 16px;
        height: 16px;
        border-width: 3px;
      }

      .timeline-connector {
        left: -19px;
      }

      .job-card {
        padding: 16px 20px;
        margin-left: -10px;
      }

      .role {
        font-size: 1rem;
      }

      .company {
        font-size: 0.85rem;
      }

      .period-badge {
        font-size: 0.85rem;
        padding: 8px 12px;
      }

      .responsibilities li {
        font-size: 0.9rem;
        gap: 10px;
      }

      .bullet-icon {
        width: 16px;
      }
    }
  `]
})
export class ExperienceComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
