import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-upload-resume',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card">
      <h2>Upload Resume</h2>
      <div class="grid">
        <input [(ngModel)]="name" placeholder="Full Name" />
        <input [(ngModel)]="email" placeholder="Email" />
        <textarea [(ngModel)]="resumeText" rows="12" placeholder="Paste resume text here..."></textarea>
        <button class="btn-primary" (click)="submit()" [disabled]="loading">
          {{ loading ? 'Analyzing...' : 'Upload & Analyze' }}
        </button>
      </div>

      <p *ngIf="message">{{ message }}</p>
      <p *ngIf="resumeId">Latest Resume ID: <strong>{{ resumeId }}</strong></p>
    </section>
  `,
})
export class UploadResumeComponent {
  name = '';
  email = '';
  resumeText = '';
  loading = false;
  message = '';
  resumeId: number | null = null;

  constructor(private readonly api: ApiService) {}

  submit(): void {
    if (!this.name || !this.email || !this.resumeText) {
      this.message = 'Please complete all fields.';
      return;
    }

    this.loading = true;
    this.message = '';

    this.api
      .uploadResume({
        user: { name: this.name, email: this.email },
        resume_text: this.resumeText,
      })
      .subscribe({
        next: (res) => {
          this.loading = false;
          this.resumeId = res.resume_id;
          localStorage.setItem('kautilya_resume_id', String(res.resume_id));
          localStorage.setItem('kautilya_user_id', String(res.user_id));
          this.message = `Resume analyzed. Score: ${res.analysis.score}`;
        },
        error: (err) => {
          this.loading = false;
          this.message = err?.error?.detail || 'Upload failed';
        },
      });
  }
}
