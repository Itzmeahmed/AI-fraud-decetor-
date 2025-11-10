
import React from 'react';
import type { AnalysisResult } from '../types';
import { RiskLevel } from '../types';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { InfoIcon } from './icons/InfoIcon';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
}

const riskConfig = {
  [RiskLevel.None]: {
    color: 'green',
    label: 'No Risk Detected',
    Icon: CheckCircleIcon,
  },
  [RiskLevel.Low]: {
    color: 'sky',
    label: 'Low Risk',
    Icon: InfoIcon,
  },
  [RiskLevel.Medium]: {
    color: 'yellow',
    label: 'Medium Risk',
    Icon: AlertTriangleIcon,
  },
  [RiskLevel.High]: {
    color: 'orange',
    label: 'High Risk',
    Icon: AlertTriangleIcon,
  },
  [RiskLevel.VeryHigh]: {
    color: 'red',
    label: 'Very High Risk',
    Icon: AlertTriangleIcon,
  },
};

export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result }) => {
  const config = riskConfig[result.riskLevel] || riskConfig[RiskLevel.Medium];
  const color = config.color;

  const scoreBarWidth = `${Math.max(5, result.fraudScore)}%`;

  return (
    <div className={`bg-slate-800/50 p-6 rounded-lg border border-${color}-500/50 shadow-2xl`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-5">
        <config.Icon className={`w-10 h-10 text-${color}-400 flex-shrink-0`} />
        <div>
          <h2 className={`text-2xl font-bold text-${color}-300`}>{config.label}</h2>
          <p className="text-slate-400">{result.explanation}</p>
        </div>
      </div>
      
      {/* Fraud Score */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-slate-300">Fraud Score</span>
            <span className={`text-lg font-bold text-${color}-300`}>{result.fraudScore} / 100</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div 
            className={`bg-${color}-500 h-2.5 rounded-full transition-all duration-1000 ease-out`} 
            style={{ width: scoreBarWidth }}
          ></div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Key Red Flags */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 border-b-2 border-slate-700 pb-2">Key Red Flags</h3>
          {result.keyRedFlags.length > 0 ? (
            <ul className="space-y-2">
              {result.keyRedFlags.map((flag, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-300">
                  <span className="text-red-400 mt-1">&#x2717;</span>
                  <p>{flag}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 italic">No specific red flags were identified.</p>
          )}
        </div>
        
        {/* Recommendations */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 border-b-2 border-slate-700 pb-2">Recommendations</h3>
          {result.recommendations.length > 0 ? (
            <ul className="space-y-2">
              {result.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-slate-300">
                  <span className="text-green-400 mt-1">&#x2713;</span>
                  <p>{rec}</p>
                </li>
              ))}
            </ul>
          ) : (
             <p className="text-slate-400 italic">No specific actions recommended.</p>
          )}
        </div>
      </div>
    </div>
  );
};
