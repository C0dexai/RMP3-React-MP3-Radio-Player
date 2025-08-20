import React, { useEffect } from 'react';
import Icon from './Icon';

interface StoryModalProps {
  isOpen: boolean;
  isLoading: boolean;
  story: string;
  trackName?: string | null;
  onClose: () => void;
}

const StoryModal: React.FC<StoryModalProps> = ({ isOpen, isLoading, story, trackName, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] transition-opacity duration-300 animate-fade-in"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-gray-900/80 border border-purple-500/50 shadow-[0_0_20px_var(--neon-purple)] rounded-xl p-6 m-4 max-w-lg w-full relative transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close story"
        >
          <Icon name="close" className="w-6 h-6" />
        </button>
        
        <div className="flex items-center mb-4">
            <Icon name="book" className="w-8 h-8 mr-4 text-purple-400" style={{filter: `drop-shadow(0 0 8px var(--neon-purple))`}}/>
            <h2 className="text-2xl font-bold text-purple-300 neon-text-glow-purple">Story from {trackName || 'the song'}</h2>
        </div>

        <div className="max-h-80 overflow-y-auto pr-3 custom-scrollbar">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-48">
                <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-300">Generating a story...</p>
            </div>
          ) : (
            <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{story}</p>
          )}
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
        }
        .animate-fade-in-scale {
            animation: fade-in-scale 0.3s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #1f2937; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: var(--neon-purple);
            border-radius: 2.5px;
            box-shadow: var(--glow-purple);
        }
         .custom-scrollbar {
            scrollbar-color: var(--neon-purple) #1f2937;
            scrollbar-width: thin;
        }
       `}</style>
    </div>
  );
};

export default StoryModal;
