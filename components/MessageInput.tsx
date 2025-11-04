
import React, { useState } from 'react';
import { SendIcon, WandIcon } from './icons';
import { suggestReply } from '../services/geminiService';
import { Message } from '../types';
import { useTranslations } from '../hooks/useTranslations';


interface MessageInputProps {
  onSendMessage: (text: string) => void;
  lastMessage?: Message;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, lastMessage }) => {
  const { t, language } = useTranslations();
  const [text, setText] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };
  
  const handleSuggestReply = async () => {
    if (!lastMessage || isSuggesting) return;
    setIsSuggesting(true);
    const originalText = text;
    setText(t('gettingSuggestion'));
    try {
        const suggestion = await suggestReply(lastMessage.text, language);
        if (suggestion.includes("API Key")) {
            setText(t('apiKeyMissing'));
            setTimeout(() => setText(originalText), 2000);
        } else {
            setText(suggestion);
        }
    } catch (e) {
        setText(t('aiSuggestionError'));
        setTimeout(() => setText(originalText), 2000);
    } finally {
        setIsSuggesting(false);
    }
  };

  return (
    <footer className="p-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleSuggestReply}
          disabled={!lastMessage || isSuggesting}
          className="p-2 text-purple-500 rounded-full hover:bg-purple-100 dark:hover:bg-purple-900/50 disabled:text-gray-400 disabled:hover:bg-transparent"
          title={t('suggestReply')}
        >
          <WandIcon />
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('sendMessage')}
          className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-transform transform hover:scale-110 disabled:bg-gray-400"
          disabled={!text.trim()}
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </footer>
  );
};

export default MessageInput;
