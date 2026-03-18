import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Project } from '../../../core/models/resume.model';

@Component({
    selector: 'app-project-dialog',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule, MatChipsModule],
    template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <div class="category-chip">
        <span class="label">Category:</span> {{ data.category }}
      </div>
      
      <div class="section">
        <h3>Problem</h3>
        <p>{{ data.problem }}</p>
      </div>

      <div class="section">
        <h3>Solution</h3>
        <p>{{ data.solution }}</p>
      </div>

      <div class="section">
        <h3>Tech Stack</h3>
        <mat-chip-set>
           <mat-chip *ngFor="let tech of data.technologies">{{ tech }}</mat-chip>
        </mat-chip-set>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
    styles: [`
    .category-chip {
      margin-bottom: 20px;
      font-size: 0.9rem;
      opacity: 0.8;
      .label { font-weight: 500; }
    }
    .section {
      margin-bottom: 24px;
      h3 {
        font-size: 1.1rem;
        font-weight: 500;
        color: var(--mat-primary-color);
        margin-bottom: 8px;
      }
      p {
        line-height: 1.6;
        opacity: 0.9;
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
