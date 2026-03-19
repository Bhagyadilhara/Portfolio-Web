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
      <!-- Animated Background Elements -->
      <div class="background-wrapper">
        <div class="gradient-bg"></div>
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
        <div class="glow-orb orb-1"></div>
        <div class="glow-orb orb-2"></div>
      </div>

      <!-- Hero Content -->
      <div class="hero-content">
        <div class="greeting-wrapper">
          <h2 class="greeting">👋 Welcome to my portfolio</h2>
        </div>
        
        <h1 class="name">{{ resume().profile.name }}</h1>
        
        <div class="title-badges">
          <span class="badge">{{ resume().profile.title }}</span>
          <span class="badge">Full-Stack Developer</span>
        </div>
        
        <p class="tagline">
          Crafting elegant solutions with <span class="highlight">.NET</span> & <span class="highlight">Angular</span>
          <br>
          <span class="subtagline">Turning ideas into scalable enterprise applications</span>
        </p>
        
        <div class="tech-stack">
          <span class="tech-item"><mat-icon>code</mat-icon> .NET Core</span>
          <span class="tech-item"><mat-icon>web</mat-icon> Angular</span>
          <span class="tech-item"><mat-icon>cloud</mat-icon> Azure</span>
          <span class="tech-item"><mat-icon>storage</mat-icon> SQL</span>
        </div>

        <div class="cta-group">
          <a mat-raised-button color="primary" href="#contact" class="btn-primary">
            <mat-icon>mail</mat-icon> Get In Touch
          </a>
          <a mat-stroked-button color="accent" class="btn-secondary" href="assets/resume.pdf" download="Bhagya_Dilhara_Resume.pdf">
            <mat-icon>download</mat-icon> Download CV
          </a>
        </div>

        <div class="scroll-indicator">
          <span>Scroll to explore</span>
          <div class="mouse-wheel">
            <div class="wheel"></div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .hero-container {
      height: calc(100vh - 64px);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      text-align: center;
      padding: 0 20px;
    }

    /* Background Elements */
    .background-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
      overflow: hidden;
    }

    .gradient-bg {
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(-45deg, #3f51b5, #e91e63, #2196f3, #3f51b5);
      background-size: 400% 400%;
      animation: gradientShift 15s ease infinite;
      opacity: 0.8;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Floating Shapes */
    .floating-shape {
      position: absolute;
      opacity: 0.15;
      filter: blur(40px);
    }

    .shape-1 {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, #3f51b5 0%, transparent 70%);
      top: -100px;
      right: -100px;
      animation: float 20s infinite ease-in-out;
    }

    .shape-2 {
      width: 350px;
      height: 350px;
      background: radial-gradient(circle, #ff4081 0%, transparent 70%);
      bottom: -50px;
      left: -100px;
      animation: float 25s infinite ease-in-out reverse;
    }

    .shape-3 {
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, #2196f3 0%, transparent 70%);
      top: 50%;
      right: 10%;
      animation: float 22s infinite ease-in-out;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0) rotate(0deg); }
      33% { transform: translate(30px, -30px) rotate(120deg); }
      66% { transform: translate(-20px, 20px) rotate(240deg); }
    }

    /* Glow Orbs */
    .glow-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
      opacity: 0.2;
    }

    .orb-1 {
      width: 200px;
      height: 200px;
      background: radial-gradient(circle, #3f51b5, transparent);
      top: 20%;
      left: 10%;
      animation: pulse 8s infinite;
    }

    .orb-2 {
      width: 250px;
      height: 250px;
      background: radial-gradient(circle, #ff4081, transparent);
      bottom: 20%;
      right: 15%;
      animation: pulse 10s infinite reverse;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 0.2; }
      50% { transform: scale(1.2); opacity: 0.3; }
    }

    /* Hero Content */
    .hero-content {
      z-index: 2;
      max-width: 900px;
      animation: fadeInUp 1s ease-out;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .greeting-wrapper {
      margin-bottom: 1.5rem;
      animation: fadeInUp 1s ease-out 0.1s backwards;
    }

    .greeting {
      font-size: 1.3rem;
      font-weight: 500;
      margin: 0;
      color: rgba(255, 255, 255, 0.8);
      letter-spacing: 0.5px;
    }

    .name {
      font-size: 5rem;
      font-weight: 800;
      margin: 0.5rem 0;
      line-height: 1.1;
      background: linear-gradient(135deg, #3f51b5, #ff4081, #2196f3);
      background-size: 300% 300%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 8s ease infinite, fadeInUp 1s ease-out 0.2s backwards;
      letter-spacing: -2px;
    }

    .title-badges {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin: 1.5rem 0;
      flex-wrap: wrap;
      animation: fadeInUp 1s ease-out 0.3s backwards;
    }

    .badge {
      background: rgba(63, 81, 181, 0.2);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      padding: 0.6rem 1.5rem;
      border-radius: 50px;
      font-size: 1rem;
      font-weight: 500;
      color: #fff;
      transition: all 0.3s ease;
    }

    .badge:hover {
      background: rgba(255, 64, 129, 0.3);
      border-color: rgba(255, 255, 255, 0.5);
      transform: translateY(-2px);
    }

    .tagline {
      font-size: 1.3rem;
      margin: 2rem auto;
      max-width: 700px;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.6;
      animation: fadeInUp 1s ease-out 0.4s backwards;
    }

    .subtagline {
      display: block;
      font-size: 0.95rem;
      opacity: 0.75;
      margin-top: 0.5rem;
      font-weight: 300;
    }

    .highlight {
      color: #ff4081;
      font-weight: 600;
      position: relative;
    }

    .tech-stack {
      display: flex;
      gap: 2rem;
      justify-content: center;
      margin: 3rem 0;
      flex-wrap: wrap;
      animation: fadeInUp 1s ease-out 0.5s backwards;
    }

    .tech-item {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      font-size: 1.05rem;
      opacity: 0.85;
      padding: 0.8rem 1.5rem;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 30px;
      transition: all 0.3s ease;
    }

    .tech-item:hover {
      background: rgba(63, 81, 181, 0.3);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-4px);
    }

    .tech-item mat-icon {
      font-size: 1.3rem;
      width: 1.3rem;
      height: 1.3rem;
    }

    .cta-group {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
      margin: 3.5rem 0;
      animation: fadeInUp 1s ease-out 0.6s backwards;
    }

    .btn-primary,
    .btn-secondary {
      font-size: 1.05rem;
      padding: 0.9rem 2.5rem !important;
      border-radius: 50px !important;
      font-weight: 600;
      transition: all 0.3s ease !important;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .btn-primary {
      background: linear-gradient(135deg, #3f51b5, #2196f3) !important;
      box-shadow: 0 10px 30px rgba(63, 81, 181, 0.4);
    }

    .btn-primary:hover {
      transform: translateY(-3px) !important;
      box-shadow: 0 15px 40px rgba(63, 81, 181, 0.6) !important;
    }

    .btn-secondary {
      border: 2px solid rgba(255, 255, 255, 0.5) !important;
      background: transparent !important;
      color: #fff !important;
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      border-color: rgba(255, 255, 255, 0.8) !important;
      transform: translateY(-3px) !important;
    }

    /* Scroll Indicator */
    .scroll-indicator {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      opacity: 1;
      animation: fadeInUp 2s ease-out 1s backwards;
    }

    .scroll-indicator span {
      font-size: 0.9rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.9);
    }

    .mouse-wheel {
      width: 25px;
      height: 40px;
      border: 2px solid rgba(255, 255, 255, 0.5);
      border-radius: 15px;
      display: flex;
      justify-content: center;
      padding: 5px;
      animation: bounce 2s infinite;
    }

    .wheel {
      width: 3px;
      height: 8px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 2px;
      animation: scroll 1.5s infinite;
    }

    @keyframes scroll {
      0% {
        opacity: 1;
        transform: translateY(0);
      }
      100% {
        opacity: 0;
        transform: translateY(10px);
      }
    }

    @keyframes bounce {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .name {
        font-size: 4rem;
      }

      .tagline {
        font-size: 1.15rem;
      }

      .tech-stack {
        gap: 1.5rem;
      }
    }

    @media (max-width: 768px) {
      .hero-container {
        height: auto;
        min-height: 90vh;
        padding: 40px 20px;
      }

      .name {
        font-size: 2.8rem;
        margin-top: 1rem;
      }

      .greeting {
        font-size: 1.1rem;
      }

      .title-badges {
        flex-direction: column;
        gap: 0.8rem;
      }

      .badge {
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
      }

      .tagline {
        font-size: 1rem;
        margin: 1.5rem auto;
      }

      .tech-stack {
        gap: 1rem;
        flex-direction: column;
        align-items: center;
      }

      .tech-item {
        width: 100%;
        max-width: 280px;
        justify-content: center;
      }

      .cta-group {
        flex-direction: column;
        gap: 1rem;
        margin: 2.5rem 0;
      }

      .btn-primary,
      .btn-secondary {
        width: 100%;
        max-width: 280px;
      }

      .scroll-indicator {
        bottom: 20px;
      }
    }

    @media (max-width: 480px) {
      .hero-container {
        min-height: 100vh;
      }

      .greeting-wrapper {
        margin-bottom: 1rem;
      }

      .name {
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
      }

      .title-badges {
        gap: 0.5rem;
      }

      .badge {
        padding: 0.5rem 1.2rem;
        font-size: 0.9rem;
      }

      .tagline {
        font-size: 0.95rem;
        line-height: 1.5;
      }

      .tech-stack {
        margin: 2rem 0;
        gap: 0.8rem;
      }

      .tech-item {
        font-size: 0.95rem;
        padding: 0.7rem 1.2rem;
      }

      .cta-group {
        margin: 2rem 0;
        gap: 0.8rem;
      }

      .btn-primary,
      .btn-secondary {
        font-size: 0.95rem;
        padding: 0.8rem 2rem !important;
        width: 100%;
      }

      .scroll-indicator {
        display: none;
      }
    }
  `]
})
export class HeroComponent {
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;
}
