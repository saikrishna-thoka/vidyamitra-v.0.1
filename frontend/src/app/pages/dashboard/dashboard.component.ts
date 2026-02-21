import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card">
      <h2>Dashboard</h2>
      <p *ngIf="!resumeId">Upload a resume first to view dashboard insights.</p>

      <div *ngIf="scoreData" class="grid grid-2">
        <div class="card">
          <h3>Resume Score</h3>
          <h1>{{ scoreData.score }}/100</h1>
        </div>

        <div class="card">
          <h3>Missing Skills</h3>
          <span class="badge" *ngFor="let skill of scoreData.missing_skills">{{ skill }}</span>
        </div>
      </div>

      <div *ngIf="scoreData" class="card" style="margin-top: 16px;">
        <h3>Extracted Skills</h3>
        <span class="badge" *ngFor="let skill of scoreData.extracted_skills">{{ skill }}</span>
      </div>
    </section>
  `,
})
export class DashboardComponent implements OnInit {
  resumeId: number | null = null;
  scoreData: any = null;

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('kautilya_resume_id');
    this.resumeId = stored ? Number(stored) : null;
    if (!this.resumeId) return;

    this.api.getResumeScore(this.resumeId).subscribe({
      next: (res) => (this.scoreData = res),
      error: () => (this.scoreData = null),
    });
  }
}
