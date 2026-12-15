import { Component } from '@angular/core';

@Component({
  selector: 'app-announcement-bar',
  standalone: true,
  templateUrl: './announcement-bar.component.html',
  styleUrl: './announcement-bar.component.css'
})
export class AnnouncementBarComponent {
  messages = [
    { icon: '🚚', text: 'Free Worldwide Shipping Over 50' },
    { icon: '🏷️', text: 'Summer Sale Up To 70% Off' },
    { icon: '⚡', text: 'Limited Time Flash Deals' }
  ];
}
