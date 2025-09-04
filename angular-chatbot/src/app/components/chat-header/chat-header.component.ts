import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="chat-header">
      <div class="header-content">
        <div class="logo-container">
          <img src="/assets/logo.jpeg" alt="Caramel AI logo" class="logo">
          <div class="logo-glow"></div>
        </div>
        <div class="brand-info">
          <h1 class="brand-name">Caramel AI</h1>
          <span class="status-indicator">
            <span class="status-dot"></span>
            <span class="status-text">Online</span>
          </span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .chat-header {
      padding: 1rem 1.5rem;
      background-color: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      box-shadow: 0 1px 3px var(--shadow-color);
      z-index: 10;
      border-bottom: 1px solid var(--border-color);
    }
    
    .header-content {
      display: flex;
      align-items: center;
      max-width: 880px;
      margin: 0 auto;
      width: 100%;
    }
    
    .logo-container {
      margin-right: 1rem;
      position: relative;
    }
    
    .logo {
      height: 3.5rem;
      width: 3.5rem;
      border-radius: 20%;
      object-fit: cover;
      box-shadow: 0 2px 10px var(--shadow-color);
      border: 3px solid var(--primary-light);
      transition: all var(--transition-normal);
      position: relative;
      z-index: 2;
    }
    
    .logo-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 20%;
      background: linear-gradient(45deg, var(--primary-color), var(--secondary-color), var(--tertiary-color), var(--primary-color));
      background-size: 400% 400%;
      filter: blur(15px);
      opacity: 0.5;
      z-index: 1;
      animation: shimmer 8s linear infinite;
    }
    
    .logo:hover {
      transform: scale(1.05) rotate(5deg);
      box-shadow: 0 5px 15px rgba(79, 70, 229, 0.3);
    }
    
    .brand-info {
      display: flex;
      flex-direction: column;
    }
    
    .brand-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      letter-spacing: -0.02em;
      margin: 0;
      background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .status-indicator {
      display: flex;
      align-items: center;
      font-size: 0.8rem;
      color: var(--text-secondary);
      gap: 0.25rem;
    }
    
    .status-dot {
      width: 8px;
      height: 8px;
      background-color: var(--success-color);
      border-radius: 50%;
      display: inline-block;
      animation: pulseGlow 2s infinite;
    }
    
    .status-text {
      font-weight: 500;
    }
    
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    
    @keyframes pulseGlow {
      0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      50% { opacity: 0.7; box-shadow: 0 0 0 4px rgba(16, 185, 129, 0); }
    }
    
    @media (max-width: 768px) {
      .chat-header {
        padding: 0.75rem 1rem;
      }
      
      .logo {
        height: 2.75rem;
        width: 2.75rem;
      }
      
      .brand-name {
        font-size: 1.25rem;
      }
    }
  `]
})
export class ChatHeaderComponent {}
