#!/bin/bash

# Script to apply UI enhancements to the chatbot application

echo "Applying UI enhancements to chatbot components..."

# Define project directory
PROJECT_DIR="/Users/manickam.saravanan/AI-training/Day4/proj-1"
ANGULAR_DIR="$PROJECT_DIR/angular-chatbot"

# Function to backup and replace files
replace_file() {
    local original="$1"
    local fixed="$2"
    
    # Create backup
    cp "$original" "$original.backup"
    echo "✅ Created backup: $original.backup"
    
    # Replace file
    cp "$fixed" "$original"
    echo "✅ Replaced: $original with enhanced version"
}

# Replace each component
replace_file "$ANGULAR_DIR/src/app/components/chat-header/chat-header.component.ts" "$ANGULAR_DIR/src/app/components/chat-header/chat-header.component.ts.fixed"
replace_file "$ANGULAR_DIR/src/app/components/chat-window/chat-window.component.ts" "$ANGULAR_DIR/src/app/components/chat-window/chat-window.component.ts.fixed"
replace_file "$ANGULAR_DIR/src/app/components/message-bubble/message-bubble.component.ts" "$ANGULAR_DIR/src/app/components/message-bubble/message-bubble.component.ts.fixed"
replace_file "$ANGULAR_DIR/src/app/components/input-bar/input-bar.component.ts" "$ANGULAR_DIR/src/app/components/input-bar/input-bar.component.ts.fixed"
replace_file "$ANGULAR_DIR/src/app/components/splash-screen/splash-screen.component.ts" "$ANGULAR_DIR/src/app/components/splash-screen/splash-screen.component.ts.fixed"

echo "✨ UI enhancement complete! Restart your Angular development server to see the changes."
echo "📝 For more details, see: $PROJECT_DIR/enhancement-instructions.md"
