
import React from 'react';
import { format } from 'date-fns';
import { ChatMessage as ChatMessageType, User } from '../../types';

interface ChatMessageProps {
  message: ChatMessageType;
  isCurrentUser: boolean;
  senderDetails?: User;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ 
  message, 
  isCurrentUser,
  senderDetails
}) => {
  const messageTime = new Date(message.createdAt);
  const formattedTime = format(messageTime, 'h:mm a');
  
  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 ${
        isCurrentUser 
          ? 'bg-jobzone-primary text-white rounded-br-none' 
          : 'bg-gray-200 text-gray-800 rounded-bl-none'
      }`}>
        {!isCurrentUser && (
          <div className="text-xs font-semibold mb-1 text-gray-600">
            {senderDetails?.name || 'User'}
          </div>
        )}
        <p className="text-sm">{message.message}</p>
        <div className={`text-xs mt-1 text-right ${isCurrentUser ? 'text-gray-200' : 'text-gray-500'}`}>
          {formattedTime}
        </div>
      </div>
    </div>
  );
};
