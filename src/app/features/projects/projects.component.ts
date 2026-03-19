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
      <!-- Background Animation -->
      <div class="background-wrapper">
        <div class="animated-bg"></div>
        <div class="gradient-blob blob-1"></div>
        <div class="gradient-blob blob-2"></div>
      </div>

      <app-section-header title="Featured Projects" subtitle="Enterprise Solutions Delivered"></app-section-header>

      <div class="projects-grid">
        <mat-card class="project-card" *ngFor="let project of resume().projects; let i = index">
          <div class="card-header-bg"></div>
          <mat-card-header>
            <div class="project-badge">{{ i + 1 }}</div>
            <mat-icon mat-card-avatar color="primary" class="project-icon">folder_special</mat-icon>
            <div class="header-content">
              <mat-card-title>{{ project.title }}</mat-card-title>
              <mat-card-subtitle>{{ project.category }}</mat-card-subtitle>
            </div>
          </mat-card-header>
          <mat-card-content>
            <p class="description">{{ project.problem | slice:0:120 }}...</p>
          </mat-card-content>
          <mat-card-actions align="end">
            <button mat-button color="primary" (click)="openProject(project)" class="view-btn">
              <mat-icon>arrow_forward</mat-icon> View Case Study
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1300px;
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

    .animated-bg {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(63,81,181,0.03), rgba(33,150,243,0.02), rgba(255,64,129,0.02));
      animation: gradientFlow 15s ease infinite;
    }

    @keyframes gradientFlow {
      0% { opacity: 0.5; }
      50% { opacity: 1; }
      100% { opacity: 0.5; }
    }

    .gradient-blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.08;
    }

    .blob-1 {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, #3f51b5, transparent);
      top: -100px;
      right: -100px;
      animation: pulse-blob 20s infinite ease-in-out;
    }

    .blob-2 {
      width: 350px;
      height: 350px;
      background: radial-gradient(circle, #ff4081, transparent);
      bottom: -50px;
      left: -150px;
      animation: pulse-blob 25s infinite ease-in-out reverse;
    }

    @keyframes pulse-blob {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 32px;
    }

    .project-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      border: 2px solid rgba(63,81,181,0.08);
      transition: all 0.4s cubic-bezier(0.23, 1, 0.320, 1);
      animation: slideIn 0.8s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .card-header-bg {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(90deg, #3f51b5, #2196f3, #ff4081, #3f51b5);
      background-size: 300% 100%;
      animation: shimmer 3s infinite;
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    @keyframes shimmer {
      0% { background-position: -300% center; }
      100% { background-position: 300% center; }
    }

    .project-card:hover {
      transform: translateY(-20px);
      border-color: rgba(63,81,181,0.25);
      box-shadow: 0 40px 80px rgba(63,81,181,0.2);
    }

    .project-card:hover .card-header-bg {
      opacity: 1;
    }

    mat-card-header {
      position: relative;
      padding: 24px 24px 16px;
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .project-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      color: white;
      border-radius: 50%;
      font-size: 0.9rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .project-icon {
      width: 48px;
      height: 48px;
      font-size: 28px;
      color: #3f51b5;
      background: rgba(63,81,181,0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .header-content {
      flex: 1;
    }

    mat-card-title {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 4px 0;
      color: #333;
    }

    mat-card-subtitle {
      font-size: 0.9rem;
      opacity: 1;
      color: #666;
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    mat-card-content {
      flex-grow: 1;
      padding: 0 24px 16px;
    }

    .description {
      opacity: 1;
      color: #444;
      line-height: 1.6;
      font-size: 0.95rem;
      margin: 0;
    }

    mat-card-actions {
      padding: 16px 24px 24px;
      display: flex;
      justify-content: flex-end;
    }

    .view-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px !important;
      border-radius: 20px !important;
      font-weight: 600;
      transition: all 0.3s ease;
      background: rgba(63,81,181,0.1) !important;
      color: #3f51b5 !important;
    }

    .view-btn:hover {
      background: linear-gradient(135deg, #3f51b5, #2196f3) !important;
      color: white !important;
      transform: translateX(4px);
    }

    .view-btn mat-icon {
      width: 18px;
      height: 18px;
      font-size: 18px;
    }

    @media (max-width: 1024px) {
      .projects-grid {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 24px;
      }

      .project-card {
        border-radius: 16px;
      }

      mat-card-header {
        padding: 20px 20px 12px;
      }

      mat-card-content {
        padding: 0 20px 12px;
      }

      mat-card-actions {
        padding: 12px 20px 20px;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 40px 20px;
      }

      .projects-grid {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
      }

      mat-card-title {
        font-size: 1.1rem;
      }

      .project-card:hover {
        transform: translateY(-12px);
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 30px 15px;
      }

      .projects-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      mat-card-header {
        padding: 16px 16px 10px;
      }

      mat-card-content {
        padding: 0 16px 10px;
      }

      mat-card-actions {
        padding: 10px 16px 16px;
      }

      mat-card-title {
        font-size: 1rem;
      }

      mat-card-subtitle {
        font-size: 0.8rem;
      }

      .project-icon {
        width: 40px;
        height: 40px;
        font-size: 24px;
      }

      .view-btn {
        font-size: 0.9rem;
        padding: 6px 12px !important;
      }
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
