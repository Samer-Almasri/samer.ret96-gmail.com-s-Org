
import React, { useEffect, useRef } from 'react';
import { Message as MessageType, User } from '../types';
import Message from './Message';
import { useTranslations } from '../hooks/useTranslations';

interface MessageListProps {
  messages: MessageType[];
  currentUser: User;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUser }) => {
  const { t } = useTranslations();
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <main className="flex-1 overflow-y-auto p-4 bg-gray-100 dark:bg-gray-900">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">{t('startTyping')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <Message key={msg.id} message={msg} isCurrentUser={msg.sender.id === currentUser.id} />
          ))}
          <div ref={endOfMessagesRef} />
        </div>
      )}
    </main>
  );
};

export default MessageList;
