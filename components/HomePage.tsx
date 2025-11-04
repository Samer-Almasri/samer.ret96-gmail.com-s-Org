import React, { useState, useCallback, useEffect } from 'react';
import { Room } from '../types';
import { useTranslations } from '../hooks/useTranslations';
import { CopyIcon, CheckIcon } from './icons';

interface HomePageProps {
  onJoin: (room: Room, userName: string) => void;
}

const generateRoomCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

const HomePage: React.FC<HomePageProps> = ({ onJoin }) => {
  const { t } = useTranslations();
  const [mode, setMode] = useState<'create' | 'join' | 'created' | null>(null);
  const [userName, setUserName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');
  const [newRoom, setNewRoom] = useState<Room | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    // Check for room code in URL on initial load
    const urlParams = new URLSearchParams(window.location.search);
    const roomCodeFromUrl = urlParams.get('room');
    if (roomCodeFromUrl && /^[A-Z0-9]{6}$/.test(roomCodeFromUrl)) {
      setRoomCode(roomCodeFromUrl.toUpperCase());
      setMode('join');
    }
  }, []);

  const handleCreateRoom = () => {
    if (!userName.trim()) {
      setError(t('invalidName'));
      return;
    }
    setError('');
    const newRoomCode = generateRoomCode();
    const room = { id: newRoomCode, code: newRoomCode };
    setNewRoom(room);
    setMode('created');
  };

  const handleJoinRoom = () => {
    if (!userName.trim()) {
      setError(t('invalidName'));
      return;
    }
    if (!/^[A-Z0-9]{6}$/.test(roomCode)) {
      setError(t('invalidCode'));
      return;
    }
    setError('');
    onJoin({ id: roomCode, code: roomCode }, userName);
  };
  
  const handleCopyToClipboard = useCallback(() => {
    if (!newRoom) return;
    const shareableLink = `${window.location.origin}${window.location.pathname}?room=${newRoom.code}`;
    navigator.clipboard.writeText(shareableLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }, [newRoom]);

  const renderInitial = () => (
    <div className="space-y-4">
        <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">{t('welcome')}</h1>
        <p className="text-center text-gray-500 dark:text-gray-400">{t('welcomeSubtitle')}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button onClick={() => setMode('create')} className="w-full sm:w-auto px-6 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg">
                {t('createRoom')}
            </button>
            <button onClick={() => setMode('join')} className="w-full sm:w-auto px-6 py-3 font-bold text-gray-800 dark:text-white bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-transform transform hover:scale-105 shadow-lg">
                {t('joinRoom')}
            </button>
        </div>
    </div>
  );
  
  const renderForm = (isJoin: boolean) => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-center">{isJoin ? t('joinRoom') : t('createRoom')}</h2>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder={t('enterYourName')}
        className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {isJoin && (
        <input
          type="text"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
          placeholder={t('enterRoomCode')}
          maxLength={6}
          className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      )}
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      <button 
        onClick={isJoin ? handleJoinRoom : handleCreateRoom}
        className="w-full px-6 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105 shadow-lg"
      >
        {isJoin ? t('join') : t('createRoom')}
      </button>
      <button onClick={() => setMode(null)} className="w-full text-center text-sm text-gray-500 hover:underline">{isJoin ? 'Or create a room' : 'Or join a room'}</button>
    </div>
  );

  const renderCreated = () => {
    const shareableLink = `${window.location.origin}${window.location.pathname}?room=${newRoom?.code}`;
    return (
    <div className="space-y-6 text-center">
        <h2 className="text-2xl font-bold">{t('shareLink')}</h2>
        
        <div className="relative p-4 bg-gray-200 dark:bg-gray-800 rounded-lg">
            <input 
              type="text"
              readOnly
              value={shareableLink}
              className="w-full bg-transparent text-center text-blue-500 font-mono select-all"
            />
        </div>
         <button onClick={handleCopyToClipboard} className="w-full flex items-center justify-center gap-2 px-6 py-3 font-bold text-white bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors shadow-lg">
            {isCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
            {isCopied ? t('copied') : t('copyLink')}
        </button>
        
        <p className="text-sm text-gray-600 dark:text-gray-400">{t('shareLinkInstruction')}</p>

        <button 
            onClick={() => onJoin(newRoom!, userName)}
            className="w-full px-6 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg"
        >
            {t('enterRoomToChat')}
        </button>
    </div>
    )
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl">
        {!mode && renderInitial()}
        {(mode === 'create' || mode === 'join') && renderForm(mode === 'join')}
        {mode === 'created' && renderCreated()}
      </div>
    </div>
  );
};

export default HomePage;