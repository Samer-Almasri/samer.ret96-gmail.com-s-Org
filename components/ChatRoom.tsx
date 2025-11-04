
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Room, Message, User, CallStatus, CallType } from '../types';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import CallView from './CallView';
import { useTranslations } from '../hooks/useTranslations';

interface ChatRoomProps {
  room: Room;
  userName: string;
  onLeave: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ room, userName, onLeave }) => {
  const { t } = useTranslations();
  const currentUser: User = { id: 'user1', name: userName };
  const friendUser: User = { id: 'user2', name: t('friend') };
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [callType, setCallType] = useState<CallType>('voice');

  const addMessage = useCallback((text: string, sender: User) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: Date.now(),
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  }, []);

  // Mock receiving messages
  const mockFriendInterval = useRef<number | null>(null);
  useEffect(() => {
    mockFriendInterval.current = window.setInterval(() => {
      addMessage('... typing ...', friendUser);
      setTimeout(() => {
          setMessages(prev => prev.slice(0,-1));
          addMessage('This is a simulated message from your friend!', friendUser)
      }, 2000)
    }, 15000);
    
    return () => {
        if(mockFriendInterval.current) {
            clearInterval(mockFriendInterval.current);
        }
    }
  }, [addMessage, friendUser]);

  const handleSendMessage = (text: string) => {
    addMessage(text, currentUser);
  };

  const handleStartCall = (type: CallType) => {
    setCallType(type);
    setCallStatus('calling');
    // Simulate call connection
    setTimeout(() => setCallStatus('in-call'), 3000);
  };

  const handleEndCall = () => {
    setCallStatus('idle');
  };

  return (
    <div className="flex flex-col h-screen">
      <ChatHeader
        roomCode={room.code}
        onStartCall={handleStartCall}
        onLeave={onLeave}
      />
      <MessageList messages={messages} currentUser={currentUser} />
      <MessageInput 
        onSendMessage={handleSendMessage} 
        lastMessage={messages.filter(m => m.sender.id !== currentUser.id).pop()}
        />
      {callStatus !== 'idle' && (
        <CallView
          status={callStatus}
          type={callType}
          friendName={friendUser.name}
          onEndCall={handleEndCall}
        />
      )}
    </div>
  );
};

export default ChatRoom;
