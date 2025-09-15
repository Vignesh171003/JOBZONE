
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage as ChatMessageComponent } from './ChatMessage';
import { ChatMessage, User } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { Send } from 'lucide-react';

interface ChatWindowProps {
  taskId: string;
  recipientId: string;
  recipientDetails?: User;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  taskId, 
  recipientId, 
  recipientDetails,
  messages, 
  onSendMessage 
}) => {
  const { currentUser } = useAuth();
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSendMessage = () => {
    if (messageText.trim() && currentUser) {
      onSendMessage(messageText);
      setMessageText('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  if (!currentUser) {
    return <div className="p-4 text-center text-gray-500">Please log in to send messages</div>;
  }
  
  return (
    <div className="flex flex-col h-[500px] bg-white rounded-lg shadow overflow-hidden">
      <div className="bg-gray-50 border-b p-3">
        <h3 className="font-medium">
          {recipientDetails ? recipientDetails.name : 'Chat'}
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400">
            No messages yet. Start the conversation!
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <ChatMessageComponent
                key={msg.id}
                message={msg}
                isCurrentUser={msg.senderId === currentUser.uid}
                senderDetails={recipientDetails && msg.senderId === recipientId ? recipientDetails : undefined}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
      
      <div className="border-t p-3">
        <div className="flex items-center">
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 border rounded-l-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-jobzone-primary resize-none"
            rows={1}
          />
          <button
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            className="bg-jobzone-primary text-white p-2 rounded-r-lg disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
