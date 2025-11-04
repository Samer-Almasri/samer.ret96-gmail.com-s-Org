
import React from 'react';
import { Message as MessageType } from '../types';

interface MessageProps {
  message: MessageType;
  isCurrentUser: boolean;
}

const Message: React.FC<MessageProps> = ({ message, isCurrentUser }) => {
  const alignment = isCurrentUser ? 'justify-end' : 'justify-start';
  const bubbleColor = isCurrentUser
    ? 'bg-blue-600 text-white'
    : 'bg-white dark:bg-gray-700';
  const borderRadius = isCurrentUser
    ? 'rounded-br-none rtl:rounded-bl-lg rtl:rounded-br-lg ltr:rounded-br-lg'
    : 'rounded-bl-none rtl:rounded-br-lg rtl:rounded-bl-lg ltr:rounded-bl-lg';

  return (
    <div className={`flex ${alignment}`}>
      <div className={`max-w-xs md:max-w-md p-3 rounded-lg shadow ${bubbleColor} ${borderRadius}`}>
        <p className="text-sm">{message.text}</p>
        <p className="text-xs opacity-70 mt-1 text-right">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
};

export default Message;
