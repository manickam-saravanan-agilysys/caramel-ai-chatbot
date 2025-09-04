import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="message-container" [class.user-message]="isUser" [class.bot-message]="!isUser">
      <div class="avatar" *ngIf="!isUser">
        <div class="avatar-glow"></div>
        <img src="/assets/logo.jpeg" alt="Bot avatar">
      </div>
      <div class="message-content">
        <div class="message-bubble">
          <div *ngIf="message.type === 'text'" class="message-text">{{ message.content }}</div>
          <div *ngIf="message.type === 'image'" class="message-image">
            <img [src]="message.content" alt="Shared image">
          </div>
          <div class="message-bubble-tail" *ngIf="!isUser"></div>
        </div>
        <div class="message-time">{{ message.timestamp | date:'shortTime' }}</div>
      </div>
    </div>
  `,
  styles: [`
    .message-container {
      display: flex;
      margin: 1rem 0;
      animation: fadeIn 0.3s ease-in-out;
    }
    
    .user-message {
      justify-content: flex-end;
    }
    
    .bot-message {
      justify-content: flex-start;
    }
    
    .avatar {
      height: 38px;
      width: 38px;
      margin-right: 12px;
      flex-shrink: 0;
      position: relative;
    }
    
    .avatar img {
      height: 100%;
      width: 100%;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--primary-light);
      position: relative;
      z-index: 2;
    }
    
    .avatar-glow {
      position: absolute;
      top: -4px;
      left: -4px;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
      opacity: 0.3;
      filter: blur(8px);
      z-index: 1;
    }
    
    .message-content {
      display: flex;
      flex-direction: column;
      max-width: 65%;
    }
    
    .user-message .message-content {
      align-items: flex-end;
    }
    
    .bot-message .message-content {
      align-items: flex-start;
    }
    
    .message-bubble {
      padding: 0.875rem 1.25rem;
      border-radius: var(--radius-lg);
      position: relative;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      word-break: break-word;
      transition: all var(--transition-fast);
    }
    
    .message-bubble:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transform: translateY(-1px);
    }
    
    .user-message .message-bubble {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      color: white;
      border-bottom-right-radius: var(--radius-sm);
    }
    
    .bot-message .message-bubble {
      background-color: rgba(255, 255, 255, 0.9);
      color: var(--text-color);
      border-bottom-left-radius: var(--radius-sm);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
    
    .message-bubble-tail {
      position: absolute;
      bottom: 0;
      left: -8px;
      width: 16px;
      height: 16px;
      background-color: rgba(255, 255, 255, 0.9);
      transform: rotate(45deg);
      border-left: 1px solid rgba(255, 255, 255, 0.5);
      border-bottom: 1px solid rgba(255, 255, 255, 0.5);
    }
    
    .message-text {
      line-height: 1.6;
      white-space: pre-wrap;
      font-size: 0.95rem;
    }
    
    .message-image img {
      max-width: 100%;
      border-radius: var(--radius-sm);
      margin-top: 0.5rem;
    }
    
    .message-time {
      font-size: 0.7rem;
      color: var(--text-secondary);
      margin-top: 0.4rem;
      margin-left: 0.5rem;
      margin-right: 0.5rem;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @media (max-width: 768px) {
      .message-content {
        max-width: 75%;
      }
      
      .message-bubble {
        padding: 0.75rem 1rem;
      }
      
      .message-text {
        font-size: 0.9rem;
      }
    }
  `]
})
export class MessageBubbleComponent {
  @Input() message!: Message;
  @Input() isUser!: boolean;
}
