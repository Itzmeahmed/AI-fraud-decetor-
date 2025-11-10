
import React from 'react';

interface FraudInputProps {
  inputText: string;
  setInputText: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const FraudInput: React.FC<FraudInputProps> = ({ inputText, setInputText, onAnalyze, isLoading }) => {
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (!isLoading) {
        onAnalyze();
      }
    }
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 shadow-lg">
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Paste an email, message, or any text here..."
        className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-md resize-none focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow text-gray-200 placeholder-slate-500"
        disabled={isLoading}
      />
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-xs text-slate-500">
          Tip: Use <kbd className="font-sans border border-slate-600 rounded px-1.5 py-0.5">Ctrl</kbd> + <kbd className="font-sans border border-slate-600 rounded px-1.5 py-0.5">Enter</kbd> to submit.
        </p>
        <button
          onClick={onAnalyze}
          disabled={isLoading || !inputText.trim()}
          className="w-full sm:w-auto px-6 py-2.5 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Text'}
        </button>
      </div>
    </div>
  );
};
