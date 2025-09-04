# Angular Chatbot

A modern Angular chatbot application with a UI similar to Gemini AI. This application allows users to send text messages, voice recordings, and images.

## Features

- Modern, minimalistic UI similar to Gemini AI
- Text messaging with auto-suggestions
- Voice recording and voice-to-text conversion
- Image uploading and sharing
- Responsive design for desktop and mobile
- Integration with backend API

## Project Structure

- `src/app/components/chat-header`: Contains the header component with logo and brand name
- `src/app/components/chat-window`: Main chat display area with message history
- `src/app/components/message-bubble`: Individual message bubbles for user and bot messages
- `src/app/components/input-bar`: Input area with text field, voice recording and image upload
- `src/app/services/chat.service`: Service to handle API communication
- `src/app/models/message.model.ts`: TypeScript interface for message objects

## Setup and Running

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   ng serve
   ```

3. Ensure the backend API is running at `http://localhost:5000`

4. Open your browser and navigate to `http://localhost:4200`

## API Integration

The application communicates with a Python backend at `http://localhost:5000/api/chat` for processing user messages and generating responses.

## Technologies Used

- Angular 17
- TypeScript
- RxJS
- HTML/SCSS
- Web Speech API (for voice recognition)

## Development Notes

- All components are standalone components
- Reactive Forms are used for input handling
- The application uses a service-based architecture for API communication
- CSS custom properties ensure consistent styling
- SVG icons are used for a clean, modern UI
