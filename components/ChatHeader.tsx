
import React from 'react';
import { CallType } from '../types';
import { PhoneIcon, VideoIcon, LeaveIcon } from './icons';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslations } from '../hooks/useTranslations';

interface ChatHeaderProps {
  roomCode: string;
  onStartCall: (type: CallType) => void;
  onLeave: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ roomCode, onStartCall, onLeave }) => {
  const { t } = useTranslations();
  return (
    <header className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-md">
      <div className="flex items-center gap-3">
        <button onClick={onLeave} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <LeaveIcon />
        </button>
        <div>
          <h2 className="font-bold text-lg">{t('roomCode')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 tracking-wider">{roomCode}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onStartCall('voice')}
          title={t('voiceCall')}
          className="p-2 text-blue-500 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
        >
          <PhoneIcon />
        </button>
        <button
          onClick={() => onStartCall('video')}
          title={t('videoCall')}
          className="p-2 text-blue-500 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
        >
          <VideoIcon />
        </button>
        <LanguageSwitcher />
      </div>
    </header>
  );
};

export default ChatHeader;
