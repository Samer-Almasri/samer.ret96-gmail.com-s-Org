
import React, { useState, useCallback } from 'react';
import HomePage from './components/HomePage';
import ChatRoom from './components/ChatRoom';
import { Room } from './types';
import { LanguageProvider } from './context/LanguageContext';

const App: React.FC = () => {
  const [room, setRoom] = useState<Room | null>(null);
  const [userName, setUserName] = useState<string>('');

  const handleJoinRoom = useCallback((joinedRoom: Room, name: string) => {
    setRoom(joinedRoom);
    setUserName(name);
  }, []);

  const handleLeaveRoom = useCallback(() => {
    setRoom(null);
    setUserName('');
  }, []);

  return (
    <LanguageProvider>
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen w-full transition-colors duration-300">
        {room && userName ? (
          <ChatRoom room={room} userName={userName} onLeave={handleLeaveRoom} />
        ) : (
          <HomePage onJoin={handleJoinRoom} />
        )}
      </div>
    </LanguageProvider>
  );
};

export default App;
