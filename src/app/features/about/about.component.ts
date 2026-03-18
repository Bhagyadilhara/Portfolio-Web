import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ResumeDataService } from '../../core/services/resume-data.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, SectionHeaderComponent],
    template: `
    <div class="container">
      <app-section-header title="About Me" subtitle="Professional Profile"></app-section-header>

      <mat-card class="about-card">
        <div class="content-wrapper">
          <div class="image-column">
             <div class="profile-placeholder">
                <mat-icon class="avatar-icon">person</mat-icon>
             </div>
             <!-- <img src="assets/profile.jpg" alt="Profile" class="profile-image"> -->
          </div>
          
          <div class="text-column">
            <h3 class="headline">{{ resume().profile.title }}</h3>
            <p class="summary">{{ resume().profile.summary }}</p>
            
            <div class="details-grid">
              <div class="detail-item">
                <mat-icon>location_on</mat-icon>
                <span>{{ resume().profile.location }}</span>
              </div>
              <div class="detail-item">
                <mat-icon>email</mat-icon>
                <a [href]="'mailto:' + resume().profile.email">{{ resume().profile.email }}</a>
              </div>
              <div class="detail-item">
                <mat-icon>phone</mat-icon>
                <span>{{ resume().profile.phone }}</span>
              </div>
              <div class="detail-item">
                <mat-icon>school</mat-icon>
                <span>B.Sc. (Hons) in IT</span>
              </div>
            </div>

            <div class="stats-row">
               <div class="stat-item">
                 <span class="stat-number">4+</span>
                 <span class="stat-label">Years Exp</span>
               </div>
               <div class="stat-item">
                 <span class="stat-number">3+</span>
                 <span class="stat-label">Major Projects</span>
               </div>
            </div>
          </div>
        </div>
      </mat-card>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 20px;
    }
    
    .about-card {
      padding: 40px;
      border-radius: 16px;
    }

    .content-wrapper {
      display: flex;
      gap: 40px;
      align-items: flex-start;
    }

    .image-column {
      flex: 0 0 250px;
      display: flex;
      justify-content: center;
    }

    .profile-placeholder {
      width: 200px;
      height: 200px;
      background-color: var(--mat-card-background-color);
      border: 4px solid var(--mat-primary-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }

    .avatar-icon {
      transform: scale(4);
      color: var(--mat-primary-color);
    }

    .text-column {
      flex: 1;
    }

    .headline {
      font-size: 1.5rem;
      font-weight: 500;
      color: var(--mat-primary-color);
      margin-top: 0;
    }

    .summary {
      font-size: 1.1rem;
      line-height: 1.6;
      margin-bottom: 30px;
      opacity: 0.9;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 30px;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 10px;
      opacity: 0.8;
       a {
           color: inherit;
           text-decoration: none;
           &:hover { text-decoration: underline; }
       }
    }

    .stats-row {
        display: flex;
        gap: 40px;
        margin-top: 20px;
        border-top: 1px solid rgba(255,255,255,0.1);
        padding-top: 20px;
    }
    
    :host-context(.light-theme) .stats-row {
         border-top: 1px solid rgba(0,0,0,0.1);
    }

    .stat-item {
        display: flex;
        flex-direction: column;
    }
    
    .stat-number {
        font-size: 2rem;
        font-weight: 700;
        color: var(--mat-accent-color);
    }
    
    .stat-label {
        font-size: 0.9rem;
        opacity: 0.7;
    }

    @media (max-width: 768px) {
      .content-wrapper {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      .details-grid {
        justify-items: center;
      }
      .stats-row {
          justify-content: center;
      }
    }
  `]
})
export class AboutComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
