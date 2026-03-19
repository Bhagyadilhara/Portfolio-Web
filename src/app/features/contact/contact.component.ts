import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { ResumeDataService } from '../../core/services/resume-data.service';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatSnackBarModule,
        MatIconModule,
        SectionHeaderComponent
    ],
    template: `
    <div class="container">
      <!-- Background Animation -->
      <div class="background-wrapper">
        <div class="gradient-overlay"></div>
        <div class="blob blob-left"></div>
        <div class="blob blob-right"></div>
      </div>

      <app-section-header title="Get In Touch" subtitle="Let's build something together"></app-section-header>

      <div class="content-wrapper">
        <div class="contact-info">
          <h3>Contact Info</h3>
          <p class="intro-text">Feel free to reach out for collaborations or just a friendly hello.</p>
          
          <div class="info-card">
            <div class="info-item">
              <div class="info-icon">
                <mat-icon>email</mat-icon>
              </div>
              <div class="info-content">
                <span class="info-label">Email</span>
                <a [href]="'mailto:' + resume().profile.email" class="info-value">{{ resume().profile.email }}</a>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <mat-icon>phone</mat-icon>
              </div>
              <div class="info-content">
                <span class="info-label">Phone</span>
                <span class="info-value">{{ resume().profile.phone }}</span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <mat-icon>location_on</mat-icon>
              </div>
              <div class="info-content">
                <span class="info-label">Location</span>
                <span class="info-value">{{ resume().profile.location }}</span>
              </div>
            </div>
          </div>
        </div>

        <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
          <div class="form-group">
            <mat-form-field appearance="outline" class="form-field">
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" placeholder="John Doe">
              <mat-error *ngIf="contactForm.get('name')?.hasError('required')">
                Name is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="form-field">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" placeholder="john@example.com">
              <mat-error *ngIf="contactForm.get('email')?.hasError('required')">
                Email is required
              </mat-error>
              <mat-error *ngIf="contactForm.get('email')?.hasError('email')">
                Please enter a valid email
              </mat-error>
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" class="form-field full-width">
            <mat-label>Subject</mat-label>
            <input matInput formControlName="subject" placeholder="Project Inquiry">
            <mat-error *ngIf="contactForm.get('subject')?.hasError('required')">
              Subject is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="form-field full-width">
            <mat-label>Message</mat-label>
            <textarea matInput formControlName="message" rows="5" placeholder="Tell me about your project..."></textarea>
            <mat-error *ngIf="contactForm.get('message')?.hasError('required')">
              Message is required
            </mat-error>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" [disabled]="contactForm.invalid || isSubmitting" class="submit-btn">
             <mat-icon>{{ isSubmitting ? 'hourglass_empty' : 'send' }}</mat-icon> 
             {{ isSubmitting ? 'Sending...' : 'Send Message' }}
          </button>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1100px;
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

    .gradient-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(63,81,181,0.05), rgba(255,64,129,0.03));
    }

    .blob {
      position: absolute;
      opacity: 0.08;
      filter: blur(80px);
      border-radius: 50%;
    }

    .blob-left {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, #2196f3, transparent);
      top: -100px;
      left: -150px;
      animation: float 25s infinite ease-in-out;
    }

    .blob-right {
      width: 350px;
      height: 350px;
      background: radial-gradient(circle, #ff4081, transparent);
      bottom: -50px;
      right: -100px;
      animation: float 30s infinite ease-in-out reverse;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(50px, 50px); }
    }

    .content-wrapper {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 50px;
      margin-top: 40px;
    }

    .contact-info {
      animation: slideInLeft 0.8s ease-out;
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .contact-info h3 {
      font-size: 1.8rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .intro-text {
      font-size: 1.05rem;
      margin-bottom: 30px;
      opacity: 0.8;
      line-height: 1.6;
    }

    .info-card {
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      border: 2px solid rgba(63,81,181,0.1);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    }

    .info-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      transition: all 0.3s ease;
      padding: 12px;
      border-radius: 12px;
    }

    .info-item:hover {
      background: rgba(63,81,181,0.05);
      transform: translateX(8px);
    }

    .info-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #3f51b5, #2196f3);
      border-radius: 50%;
      color: white;
      flex-shrink: 0;
    }

    .info-icon mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
    }

    .info-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .info-label {
      font-size: 0.85rem;
      font-weight: 600;
      opacity: 0.6;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-value {
      font-size: 1.05rem;
      font-weight: 600;
      color: #333;
    }

    .info-value[href] {
      color: #3f51b5;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .info-value[href]:hover {
      color: #ff4081;
    }

    .contact-form {
      animation: slideInRight 0.8s ease-out;
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .form-group {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-field {
      width: 100%;
    }

    .contact-form ::ng-deep .mat-mdc-outlined-text-field {
      background: rgba(255,255,255,0.95);
      border-radius: 12px;
    }

    .contact-form ::ng-deep .mat-mdc-form-field-focus-overlay {
      background-color: rgba(63,81,181,0.05);
    }

    .contact-form ::ng-deep .mdc-notched-outline__leading,
    .contact-form ::ng-deep .mdc-notched-outline__notch,
    .contact-form ::ng-deep .mdc-notched-outline__trailing {
      border-color: rgba(63,81,181,0.2) !important;
    }

    .contact-form ::ng-deep .mat-mdc-form-field.mat-focused .mdc-notched-outline__leading,
    .contact-form ::ng-deep .mat-mdc-form-field.mat-focused .mdc-notched-outline__notch,
    .contact-form ::ng-deep .mat-mdc-form-field.mat-focused .mdc-notched-outline__trailing {
      border-color: #3f51b5 !important;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    .submit-btn {
      grid-column: 1 / -1;
      align-self: flex-start;
      padding: 12px 40px !important;
      height: 48px;
      border-radius: 25px !important;
      font-weight: 600;
      font-size: 1rem;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      background: linear-gradient(135deg, #3f51b5, #2196f3) !important;
      box-shadow: 0 10px 30px rgba(63,81,181,0.3);
    }

    .submit-btn:hover:not([disabled]) {
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(63,81,181,0.5);
    }

    .submit-btn[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .submit-btn mat-icon {
      width: 20px;
      height: 20px;
      font-size: 20px;
    }

    @media (max-width: 1024px) {
      .content-wrapper {
        gap: 40px;
      }

      .contact-info h3 {
        font-size: 1.5rem;
      }

      .form-group {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 40px 20px;
      }

      .content-wrapper {
        grid-template-columns: 1fr;
        gap: 30px;
        margin-top: 30px;
      }

      .contact-info h3 {
        font-size: 1.3rem;
      }

      .form-group {
        grid-template-columns: 1fr;
      }

      .full-width {
        grid-column: 1;
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 30px 15px;
      }

      .contact-info h3 {
        font-size: 1.15rem;
      }

      .intro-text {
        font-size: 0.95rem;
      }

      .info-card {
        padding: 16px;
        gap: 16px;
      }

      .info-item {
        gap: 12px;
        padding: 10px;
      }

      .info-icon {
        width: 44px;
        height: 44px;
        min-width: 44px;
      }

      .info-icon mat-icon {
        font-size: 20px;
        width: 20px;
        height: 20px;
      }

      .info-label {
        font-size: 0.8rem;
      }

      .info-value {
        font-size: 0.9rem;
      }

      .form-field ::ng-deep .mat-mdc-text-field-wrapper {
        padding-bottom: 0;
      }

      .form-group {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .submit-btn {
        width: 100%;
        font-size: 0.9rem;
        height: 44px;
      }

      .blob-left,
      .blob-right {
        display: none;
      }
    }
  `]
})
export class ContactComponent {
    fb = inject(FormBuilder);
    snackBar = inject(MatSnackBar);
    resumeService = inject(ResumeDataService);
    resume = this.resumeService.resume;

    isSubmitting = false;

    contactForm: FormGroup = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        subject: ['', Validators.required],
        message: ['', Validators.required]
    });

    onSubmit() {
        if (this.contactForm.valid) {
            this.isSubmitting = true;
            console.log('Form Submitted', this.contactForm.value);

            // Simulate API call
            setTimeout(() => {
                this.isSubmitting = false;
                this.snackBar.open('Message sent successfully!', 'Close', {
                    duration: 3000,
                    horizontalPosition: 'end',
                    verticalPosition: 'bottom',
                    panelClass: ['success-snackbar']
                });
                this.contactForm.reset();
                Object.keys(this.contactForm.controls).forEach(key => {
                    this.contactForm.get(key)?.setErrors(null);
                });
            }, 1500);
        }
    }
}
