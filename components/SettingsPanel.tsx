import React from 'react';
import Icon from './Icon';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  systemInstruction: string;
  setSystemInstruction: (value: string) => void;
  promptTemplate: string;
  setPromptTemplate: (value: string) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  systemInstruction,
  setSystemInstruction,
  promptTemplate,
  setPromptTemplate,
}) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-[70] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#181818] shadow-2xl z-[80] transition-transform duration-300 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } border-l-2 border-purple-500/50 flex flex-col`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-panel-title"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
          <h2 id="settings-panel-title" className="text-xl font-bold text-purple-300 neon-text-glow-purple">AI Custom Instructions</h2>
          <button onClick={onClose} className="p-2 text-gray-400 rounded-full hover:bg-gray-700 hover:text-white" aria-label="Close settings panel">
            <Icon name="close" className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          <div>
            <label htmlFor="system-orchestrator" className="block text-sm font-medium text-gray-300 mb-2">
              System Orchestrator (System Instruction)
            </label>
            <textarea
              id="system-orchestrator"
              rows={8}
              className="w-full p-3 bg-black/50 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              value={systemInstruction}
              onChange={(e) => setSystemInstruction(e.target.value)}
              placeholder="Define the AI's persona and core instructions..."
            />
            <p className="text-xs text-gray-500 mt-2">This sets the overall behavior and personality of the AI story generator.</p>
          </div>
          
          <div>
            <label htmlFor="ai-supervisor" className="block text-sm font-medium text-gray-300 mb-2">
              AI Supervisor (Prompt Template)
            </label>
            <textarea
              id="ai-supervisor"
              rows={6}
              className="w-full p-3 bg-black/50 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              value={promptTemplate}
              onChange={(e) => setPromptTemplate(e.target.value)}
              placeholder="Define the prompt structure. Use {{TRACK_NAME}} and {{ARTIST_NAME}} as placeholders."
            />
            <p className="text-xs text-gray-500 mt-2">
              Use placeholders <code className="text-cyan-400 bg-black/50 px-1 rounded-sm">{'{{TRACK_NAME}}'}</code> and <code className="text-cyan-400 bg-black/50 px-1 rounded-sm">{'{{ARTIST_NAME}}'}</code> to insert track details.
            </p>
          </div>
        </div>
        <div className="p-4 border-t border-gray-700 flex-shrink-0">
            <p className="text-xs text-center text-gray-500">Instructions are saved automatically as you type.</p>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;
