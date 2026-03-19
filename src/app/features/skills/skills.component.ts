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
      <!-- Background Animation -->
      <div class="background-wrapper">
        <div class="gradient-mesh"></div>
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <app-section-header title="Technical Skills" subtitle="My Tech Stack"></app-section-header>

      <div class="skills-grid">
        <mat-card class="skill-card" *ngFor="let category of resume().skills; let i = index">
          <div class="card-background"></div>
          <div class="card-content">
            <mat-card-header>
              <div class="category-header">
                <span class="category-number">0{{ i + 1 }}</span>
                <mat-card-title>{{ category.name }}</mat-card-title>
              </div>
            </mat-card-header>
            <mat-card-content>
              <mat-chip-set class="chip-set">
                <mat-chip *ngFor="let skill of category.skills" [highlighted]="true" class="skill-chip">
                  <span class="skill-text">{{ skill }}</span>
                </mat-chip>
              </mat-chip-set>
            </mat-card-content>
          </div>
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

    .gradient-mesh {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(63,81,181,0.05), rgba(33,150,243,0.05), rgba(255,64,129,0.03));
    }

    .blob {
      position: absolute;
      opacity: 0.1;
      filter: blur(80px);
      border-radius: 50%;
    }

    .blob-1 {
      width: 350px;
      height: 350px;
      background: radial-gradient(circle, #3f51b5, transparent);
      top: -100px;
      right: -100px;
      animation: float 25s infinite ease-in-out;
    }

    .blob-2 {
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, #2196f3, transparent);
      bottom: 10%;
      left: -100px;
      animation: float 30s infinite ease-in-out reverse;
    }

    .blob-3 {
      width: 250px;
      height: 250px;
      background: radial-gradient(circle, #ff4081, transparent);
      top: 50%;
      right: 10%;
      animation: float 28s infinite ease-in-out;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(40px, 40px); }
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 28px;
    }

    .skill-card {
      height: 100%;
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      border: 2px solid rgba(63,81,181,0.1);
      transition: all 0.4s cubic-bezier(0.23, 1, 0.320, 1);
      animation: slideInUp 0.8s ease-out;
      display: flex;
      flex-direction: column;
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .skill-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: linear-gradient(90deg, #3f51b5, #2196f3, #ff4081);
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .skill-card:hover {
      transform: translateY(-15px);
      border-color: rgba(63,81,181,0.3);
      box-shadow: 0 30px 60px rgba(63,81,181,0.2);
    }

    .skill-card:hover::before {
      opacity: 1;
    }

    .card-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(63,81,181,0.03), rgba(33,150,243,0.02));
      opacity: 0;
      transition: opacity 0.4s ease;
      pointer-events: none;
    }

    .skill-card:hover .card-background {
      opacity: 1;
    }

    .card-content {
      position: relative;
      z-index: 1;
      padding: 28px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    mat-card-header {
      margin-bottom: 24px;
      padding: 0;
    }

    .category-header {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .category-number {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      color: white;
      border-radius: 50%;
      font-size: 0.9rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    mat-card-title {
      font-size: 1.3rem;
      font-weight: 700;
      margin: 0;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    mat-card-content {
      padding: 16px 0 0 0;
      flex: 1;
    }

    .chip-set {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .skill-chip {
      background: linear-gradient(135deg, #3f51b5, #2196f3) !important;
      color: white !important;
      font-weight: 600;
      border: none !important;
      border-radius: 20px !important;
      padding: 6px 14px !important;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      cursor: default;
    }

    .skill-chip:hover {
      background: linear-gradient(135deg, #2196f3, #1976d2) !important;
      color: white !important;
      border-color: transparent !important;
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(63,81,181,0.3);
    }

    .skill-text {
      display: inline-block;
    }

    @media (max-width: 1024px) {
      .skills-grid {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 24px;
      }

      .card-content {
        padding: 24px;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 40px 20px;
      }

      .skills-grid {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
      }

      .skill-card {
        border-radius: 16px;
      }

      .card-content {
        padding: 20px;
      }

      mat-card-header {
        margin-bottom: 16px;
      }

      mat-card-title {
        font-size: 1.15rem;
      }

      .category-number {
        width: 36px;
        height: 36px;
        font-size: 0.85rem;
      }

      .chip-set {
        gap: 10px;
      }

      .skill-chip {
        padding: 5px 12px !important;
        font-size: 0.9rem;
      }

      .skill-card:hover {
        transform: translateY(-10px);
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 30px 15px;
      }

      .skills-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .card-content {
        padding: 16px;
      }

      mat-card-header {
        margin-bottom: 12px;
      }

      .category-header {
        gap: 10px;
      }

      .category-number {
        width: 32px;
        height: 32px;
        font-size: 0.8rem;
      }

      mat-card-title {
        font-size: 1.05rem;
      }

      .chip-set {
        gap: 8px;
      }

      .skill-chip {
        padding: 4px 10px !important;
        font-size: 0.85rem;
      }
    }
  `]
})
export class SkillsComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
