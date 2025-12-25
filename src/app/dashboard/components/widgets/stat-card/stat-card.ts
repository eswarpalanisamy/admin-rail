import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: false,
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss'
})
export class StatCardComponent {
  @Input() icon: string = '';
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() trend: number = 0;
  @Input() iconColor: string = '#3f51b5';
  @Input() iconBgColor: string = 'rgba(63, 81, 181, 0.1)';

  get trendIcon(): string {
    return this.trend >= 0 ? 'trending_up' : 'trending_down';
  }

  get trendText(): string {
    return Math.abs(this.trend).toString();
  }
}
