
export interface User {
  id: string;
  name: string;
}

export interface Message {
  id: string;
  text: string;
  sender: User;
  timestamp: number;
}

export interface Room {
  id: string;
  code: string;
}

export type CallStatus = 'idle' | 'calling' | 'in-call';
export type CallType = 'voice' | 'video';

export type Language = 'en' | 'ar';
