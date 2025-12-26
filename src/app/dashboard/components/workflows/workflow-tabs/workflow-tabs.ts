import { Component } from '@angular/core';
import { Workflow } from '../workflow-card/workflow-card';

@Component({
  selector: 'app-workflow-tabs',
  standalone: false,
  templateUrl: './workflow-tabs.html',
  styleUrl: './workflow-tabs.scss'
})
export class WorkflowTabsComponent {
  workflows: Workflow[] = [
    {
      id: '1', name: 'Data Sync - Daily', description: 'Synchronize CRM data with main database',
      status: 'ACTIVE', lastRun: '2 hours ago', nextRun: 'in 22 hours', successRate: 99.8, avgDuration: '2m 15s'
    },
    {
      id: '2', name: 'User Onboarding', description: 'Welcome email sequence and account setup',
      status: 'ERROR', lastRun: '15 mins ago', nextRun: 'Paused', successRate: 85.0, avgDuration: '12s'
    },
    {
      id: '3', name: 'Weekly Report Gen', description: 'Generate analysis PDF and email to stakeholders',
      status: 'PAUSED', lastRun: '5 days ago', nextRun: 'Paused', successRate: 100, avgDuration: '5m 02s'
    },
    {
      id: '4', name: 'Backup Database', description: 'Full backup of primary SQL instance',
      status: 'ACTIVE', lastRun: 'Yesterday', nextRun: 'Tonight 12AM', successRate: 100, avgDuration: '1h 20m'
    }
  ];
}
