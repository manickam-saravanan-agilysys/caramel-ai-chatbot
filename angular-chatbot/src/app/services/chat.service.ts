import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, delay, finalize, tap } from 'rxjs/operators';
import { Message } from '../models/message.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messagesSubject = new BehaviorSubject<Message[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  
  messages$ = this.messagesSubject.asObservable();
  isLoading$ = this.loadingSubject.asObservable();
  
  private apiUrl = 'http://localhost:5003/api/chat';
  
  constructor(private http: HttpClient) {}
  
  sendTextMessage(text: string): void {
    // Add user message to the conversation
    this.addMessage({
      id: uuidv4(),
      content: text,
      type: 'text',
      sender: 'user',
      timestamp: new Date()
    });
    
    this.loadingSubject.next(true);
    
    // Call the API
    this.http.post<{response: string}>(this.apiUrl, { message: text })
      .pipe(
        // No artificial delay for better performance in production
        tap(response => {
          // Process and add bot response to conversation
          const formattedResponse = this.processResponse(response.response);
          this.addMessage({
            id: uuidv4(),
            content: formattedResponse,
            type: 'text',
            sender: 'bot',
            timestamp: new Date()
          });
        }),
        catchError(error => {
          console.error('Error calling chat API:', error);
          // Add error message
          this.addMessage({
            id: uuidv4(),
            content: 'Sorry, I encountered an error while processing your request.',
            type: 'text',
            sender: 'bot',
            timestamp: new Date()
          });
          return of(null);
        }),
        finalize(() => {
          this.loadingSubject.next(false);
        })
      )
      .subscribe();
  }
  
  sendImageMessage(imageData: string): void {
    // Add user image to the conversation
    this.addMessage({
      id: uuidv4(),
      content: imageData,
      type: 'image',
      sender: 'user',
      timestamp: new Date()
    });
    
    this.loadingSubject.next(true);
    
    // In a real implementation, you would send the image to the API
    // For now, simulate a response
    setTimeout(() => {
      this.addMessage({
        id: uuidv4(),
        content: "I received your image and I'm analyzing it. What would you like to know about this image?",
        type: 'text',
        sender: 'bot',
        timestamp: new Date()
      });
      this.loadingSubject.next(false);
    }, 2000);
  }
  
  private addMessage(message: Message): void {
    const currentMessages = this.messagesSubject.getValue();
    this.messagesSubject.next([...currentMessages, message]);
  }
  
  private processResponse(response: string): string {
    // Process the response from the API if needed
    // For example, you could format code blocks, handle special commands, etc.
    // For now, just return the response as is
    return response;
  }
}
