import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-quick-action-card',
  standalone: false,
  templateUrl: './quick-action-card.html',
  styleUrl: './quick-action-card.scss'
})
export class QuickActionCardComponent {
  @Input() icon: string = '';
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() color: string = '#3f51b5';
}
