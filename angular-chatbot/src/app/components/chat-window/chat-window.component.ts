import { Component, Input, AfterViewChecked, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageBubbleComponent } from '../message-bubble/message-bubble.component';
import { Observable } from 'rxjs';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, MessageBubbleComponent],
  template: `
    <div class="chat-window" #chatContainer>
      <div class="messages-container">
        <ng-container *ngIf="(messages | async)?.length; else emptyState">
          <app-message-bubble 
            *ngFor="let message of (messages | async); trackBy: trackById"
            [message]="message"
            [isUser]="message.sender === 'user'"
          ></app-message-bubble>
        </ng-container>
        <ng-template #emptyState>
          <div class="empty-state">
            <div class="welcome-logo">
              <img src="/assets/logo.jpeg" alt="Caramel AI logo">
              <div class="logo-glow"></div>
            </div>
            <h2>Welcome to Caramel AI</h2>
            <p>Your intelligent Angular development assistant. Ask me anything about Angular, web development, or coding best practices.</p>
            <div class="suggestion-chips">
              <button class="chip" (click)="suggestQuestion('Tell me about Angular signals')">
                Angular signals
              </button>
              <button class="chip" (click)="suggestQuestion('How to use standalone components?')">
                Standalone components
              </button>
              <button class="chip" (click)="suggestQuestion('Explain Angular control flow')">
                Control flow
              </button>
            </div>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .chat-window {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
      scroll-behavior: smooth;
      background-color: transparent;
      position: relative;
      z-index: 1;
    }
    
    .messages-container {
      max-width: 880px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      height: 100%;
      min-height: 400px;
      padding: 2rem;
      border-radius: var(--radius-lg);
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(10px);
      box-shadow: 
        0 4px 6px rgba(0, 0, 0, 0.05),
        0 10px 15px rgba(79, 70, 229, 0.1);
      margin: 2rem 0;
      animation: fadeIn 0.8s ease-in-out;
      border: 1px solid rgba(79, 70, 229, 0.1);
    }
    
    .welcome-logo {
      width: 120px;
      height: 120px;
      margin-bottom: 1.5rem;
      position: relative;
      animation: floatAnimation 3s ease-in-out infinite;
    }
    
    .welcome-logo::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 15px;
      background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0) 70%);
      border-radius: 50%;
      z-index: -1;
      animation: shadowPulse 3s ease-in-out infinite;
    }
    
    .welcome-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 30%;
      box-shadow: 
        0 4px 20px rgba(79, 70, 229, 0.25),
        0 0 0 8px rgba(255, 255, 255, 0.8);
    }
    
    .logo-glow {
      position: absolute;
      top: -10px;
      left: -10px;
      width: 140px;
      height: 140px;
      border-radius: 30%;
      background: linear-gradient(45deg, var(--primary-color), var(--secondary-color), var(--tertiary-color), var(--primary-color));
      background-size: 400% 400%;
      filter: blur(20px);
      opacity: 0.6;
      z-index: -1;
      animation: shimmer 8s linear infinite;
    }
    
    .empty-state h2 {
      font-size: 1.8rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
      color: var(--primary-color);
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .empty-state p {
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
      line-height: 1.6;
      max-width: 600px;
      font-size: 1.1rem;
    }
    
    .suggestion-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      justify-content: center;
      margin-top: 1rem;
    }
    
    .chip {
      background-color: rgba(79, 70, 229, 0.1);
      color: var(--primary-color);
      border: 1px solid rgba(79, 70, 229, 0.2);
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-lg);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-normal);
      box-shadow: 0 1px 2px var(--shadow-color);
    }
    
    .chip:hover {
      background-color: var(--primary-color);
      color: white;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
      transform: translateY(-2px);
    }
    
    @keyframes floatAnimation {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    @keyframes shadowPulse {
      0%, 100% { opacity: 0.3; transform: translateX(-50%) scale(1); }
      50% { opacity: 0.2; transform: translateX(-50%) scale(0.8); }
    }
    
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @media (max-width: 768px) {
      .chat-window {
        padding: 1rem;
      }
      
      .empty-state {
        padding: 1.5rem;
        min-height: 320px;
      }
      
      .welcome-logo {
        width: 100px;
        height: 100px;
      }
      
      .empty-state h2 {
        font-size: 1.5rem;
      }
      
      .empty-state p {
        font-size: 1rem;
      }
    }
  `]
})
export class ChatWindowComponent implements AfterViewChecked {
  @Input() messages!: Observable<Message[]>;
  @ViewChild('chatContainer') chatContainer!: ElementRef;
  
  constructor() {}
  
  ngAfterViewChecked() {
    this.scrollToBottom();
  }
  
  scrollToBottom() {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    } catch(err) {}
  }
  
  trackById(index: number, message: Message) {
    return message.id;
  }
  
  suggestQuestion(question: string) {
    // This will be implemented to dispatch an event to the parent
    console.log('Suggested question:', question);
  }
}
