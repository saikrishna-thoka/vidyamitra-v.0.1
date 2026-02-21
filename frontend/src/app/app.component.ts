import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="container">
      <h1>KAUTILYA</h1>
      <p>AI-Powered Career Planning & Resume Mentor</p>

      <nav class="nav">
        <a routerLink="/">Home</a>
        <a routerLink="/upload">Upload Resume</a>
        <a routerLink="/dashboard">Dashboard</a>
        <a routerLink="/roadmap">Career Roadmap</a>
        <a routerLink="/chat">AI Chat Mentor</a>
      </nav>

      <router-outlet></router-outlet>
    </div>
  `,
})
export class AppComponent {}
