import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-input-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="input-bar">
      <form [formGroup]="messageForm" (ngSubmit)="onSubmit()" class="input-form">
        <div class="input-actions left">
          <button 
            type="button" 
            class="action-button mic-button" 
            (click)="toggleVoiceRecording()" 
            [class.recording]="isRecording"
            aria-label="Voice input"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V6z"/>
              <path d="M17 12c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-2.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
          </button>
          <button 
            type="button" 
            class="action-button image-button" 
            (click)="triggerImageUpload()"
            aria-label="Upload image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.9 13.98l2.1 2.53 3.1-3.99c.2-.26.6-.26.8.01l3.51 4.68c.25.33.01.8-.4.8H6.02c-.42 0-.65-.48-.39-.81L8.12 14c.19-.26.57-.27.78-.02z"/>
            </svg>
          </button>
          <input
            type="file"
            accept="image/*"
            #imageInput
            style="display: none"
            (change)="onImageSelected($event)"
          >
        </div>
        
        <input
          type="text"
          formControlName="message"
          placeholder="Type a message..."
          class="message-input"
          [attr.disabled]="isLoading ? true : null"
          #messageInput
        >
        
        <div class="input-actions right">
          <button 
            type="submit" 
            class="send-button" 
            [disabled]="!messageForm.valid || isLoading"
            aria-label="Send message"
          >
            <div *ngIf="isLoading" class="loading-dots">
              <span></span><span></span><span></span>
            </div>
            <svg *ngIf="!isLoading" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .input-bar {
      background-color: rgba(255, 255, 255, 0.8);
      border-top: 1px solid rgba(79, 70, 229, 0.1);
      padding: 1rem 1.5rem;
      position: relative;
      z-index: 5;
      backdrop-filter: blur(10px);
      box-shadow: 0 -1px 10px rgba(0, 0, 0, 0.05);
    }
    
    .input-form {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      max-width: 880px;
      margin: 0 auto;
      position: relative;
    }
    
    .input-actions {
      display: flex;
      align-items: center;
    }
    
    .left {
      gap: 0.5rem;
    }
    
    .action-button {
      background: none;
      border: none;
      width: 42px;
      height: 42px;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-secondary);
      transition: all var(--transition-fast);
      position: relative;
      overflow: hidden;
      background-color: rgba(79, 70, 229, 0.1);
    }
    
    .action-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(45deg, rgba(79, 70, 229, 0.2), rgba(16, 185, 129, 0.2));
      opacity: 0;
      transition: opacity var(--transition-normal);
    }
    
    .action-button:hover {
      color: var(--primary-color);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
    
    .action-button:hover::before {
      opacity: 1;
    }
    
    .action-button svg {
      position: relative;
      z-index: 2;
    }
    
    .action-button.recording {
      background-color: var(--error-color);
      color: white;
      animation: pulseGlow 1.5s infinite;
    }
    
    .message-input {
      flex: 1;
      padding: 0.875rem 1.25rem;
      border: 1px solid rgba(79, 70, 229, 0.2);
      border-radius: var(--radius-lg);
      font-size: 1rem;
      font-family: inherit;
      background-color: rgba(255, 255, 255, 0.9);
      transition: all var(--transition-normal);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    }
    
    .message-input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2), 0 2px 8px rgba(0, 0, 0, 0.1);
      transform: translateY(-1px);
    }
    
    .message-input::placeholder {
      color: var(--text-secondary);
      opacity: 0.7;
    }
    
    .send-button {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      color: white;
      border: none;
      border-radius: var(--radius-full);
      width: 46px;
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-normal);
      box-shadow: 0 2px 8px rgba(79, 70, 229, 0.3);
      position: relative;
      overflow: hidden;
    }
    
    .send-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0));
      opacity: 0;
      transition: opacity var(--transition-fast);
    }
    
    .send-button:hover:not(:disabled) {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
    }
    
    .send-button:hover:not(:disabled)::before {
      opacity: 1;
    }
    
    .send-button:disabled {
      background: linear-gradient(135deg, #ccc 0%, #999 100%);
      cursor: not-allowed;
      opacity: 0.7;
      box-shadow: none;
    }
    
    .loading-dots {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    
    .loading-dots span {
      width: 6px;
      height: 6px;
      background-color: white;
      border-radius: 50%;
      display: inline-block;
      opacity: 0.7;
    }
    
    .loading-dots span:nth-child(1) {
      animation: fadeInOut 1.2s infinite 0s;
    }
    
    .loading-dots span:nth-child(2) {
      animation: fadeInOut 1.2s infinite 0.4s;
    }
    
    .loading-dots span:nth-child(3) {
      animation: fadeInOut 1.2s infinite 0.8s;
    }
    
    @keyframes fadeInOut {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }
    
    @keyframes pulseGlow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      50% { box-shadow: 0 0 0 8px rgba(239, 68, 68, 0); }
    }
    
    @media (max-width: 768px) {
      .input-bar {
        padding: 0.75rem 1rem;
      }
      
      .action-button {
        width: 38px;
        height: 38px;
      }
      
      .message-input {
        padding: 0.75rem 1rem;
      }
      
      .send-button {
        width: 42px;
        height: 42px;
      }
    }
  `]
})
export class InputBarComponent implements OnInit {
  @Output() sendMessage = new EventEmitter<string>();
  @Output() sendVoice = new EventEmitter<Blob>();
  @Output() sendImage = new EventEmitter<File>();
  @Input() isLoading = false;
  
  @ViewChild('messageInput') messageInput!: ElementRef;
  @ViewChild('imageInput') imageInput!: ElementRef;
  
  messageForm!: FormGroup;
  isRecording = false;
  
  constructor(private fb: FormBuilder) {}
  
  ngOnInit() {
    this.messageForm = this.fb.group({
      message: ['', Validators.required]
    });
  }
  
  onSubmit() {
    if (this.messageForm.valid && !this.isLoading) {
      const message = this.messageForm.get('message')?.value.trim();
      this.sendMessage.emit(message);
      this.messageForm.reset();
      // Focus the input field again after submission
      setTimeout(() => {
        this.messageInput.nativeElement.focus();
      });
    }
  }
  
  toggleVoiceRecording() {
    this.isRecording = !this.isRecording;
    // Voice recording functionality would be implemented here
    console.log('Voice recording toggled:', this.isRecording);
  }
  
  triggerImageUpload() {
    this.imageInput.nativeElement.click();
  }
  
  onImageSelected(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      this.sendImage.emit(file);
      // Reset file input
      fileInput.value = '';
    }
  }
}
