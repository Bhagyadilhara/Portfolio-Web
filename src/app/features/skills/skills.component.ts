import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { ResumeDataService } from '../../core/services/resume-data.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatChipsModule, SectionHeaderComponent],
    template: `
    <div class="container">
      <app-section-header title="Technical Skills" subtitle="My Tech Stack"></app-section-header>

      <div class="skills-grid">
        <mat-card class="skill-card" *ngFor="let category of resume().skills">
          <mat-card-header>
            <mat-card-title>{{ category.name }}</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <mat-chip-set class="chip-set">
              <mat-chip *ngFor="let skill of category.skills" [highlighted]="true" color="primary">
                {{ skill }}
              </mat-chip>
            </mat-chip-set>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
    }

    .skill-card {
      height: 100%;
      transition: transform 0.3s ease;
      &:hover {
        transform: translateY(-5px);
       /* box-shadow: 0 8px 16px rgba(0,0,0,0.2);*/ 
       /* Note: default mat-card elevation handles shadow, but can enhance here */
      }
    }

    mat-card-header {
      margin-bottom: 16px;
    }

    mat-card-title {
      font-size: 1.25rem;
      font-weight: 500;
      color: var(--mat-primary-color);
    }

    .chip-set {
       margin-top: 8px;
    }
  `]
})
export class SkillsComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
