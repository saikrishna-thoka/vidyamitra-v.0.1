import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="card">
      <h2>Plan Smarter. Grow Faster.</h2>
      <p>
        Upload your resume to get ATS-style scoring, skill-gap insights, role recommendations,
        and a 3-6 month learning roadmap powered by Gemini.
      </p>
      <ul>
        <li>Resume Score (0-100)</li>
        <li>Skill Extraction & Gap Analysis</li>
        <li>Career Path Recommendations</li>
        <li>AI Chat Mentor for guidance</li>
      </ul>
    </section>
  `,
})
export class HomeComponent {}
