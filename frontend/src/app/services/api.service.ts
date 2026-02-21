import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  uploadResume(payload: { user: { name: string; email: string }; resume_text: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/upload-resume`, payload);
  }

  getResumeScore(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/resume-score/${id}`);
  }

  getCareerRecommendation(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/career-recommendation/${id}`);
  }

  chat(payload: { user_id: number; message: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/chat`, payload);
  }
}
