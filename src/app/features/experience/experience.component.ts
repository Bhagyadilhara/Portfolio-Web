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
                <div class="period">
                   <mat-icon class="calendar-icon">calendar_today</mat-icon>
                   {{ job.period }}
                </div>
              </div>
              
              <ul class="responsibilities">
                <li *ngFor="let item of job.description">{{ item }}</li>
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
      max-width: 900px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .timeline {
      position: relative;
      padding-left: 30px;
    }

    .timeline-item {
      position: relative;
      padding-bottom: 40px;
    }

    .timeline-marker {
      position: absolute;
      left: -36px;
      top: 0;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: var(--mat-primary-color);
      border: 4px solid var(--mat-card-background-color); 
      /* Simulate gap with border matching background */
      box-shadow: 0 0 0 2px var(--mat-primary-color);
      z-index: 1;
    }

    .timeline-connector {
      position: absolute;
      left: -29px;
      top: 16px;
      bottom: -16px; /* Connect to next marker */
      width: 2px;
      background-color: rgba(128, 128, 128, 0.3);
    }
    
    :host-context(.dark-theme) .timeline-marker {
         border-color: #303030; /* Match dark theme bg */
    }

    .job-card {
      padding: 24px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 10px;
    }

    .role {
      font-size: 1.25rem;
      font-weight: 500;
      margin: 0 0 4px 0;
      color: var(--mat-primary-color);
    }

    .company {
      font-size: 1rem;
      font-weight: 400;
      margin: 0;
      opacity: 0.9;
    }

    .period {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      opacity: 0.7;
      background: rgba(0,0,0,0.05); /* Light bg for badge feel */
      padding: 4px 8px;
      border-radius: 4px;
    }
    
    :host-context(.dark-theme) .period {
        background: rgba(255,255,255,0.05);
    }

    .calendar-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .responsibilities {
      margin: 0;
      padding-left: 20px;
      li {
        margin-bottom: 8px;
        line-height: 1.5;
        opacity: 0.85;
      }
    }

    @media (max-width: 600px) {
      .card-header {
        flex-direction: column;
      }
    }
  `]
})
export class ExperienceComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
