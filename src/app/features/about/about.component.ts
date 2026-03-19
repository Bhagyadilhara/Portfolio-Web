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
      <!-- Background Animation -->
      <div class="background-wrapper">
        <div class="gradient-bg"></div>
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
      </div>

      <app-section-header title="About Me" subtitle="Professional Profile"></app-section-header>

      <mat-card class="about-card">
        <div class="content-wrapper">
          <div class="image-column">
             <div class="image-frame">
               <img src="assets/profile.png" alt="Profile" class="profile-image">
             </div>
          </div>
          
          <div class="text-column">
            <h3 class="headline">{{ resume().profile.title }}</h3>
            <p class="summary">{{ resume().profile.summary }}</p>
            
            <div class="details-grid">
              <div class="detail-item">
                <div class="detail-icon">
                  <mat-icon>location_on</mat-icon>
                </div>
                <span>{{ resume().profile.location }}</span>
              </div>
              <div class="detail-item">
                <div class="detail-icon">
                  <mat-icon>email</mat-icon>
                </div>
                <a [href]="'mailto:' + resume().profile.email">{{ resume().profile.email }}</a>
              </div>
              <div class="detail-item">
                <div class="detail-icon">
                  <mat-icon>phone</mat-icon>
                </div>
                <span>{{ resume().profile.phone }}</span>
              </div>
              <div class="detail-item">
                <div class="detail-icon">
                  <mat-icon>school</mat-icon>
                </div>
                <span>B.Sc. (Hons) in IT</span>
              </div>
            </div>

            <div class="stats-row">
               <div class="stat-card">
                 <span class="stat-number">4+</span>
                 <span class="stat-label">Years Experience</span>
               </div>
               <div class="stat-card">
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
      max-width: 1200px;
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
      overflow: hidden;
      pointer-events: none;
    }

    .gradient-bg {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(-45deg, rgba(63,81,181,0.05), rgba(33,150,243,0.05), rgba(255,64,129,0.05));
      animation: gradientShift 20s ease infinite;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .floating-shape {
      position: absolute;
      opacity: 0.08;
      filter: blur(60px);
      border-radius: 50%;
    }

    .shape-1 {
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, #3f51b5, transparent);
      top: -100px;
      right: -100px;
      animation: float 25s infinite ease-in-out;
    }

    .shape-2 {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, #ff4081, transparent);
      bottom: -50px;
      left: -100px;
      animation: float 30s infinite ease-in-out reverse;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(50px, 50px); }
    }
    
    .about-card {
      padding: 50px;
      border-radius: 20px;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      animation: slideUp 0.8s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .content-wrapper {
      display: flex;
      gap: 50px;
      align-items: flex-start;
    }

    .image-column {
      flex: 0 0 280px;
      display: flex;
      justify-content: center;
      animation: fadeInLeft 1s ease-out 0.2s backwards;
    }

    .image-frame {
      position: relative;
      width: 240px;
      height: 240px;
      border-radius: 50%;
      overflow: hidden;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      padding: 3px;
      box-shadow: 0 20px 50px rgba(63,81,181,0.3);
    }

    .image-frame::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
      z-index: 1;
      border-radius: 50%;
    }

    .profile-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }

    @keyframes fadeInLeft {
      from {
        opacity: 0;
        transform: translateX(-40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .text-column {
      flex: 1;
      animation: fadeInRight 1s ease-out 0.3s backwards;
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .headline {
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .summary {
      font-size: 1.1rem;
      line-height: 1.8;
      margin-bottom: 2rem;
      opacity: 1;
      color: #444;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
      margin-bottom: 2.5rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 15px;
      background: rgba(63,81,181,0.1);
      border-radius: 12px;
      transition: all 0.3s ease;
      color: #333;
    }

    .detail-item:hover {
      background: rgba(63,81,181,0.1);
      transform: translateY(-3px);
    }

    .detail-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      border-radius: 50%;
      color: white;
    }

    .detail-item a {
      color: #3f51b5;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .detail-item a:hover {
      color: #ff4081;
    }

    .stats-row {
      display: flex;
      gap: 30px;
      margin-top: 2.5rem;
      border-top: 2px solid rgba(63,81,181,0.1);
      padding-top: 2rem;
    }

    .stat-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
      padding: 1.5rem;
      background: linear-gradient(135deg, rgba(63,81,181,0.1), rgba(33,150,243,0.1));
      border-radius: 12px;
      border-left: 4px solid #3f51b5;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(63,81,181,0.15);
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, #3f51b5, #ff4081);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 0.95rem;
      font-weight: 600;
      opacity: 1;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    @media (max-width: 1024px) {
      .about-card {
        padding: 40px;
      }

      .content-wrapper {
        gap: 40px;
      }

      .headline {
        font-size: 1.75rem;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 40px 20px;
      }

      .about-card {
        padding: 30px 20px;
      }

      .content-wrapper {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 30px;
      }

      .image-column {
        flex: 0 0 auto;
      }

      .headline {
        font-size: 1.5rem;
      }

      .summary {
        font-size: 1rem;
      }

      .details-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }

      .detail-item {
        flex-direction: column;
        text-align: center;
        padding: 12px;
      }

      .detail-icon {
        width: 36px;
        height: 36px;
      }

      .stats-row {
        width: 100%;
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
      }

      .stat-card {
        flex: 0 1 calc(50% - 10px);
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 30px 15px;
      }

      .about-card {
        padding: 25px 15px;
      }

      .image-column {
        flex: 0 0 auto;
        margin-bottom: 1rem;
      }

      .image-frame {
        width: 180px;
        height: 180px;
      }

      .headline {
        font-size: 1.4rem;
      }

      .summary {
        font-size: 1rem;
      }

      .details-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .detail-item {
        padding: 10px;
        font-size: 0.9rem;
      }

      .detail-icon {
        width: 32px;
        height: 32px;
      }

      .stats-row {
        gap: 15px;
        padding-top: 1.5rem;
      }

      .stat-card {
        flex: 1;
        padding: 1rem;
      }

      .stat-number {
        font-size: 2rem;
      }

      .stat-label {
        font-size: 0.85rem;
      }
    }
  `]
})
export class AboutComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
