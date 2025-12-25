import { Component } from '@angular/core';

export interface WorkflowRun {
  runId: number;
  workflow: string;
  started: string;
  duration: string;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED';
  error?: string;
}

@Component({
  selector: 'app-recent-workflow-runs',
  standalone: false,
  templateUrl: './recent-workflow-runs.html',
  styleUrl: './recent-workflow-runs.scss'
})
export class RecentWorkflowRunsComponent {
  displayedColumns: string[] = ['runId', 'workflow', 'started', 'duration', 'status', 'error', 'actions'];

  runs: WorkflowRun[] = [
    { runId: 1024, workflow: 'Data Sync - Daily', started: 'Today, 09:00 AM', duration: '2m 15s', status: 'SUCCESS' },
    { runId: 1023, workflow: 'Report Generation', started: 'Today, 08:30 AM', duration: '5m 02s', status: 'RUNNING' },
    { runId: 1022, workflow: 'User Onboarding', started: 'Today, 08:15 AM', duration: '12s', status: 'FAILED', error: 'Timeout' },
    { runId: 1021, workflow: 'Email Campaign', started: 'Yesterday, 05:00 PM', duration: '45m', status: 'SUCCESS' },
    { runId: 1020, workflow: 'Backup', started: 'Yesterday, 12:00 AM', duration: '1h 20m', status: 'SUCCESS' },
  ];

  getStatusIcon(status: string): string {
    switch (status) {
      case 'RUNNING': return 'refresh'; // or autorenew
      case 'SUCCESS': return 'check_circle';
      case 'FAILED': return 'error';
      default: return 'help';
    }
  }
}
