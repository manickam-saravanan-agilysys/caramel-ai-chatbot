import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-splash-screen',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('fadeOut', [
      state('visible', style({
        opacity: 1,
        visibility: 'visible'
      })),
      state('hidden', style({
        opacity: 0,
        visibility: 'hidden'
      })),
      transition('visible => hidden', [
        animate('0.8s ease-out')
      ])
    ]),
    trigger('logoAnimation', [
      state('initial', style({
        transform: 'scale(0.8)',
        opacity: 0
      })),
      state('normal', style({
        transform: 'scale(1)',
        opacity: 1
      })),
      state('expanded', style({
        transform: 'scale(1.2)',
        opacity: 1
      })),
      transition('initial => normal', [
        animate('0.8s cubic-bezier(0.16, 1, 0.3, 1)')
      ]),
      transition('normal <=> expanded', [
        animate('1s ease-in-out')
      ])
    ]),
    trigger('textAnimation', [
      state('hidden', style({
        transform: 'translateY(20px)',
        opacity: 0
      })),
      state('visible', style({
        transform: 'translateY(0)',
        opacity: 1
      })),
      transition('hidden => visible', [
        animate('0.6s 0.4s cubic-bezier(0.16, 1, 0.3, 1)')
      ])
    ])
  ],
  template: `
    <div 
      class="splash-screen" 
      *ngIf="show" 
      [@fadeOut]="splashState"
    >
      <div class="splash-content">
        <div class="logo-container" [@logoAnimation]="logoState">
          <img src="/assets/logo.jpeg" alt="Caramel AI logo" class="logo">
          <div class="logo-glow"></div>
        </div>
        <div class="brand-name" [@textAnimation]="textState">Caramel AI</div>
        <div class="tagline" [@textAnimation]="textState">Your Angular Development Assistant</div>
        <div class="loading-bar">
          <div class="loading-progress"></div>
        </div>
      </div>
      <div class="background-design"></div>
    </div>
  `,
  styles: [`
    .splash-screen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      background: linear-gradient(135deg, #4338ca 0%, #6366f1 100%);
      overflow: hidden;
    }
    
    .splash-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    
    .logo-container {
      margin-bottom: 1.5rem;
      position: relative;
      animation: float 3s ease-in-out infinite;
    }
    
    .logo {
      width: 150px;
      height: 150px;
      border-radius: 30%;
      object-fit: cover;
      box-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
      border: 4px solid rgba(255, 255, 255, 0.8);
      position: relative;
      z-index: 2;
    }
    
    .logo-glow {
      position: absolute;
      top: -20px;
      left: -20px;
      width: calc(100% + 40px);
      height: calc(100% + 40px);
      border-radius: 30%;
      background: linear-gradient(45deg, rgba(255, 255, 255, 0.8), rgba(79, 70, 229, 0.8), rgba(255, 255, 255, 0.8));
      background-size: 400% 400%;
      filter: blur(25px);
      opacity: 0.8;
      z-index: 1;
      animation: shimmer 5s linear infinite;
    }
    
    .brand-name {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      margin-bottom: 0.5rem;
      letter-spacing: -0.02em;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
    }
    
    .tagline {
      font-size: 1.2rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 2rem;
    }
    
    .loading-bar {
      width: 200px;
      height: 4px;
      background-color: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      overflow: hidden;
    }
    
    .loading-progress {
      height: 100%;
      width: 30%;
      background: linear-gradient(90deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 1));
      border-radius: 2px;
      animation: loading 2s ease-in-out infinite;
    }
    
    .background-design {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 1%, transparent 15%),
        radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 1%, transparent 15%),
        radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 25%, transparent 50%);
      animation: backgroundPulse 15s infinite alternate;
      z-index: 1;
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
    
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    
    @keyframes loading {
      0% { width: 0%; transform: translateX(-100%); }
      50% { width: 30%; }
      100% { width: 0%; transform: translateX(1000%); }
    }
    
    @keyframes backgroundPulse {
      0% { transform: scale(1); }
      100% { transform: scale(1.1); }
    }
    
    @media (max-width: 768px) {
      .logo {
        width: 120px;
        height: 120px;
      }
      
      .brand-name {
        font-size: 2rem;
      }
      
      .tagline {
        font-size: 1rem;
      }
    }
  `]
})
export class SplashScreenComponent implements OnInit {
  show = true;
  splashState = 'visible';
  logoState = 'initial';
  textState = 'hidden';
  
  ngOnInit() {
    // Start with logo animation
    setTimeout(() => {
      this.logoState = 'normal';
    }, 300);
    
    // Show text with delay
    setTimeout(() => {
      this.textState = 'visible';
    }, 500);
    
    // Add pulse effect
    setTimeout(() => {
      this.logoState = 'expanded';
    }, 1500);
    
    setTimeout(() => {
      this.logoState = 'normal';
    }, 2500);
    
    // Hide the splash screen
    setTimeout(() => {
      this.splashState = 'hidden';
    }, 3500);
    
    // Remove from DOM
    setTimeout(() => {
      this.show = false;
    }, 4300);
  }
}
