import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatHeaderComponent } from './components/chat-header/chat-header.component';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';
import { InputBarComponent } from './components/input-bar/input-bar.component';
import { SplashScreenComponent } from './components/splash-screen/splash-screen.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChatService } from './services/chat.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    ChatHeaderComponent,
    ChatWindowComponent,
    InputBarComponent,
    SplashScreenComponent,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ChatService],
  template: `
    <app-splash-screen></app-splash-screen>
    <div class="app-container">
      <div class="background-pattern"></div>
      <app-chat-header></app-chat-header>
      <app-chat-window [messages]="chatService.messages$"></app-chat-window>
      <app-input-bar 
        (sendMessage)="handleSendMessage($event)"
        (sendVoice)="handleSendVoice($event)"
        (sendImage)="handleSendImage($event)"
        [isLoading]="chatService.isLoading$ | async"
      ></app-input-bar>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background: linear-gradient(165deg, #f8fafc 0%, #e2e8f0 100%);
      overflow: hidden;
      position: relative;
      max-width: 1400px;
      margin: 0 auto;
      box-shadow: 0 12px 24px var(--shadow-color);
      border-radius: var(--radius-sm);
    }
    
    .background-pattern {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%234f46e5' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E"),
        linear-gradient(120deg, rgba(79, 70, 229, 0.03) 0%, rgba(79, 70, 229, 0) 100%);
      z-index: 0;
      pointer-events: none;
    }
    
    @media (min-width: 1024px) {
      .app-container {
        height: 90vh;
        margin: 5vh auto;
        border-radius: var(--radius-md);
      }
    }
  `]
})
export class AppComponent {
  constructor(public chatService: ChatService) {}

  handleSendMessage(message: string) {
    this.chatService.sendTextMessage(message);
  }

  handleSendVoice(voiceText: string) {
    this.chatService.sendTextMessage(voiceText);
  }

  handleSendImage(imageData: string) {
    this.chatService.sendImageMessage(imageData);
  }
}
