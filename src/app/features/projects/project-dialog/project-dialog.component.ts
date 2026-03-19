import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Project } from '../../../core/models/resume.model';
import { MatIcon } from "@angular/material/icon";

@Component({
    selector: 'app-project-dialog',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule, MatChipsModule, MatIcon],
    template: `
    <h2 mat-dialog-title class="dialog-title">{{ data.title }}</h2>
    <mat-dialog-content class="dialog-content">
      <div class="category-chip">
        <span class="chip-label">Category</span>
        <span class="chip-value">{{ data.category }}</span>
      </div>
      
      <div class="section">
        <h3 class="section-title">
          <mat-icon>lightbulb</mat-icon> Problem
        </h3>
        <p class="section-text">{{ data.problem }}</p>
      </div>

      <div class="section">
        <h3 class="section-title">
          <mat-icon>build</mat-icon> Solution
        </h3>
        <p class="section-text">{{ data.solution }}</p>
      </div>

      <div class="section">
        <h3 class="section-title">
          <mat-icon>code</mat-icon> Tech Stack
        </h3>
        <mat-chip-set class="tech-chips">
           <mat-chip *ngFor="let tech of data.technologies" class="tech-chip">{{ tech }}</mat-chip>
        </mat-chip-set>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end" class="dialog-actions">
      <button mat-button mat-dialog-close class="close-btn">Close</button>
    </mat-dialog-actions>
  `,
    styles: [`
    .dialog-title {
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
      font-size: 1.5rem;
      margin: 0;
    }

    .dialog-content {
      padding: 24px;
      background: linear-gradient(180deg, rgba(63,81,181,0.02), rgba(255,255,255,0));
    }

    .category-chip {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      padding: 12px 18px;
      background: linear-gradient(135deg, rgba(63,81,181,0.15), rgba(33,150,243,0.1));
      border-radius: 20px;
      border: 1px solid rgba(63,81,181,0.2);
    }

    .chip-label {
      font-size: 0.85rem;
      font-weight: 600;
      opacity: 0.7;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .chip-value {
      font-weight: 700;
      color: #3f51b5;
    }

    .section {
      margin-bottom: 28px;
      animation: fadeInUp 0.6s ease-out;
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

    .section-title {
      font-size: 1.15rem;
      font-weight: 700;
      margin: 0 0 12px 0;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-title mat-icon {
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      width: 24px;
      height: 24px;
      font-size: 24px;
    }

    .section-text {
      line-height: 1.8;
      opacity: 0.85;
      margin: 0;
      font-size: 0.95rem;
    }

    .tech-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
    }

    .tech-chip {
      background: linear-gradient(135deg, #3f51b5, #2196f3) !important;
      color: white !important;
      font-weight: 600;
      border-radius: 20px !important;
      padding: 8px 16px !important;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }

    .tech-chip:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(63,81,181,0.3) !important;
    }

    .dialog-actions {
      padding: 16px 24px;
      background: rgba(63,81,181,0.02);
      border-top: 1px solid rgba(63,81,181,0.1);
    }

    .close-btn {
      border-radius: 20px !important;
      padding: 8px 24px !important;
      font-weight: 600;
      color: #3f51b5 !important;
      transition: all 0.3s ease;
    }

    .close-btn:hover {
      background: rgba(63,81,181,0.1) !important;
      transform: translateX(2px);
    }

    @media (max-width: 480px) {
      .dialog-title {
        font-size: 1.25rem;
      }

      .dialog-content {
        padding: 16px;
      }

      .category-chip {
        margin-bottom: 16px;
        padding: 10px 14px;
        font-size: 0.9rem;
      }

      .section {
        margin-bottom: 20px;
      }

      .section-title {
        font-size: 1rem;
        gap: 6px;
      }

      .section-title mat-icon {
        width: 20px;
        height: 20px;
        font-size: 20px;
      }

      .section-text {
        font-size: 0.9rem;
        line-height: 1.6;
      }

      .tech-chips {
        gap: 8px;
      }

      .tech-chip {
        padding: 6px 12px !important;
        font-size: 0.85rem;
      }

      .dialog-actions {
        padding: 12px 16px;
      }

      .close-btn {
        padding: 6px 18px !important;
        font-size: 0.9rem;
      }
    }
  `]
})
export class ProjectDialogComponent {
    constructor(
        public dialogRef: MatDialogRef<ProjectDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Project
    ) { }
}
