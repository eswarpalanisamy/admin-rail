import { Component, Input } from '@angular/core';

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'ACTIVE' | 'PAUSED' | 'ERROR';
  lastRun: string;
  nextRun: string;
  successRate: number;
  avgDuration: string;
}

@Component({
  selector: 'app-workflow-card',
  standalone: false,
  templateUrl: './workflow-card.html',
  styleUrl: './workflow-card.scss'
})
export class WorkflowCardComponent {
  @Input() workflow!: Workflow;
}
