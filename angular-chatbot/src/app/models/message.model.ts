export interface Message {
  id: string;
  content: string;
  type: 'text' | 'image';
  sender: 'user' | 'bot';
  timestamp: Date;
}
