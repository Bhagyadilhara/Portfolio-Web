import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ResumeDataService } from '../../core/services/resume-data.service';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule],
    template: `
    <div class="hero-container">
      <div class="hero-content">
        <h2 class="greeting">Hello, I'm</h2>
        <h1 class="name">{{ resume().profile.name }}</h1>
        <h2 class="title">{{ resume().profile.title }}</h2>
        <p class="tagline">
          Building scalable enterprise solutions with <span class="highlight">.NET</span> & <span class="highlight">Angular</span>
        </p>
        
        <div class="tech-stack">
          <span class="tech-item"><mat-icon>code</mat-icon> .NET Core</span>
          <span class="tech-item"><mat-icon>web</mat-icon> Angular</span>
          <span class="tech-item"><mat-icon>cloud</mat-icon> Azure</span>
          <span class="tech-item"><mat-icon>storage</mat-icon> SQL</span>
        </div>

        <div class="cta-group">
          <a mat-raised-button color="primary" href="#contact">
            <mat-icon>mail</mat-icon> Contact Me
          </a>
          <a mat-stroked-button color="accent" class="secondary-cta" href="assets/resume.pdf" download="Bhagya_Dilhara_Resume.pdf">
            <mat-icon>download</mat-icon> Download CV
          </a>
        </div>
      </div>
      
      <div class="background-animation"></div>
    </div>
  `,
    styles: [`
    .hero-container {
      height: calc(100vh - 64px); /* Adjust for navbar */
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      text-align: center;
      padding: 0 20px;
    }

    .hero-content {
      z-index: 2;
      max-width: 800px;
      animation: fadeIn 1s ease-out;
    }

    .greeting {
      font-size: 1.5rem;
      font-weight: 300;
      margin-bottom: 0.5rem;
      color: var(--mat-primary-color);
    }

    .name {
      font-size: 4rem;
      font-weight: 700;
      margin: 0;
      line-height: 1.1;
      background: linear-gradient(45deg, #3f51b5, #ff4081);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .title {
      font-size: 2rem;
      font-weight: 400;
      margin-top: 0.5rem;
      margin-bottom: 1.5rem;
      opacity: 0.9;
    }

    .tagline {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
      opacity: 0.8;
    }

    .highlight {
      color: #ff4081; /* Accent color */
      font-weight: 500;
    }

    .tech-stack {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .tech-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1rem;
      opacity: 0.8;
    }

    .cta-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .secondary-cta {
      border: 1px solid currentColor;
    }

    /* Background Gradient Animation */
    .background-animation {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(63,81,181,0.1) 0%, rgba(0,0,0,0) 70%);
      z-index: 1;
      animation: pulse 10s infinite alternate;
    }

    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.5; }
      100% { transform: scale(1.2); opacity: 0.8; }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .name { font-size: 2.5rem; }
      .title { font-size: 1.5rem; }
      .tech-stack { gap: 1rem; }
      .hero-container { height: auto; min-height: 80vh; padding: 40px 20px; }
    }
  `]
})
export class HeroComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
