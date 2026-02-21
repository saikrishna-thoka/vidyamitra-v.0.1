import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-career-roadmap',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card">
      <h2>Career Roadmap</h2>
      <p *ngIf="!resumeId">Upload a resume first to generate roadmap.</p>

      <div *ngIf="data" class="grid grid-2">
        <div class="card">
          <h3>Recommended Roles</h3>
          <ul>
            <li *ngFor="let role of data.recommended_roles">{{ role }}</li>
          </ul>
        </div>

        <div class="card">
          <h3>Suggested Courses & Certs</h3>
          <ul>
            <li *ngFor="let c of data.suggested_courses">{{ c }}</li>
          </ul>
        </div>
      </div>

      <div *ngIf="data" class="card" style="margin-top: 16px;">
        <h3>3-6 Month Roadmap</h3>
        <ol>
          <li *ngFor="let step of data.roadmap">{{ step }}</li>
        </ol>
      </div>
    </section>
  `,
})
export class CareerRoadmapComponent implements OnInit {
  resumeId: number | null = null;
  data: any = null;

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('kautilya_resume_id');
    this.resumeId = stored ? Number(stored) : null;
    if (!this.resumeId) return;

    this.api.getCareerRecommendation(this.resumeId).subscribe({
      next: (res) => (this.data = res),
      error: () => (this.data = null),
    });
  }
}
