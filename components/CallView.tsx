
import React, { useState, useEffect } from 'react';
import { CallStatus, CallType } from '../types';
import { MicOnIcon, MicOffIcon, VideoIcon, VideoOffIcon, PhoneOffIcon } from './icons';
import { useTranslations } from '../hooks/useTranslations';


interface CallViewProps {
  status: CallStatus;
  type: CallType;
  friendName: string;
  onEndCall: () => void;
}

const CallView: React.FC<CallViewProps> = ({ status, type, friendName, onEndCall }) => {
  const { t } = useTranslations();
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(type === 'voice');
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let timer: number;
    if (status === 'in-call') {
      timer = window.setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [status]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const statusText = status === 'calling' ? t('connecting') : formatDuration(duration);

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-90 flex flex-col items-center justify-between p-8 z-50 text-white">
      <div className="text-center">
        <h2 className="text-3xl font-bold">{friendName}</h2>
        <p className="text-lg opacity-80">{statusText}</p>
      </div>

      <div className="relative w-full max-w-4xl aspect-video flex items-center justify-center">
        {/* Friend's Video */}
        <div className="w-full h-full bg-black rounded-lg overflow-hidden flex items-center justify-center">
          {type === 'video' && !isCameraOff ? (
            <img src={`https://picsum.photos/1280/720?random=${friendName}`} alt="Friend's video" className="w-full h-full object-cover" />
          ) : (
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold">{friendName.charAt(0)}</span>
            </div>
          )}
        </div>

        {/* User's Video */}
        {type === 'video' && (
          <div className="absolute bottom-4 end-4 w-32 h-20 md:w-48 md:h-28 bg-black rounded-lg overflow-hidden border-2 border-gray-600">
             {!isCameraOff ? (
               <img src={`https://picsum.photos/400/225?random=user`} alt="Your video" className="w-full h-full object-cover" />
             ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <VideoOffIcon className="w-8 h-8 text-gray-400" />
                </div>
             )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-full transition-colors ${isMuted ? 'bg-white text-black' : 'bg-gray-700 text-white'}`}
        >
          {isMuted ? <MicOffIcon /> : <MicOnIcon />}
        </button>
        {type === 'video' && (
          <button
            onClick={() => setIsCameraOff(!isCameraOff)}
            className={`p-4 rounded-full transition-colors ${isCameraOff ? 'bg-white text-black' : 'bg-gray-700 text-white'}`}
            >
            {isCameraOff ? <VideoOffIcon /> : <VideoIcon />}
          </button>
        )}
        <button onClick={onEndCall} className="p-4 bg-red-600 text-white rounded-full">
          <PhoneOffIcon />
        </button>
      </div>
    </div>
  );
};

export default CallView;
