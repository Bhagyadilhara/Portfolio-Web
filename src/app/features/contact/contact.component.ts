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
      <app-section-header title="Get In Touch" subtitle="Let's build something together"></app-section-header>

      <div class="content-wrapper">
        <div class="contact-info">
          <h3>Contact Info</h3>
          <p>Feel free to reach out for collaborations or just a friendly hello.</p>
          
          <div class="info-item">
            <mat-icon>email</mat-icon>
            <span>{{ resume().profile.email }}</span>
          </div>
          <div class="info-item">
            <mat-icon>phone</mat-icon>
            <span>{{ resume().profile.phone }}</span>
          </div>
          <div class="info-item">
            <mat-icon>location_on</mat-icon>
            <span>{{ resume().profile.location }}</span>
          </div>
        </div>

        <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Name</mat-label>
              <input matInput formControlName="name" placeholder="John Doe">
              <mat-error *ngIf="contactForm.get('name')?.hasError('required')">
                Name is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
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

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Subject</mat-label>
            <input matInput formControlName="subject" placeholder="Project Inquiry">
            <mat-error *ngIf="contactForm.get('subject')?.hasError('required')">
              Subject is required
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Message</mat-label>
            <textarea matInput formControlName="message" rows="5" placeholder="Tell me about your project..."></textarea>
            <mat-error *ngIf="contactForm.get('message')?.hasError('required')">
              Message is required
            </mat-error>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" [disabled]="contactForm.invalid || isSubmitting" class="submit-btn">
             <mat-icon>send</mat-icon> Send Message
          </button>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 20px 60px;
    }

    .content-wrapper {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 60px;
      margin-top: 40px;
    }

    .contact-info {
      h3 {
        font-size: 1.5rem;
        margin-bottom: 16px;
        color: var(--mat-primary-color);
      }
      p {
        margin-bottom: 30px;
        opacity: 0.8;
        line-height: 1.6;
      }
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 20px;
      font-size: 1rem;
      mat-icon { color: var(--mat-accent-color); }
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .full-width {
      width: 100%;
    }

    .submit-btn {
      align-self: flex-start;
      padding: 0 32px;
      height: 48px;
    }

    @media (max-width: 768px) {
      .content-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .form-row {
        grid-template-columns: 1fr;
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
