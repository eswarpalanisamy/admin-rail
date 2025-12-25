import { Component } from '@angular/core';

@Component({
  selector: 'app-recent-activity',
  standalone: false,
  templateUrl: './recent-activity.html',
  styleUrl: './recent-activity.scss'
})
export class RecentActivityComponent {
  activities = [
    { title: 'Workflow "Data Sync" completed', time: '2 mins ago', icon: 'check_circle', iconColor: '#4caf50' },
    { title: 'New user registered', time: '15 mins ago', icon: 'person_add', iconColor: '#3f51b5' },
    { title: 'System alert: High CPU', time: '1 hour ago', icon: 'warning', iconColor: '#f44336' },
    { title: 'Workflow "Report Gen" started', time: '2 hours ago', icon: 'play_circle', iconColor: '#ff9800' },
  ];
}
