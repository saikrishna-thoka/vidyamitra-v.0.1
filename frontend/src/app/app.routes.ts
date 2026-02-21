import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { UploadResumeComponent } from './pages/upload-resume/upload-resume.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CareerRoadmapComponent } from './pages/career-roadmap/career-roadmap.component';
import { ChatMentorComponent } from './pages/chat-mentor/chat-mentor.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'upload', component: UploadResumeComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'roadmap', component: CareerRoadmapComponent },
  { path: 'chat', component: ChatMentorComponent },
  { path: '**', redirectTo: '' },
];
