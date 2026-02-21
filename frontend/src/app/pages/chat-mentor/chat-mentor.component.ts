import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-chat-mentor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card">
      <h2>AI Chat Mentor</h2>

      <div class="card" style="max-height: 360px; overflow-y: auto; margin-bottom: 16px;">
        <div *ngFor="let m of messages" style="margin-bottom: 12px;">
          <strong>{{ m.role }}:</strong>
          <div>{{ m.text }}</div>
        </div>
      </div>

      <div class="grid">
        <textarea [(ngModel)]="message" rows="4" placeholder="Ask your career question..."></textarea>
        <button class="btn-secondary" (click)="send()" [disabled]="loading">
          {{ loading ? 'Thinking...' : 'Send' }}
        </button>
      </div>
    </section>
  `,
})
export class ChatMentorComponent {
  message = '';
  loading = false;
  messages: Array<{ role: string; text: string }> = [];

  constructor(private readonly api: ApiService) {}

  send(): void {
    const text = this.message.trim();
    if (!text) return;

    const userId = Number(localStorage.getItem('kautilya_user_id') || '1');
    this.messages.push({ role: 'You', text });
    this.message = '';
    this.loading = true;

    this.api.chat({ user_id: userId, message: text }).subscribe({
      next: (res) => {
        this.loading = false;
        this.messages.push({ role: 'KAUTILYA', text: res.response });
      },
      error: (err) => {
        this.loading = false;
        this.messages.push({ role: 'KAUTILYA', text: err?.error?.detail || 'Unable to process message.' });
      },
    });
  }
}
