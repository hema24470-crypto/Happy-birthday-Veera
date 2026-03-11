import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { launchCrackers } from './crackers';

@Component({
  selector: 'app-greeting-page',
  templateUrl: './greeting-page.component.html',
  styleUrls: ['./greeting-page.component.scss']
})
export class GreetingPageComponent implements AfterViewInit {
  @ViewChild('birthdayAudio') audioPlayer!: ElementRef<HTMLAudioElement>;

  ngAfterViewInit() {

    const crackersDiv = document.querySelector('.crackers') as HTMLElement;
    if (crackersDiv) {
      setTimeout(() => launchCrackers(crackersDiv), 500);
    }

    // Play background music
    if (this.audioPlayer) {
      this.audioPlayer.nativeElement.volume = 0.5; // Set volume to 50%
      this.audioPlayer.nativeElement.play().catch(err => {
        console.log('Autoplay was prevented:', err);
      });
    }

    // Launch birthday messages directly
    this.launchBirthdayMessages();
  }

 launchBirthdayMessages() {

  const colors = [
    '#ff4d6d',
    '#ffb703',
    '#8ecae6',
    '#fb8500',
    '#90be6d',
    '#f72585',
    '#7209b7',
    '#4cc9f0'
  ];

  const messages = [
    'Happy Birthday!',
    '🎉 Happy Birthday! 🎉',
    '🎂 Happy Birthday! 🎂',
    '🎈 Happy Birthday! 🎈',
    '✨ Happy Birthday! ✨'
  ];

  let count = 0;

  const spawn = () => {

    if (count > 150) return;

    // Spawn 8 messages spread across ENTIRE screen in different zones
    const numMessages = 8;
    for (let i = 0; i < numMessages; i++) {
      const msg = document.createElement('div');
      msg.className = 'animated-birthday';
      msg.textContent = messages[Math.floor(Math.random() * messages.length)];

      // Divide screen into 4 zones (left, center-left, center-right, right)
      const zone = i % 4;
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      console.log('Screen width:', screenWidth); // Debug log
      
      // Ensure messages appear in all zones across full width
      let leftPx: number;
      if (zone === 0) {
        // Left zone: 0-25%
        leftPx = Math.random() * (screenWidth * 0.25);
      } else if (zone === 1) {
        // Center-left zone: 25-50%
        leftPx = (screenWidth * 0.25) + (Math.random() * (screenWidth * 0.25));
      } else if (zone === 2) {
        // Center-right zone: 50-75%
        leftPx = (screenWidth * 0.5) + (Math.random() * (screenWidth * 0.25));
      } else {
        // Right zone: 75-100%
        leftPx = (screenWidth * 0.75) + (Math.random() * (screenWidth * 0.2));
      }
      
      const topPx = Math.random() * (screenHeight - 100);

      console.log(`Message ${i} - Zone ${zone}: left=${leftPx}px`); // Debug log

      msg.style.position = 'fixed';
      msg.style.left = `${leftPx}px`;
      msg.style.top = `${topPx}px`;

      const color = colors[Math.floor(Math.random() * colors.length)];

      msg.style.color = color;
      msg.style.textShadow = `0 0 20px white, 0 0 30px ${color}, 0 0 40px ${color}`;
      
      // Set rotation as CSS variable for animation
      const rotation = (Math.random() - 0.5) * 30;
      msg.style.setProperty('--rotation', `${rotation}deg`);

      document.body.appendChild(msg);

      setTimeout(() => {
        if (document.body.contains(msg)) {
          document.body.removeChild(msg);
        }
      }, 3500);
    }

    count++;

    setTimeout(spawn, 200);

  };

  spawn();
}
}