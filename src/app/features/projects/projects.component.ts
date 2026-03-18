import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ResumeDataService } from '../../core/services/resume-data.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { ProjectDialogComponent } from './project-dialog/project-dialog.component';
import { Project } from '../../core/models/resume.model';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDialogModule, SectionHeaderComponent],
    template: `
    <div class="container">
      <app-section-header title="Featured Projects" subtitle="Enterprise Solutions Delivered"></app-section-header>

      <div class="projects-grid">
        <mat-card class="project-card" *ngFor="let project of resume().projects">
          <mat-card-header>
            <mat-icon mat-card-avatar color="primary">folder_special</mat-icon>
            <mat-card-title>{{ project.title }}</mat-card-title>
            <mat-card-subtitle>{{ project.category }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p class="description">{{ project.problem | slice:0:100 }}...</p>
          </mat-card-content>
          <mat-card-actions align="end">
            <button mat-button color="primary" (click)="openProject(project)">
              View Case Study
            </button>
          </mat-card-actions>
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
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
    }
    .project-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: transform 0.3s, box-shadow 0.3s;
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.2);
      }
    }
    mat-card-content {
      flex-grow: 1;
      padding-top: 16px;
    }
    .description {
      opacity: 0.8;
      line-height: 1.5;
    }
  `]
})
export class ProjectsComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
    dialog = inject(MatDialog);

    openProject(project: Project) {
        this.dialog.open(ProjectDialogComponent, {
            data: project,
            width: '600px',
            maxWidth: '90vw'
        });
    }
}
