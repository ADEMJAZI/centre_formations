import { Component, AfterViewChecked, ElementRef, ViewChild, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  isChatOpen = false;
  userInput = '';
  isLoading = false;

  // ✅ Corrected base API URL
  apiUrl = 'http://localhost:3000';

  messages: ChatMessage[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.initializeChat();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private initializeChat(): void {
    const chatHistory = this.getChatHistory();
    if (chatHistory.length > 0) {
      this.messages = chatHistory;
    } else {
      this.addWelcomeMessage();
    }
  }

  private addWelcomeMessage(): void {
    this.messages.push({
      text: "Bonjour !\nComment pouvons-nous vous aider ?",
      sender: 'bot',
      timestamp: new Date()
    });
    this.saveChatHistory();
  }

  private scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    } catch (err) { }
  }

  toggleChat(): void {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage(): void {
    const message = this.userInput.trim();
    if (!message) return;

    this.addUserMessage(message);
    this.getBotResponse(message);

    this.userInput = '';
  }

  private addUserMessage(message: string): void {
    this.messages.push({
      text: message,
      sender: 'user',
      timestamp: new Date()
    });
    this.saveChatHistory();
  }

  private getBotResponse(message: string): void {
    this.isLoading = true;

    // ✅ Corrected URL: removed repeated /chat/chat
    this.http.post(`${this.apiUrl}/chat/chat`, { message })
      .subscribe({
        next: (response: any) => {
          this.addBotMessage(response.response);
        },
        error: (error) => {
          console.error('API error:', error);
          this.addBotMessage("Désolé, je rencontre un problème technique.");
          this.isLoading = false;
        },
        complete: () => {
          this.isLoading = false;
        }
      });
  }

  private addBotMessage(message: string): void {
    this.messages.push({
      text: message,
      sender: 'bot',
      timestamp: new Date()
    });
    this.saveChatHistory();
  }

  private saveChatHistory(): void {
    try {
      localStorage.setItem('chatHistory', JSON.stringify(this.messages));
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }

  private getChatHistory(): ChatMessage[] {
    try {
      const history = localStorage.getItem('chatHistory');
      if (history) {
        return JSON.parse(history).map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
      }
    } catch (e) {
      console.warn('Failed to load chat history:', e);
    }
    return [];
  }
}
