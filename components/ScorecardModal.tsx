import React, { useState } from 'react';
import { X, Check, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from './Button';
import { QuizQuestion } from '../types';
import { generateScorecardAnalysis } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ScorecardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookConsultation: () => void;
}

const QUESTIONS: QuizQuestion[] = [
  { id: 1, text: "Do you have automated, offsite backups checked daily?", category: "Security" },
  { id: 2, text: "Is Multi-Factor Authentication (MFA) enabled on all email accounts?", category: "Security" },
  { id: 3, text: "Do your employees receive regular cybersecurity awareness training?", category: "Growth" },
  { id: 4, text: "Is the majority of your hardware less than 4 years old?", category: "Efficiency" },
  { id: 5, text: "Do you have a documented Disaster Recovery Plan?", category: "Security" },
  { id: 6, text: "Can your team work securely from anywhere without VPN issues?", category: "Efficiency" },
  { id: 7, text: "Do you have a centralized system for managing passwords?", category: "Security" },
  { id: 8, text: "Is your antivirus/EDR software centrally managed and monitored?", category: "Security" },
  { id: 9, text: "Do you have a dedicated IT budget forecast for next year?", category: "Growth" },
  { id: 10, text: "Are you confident you could restore operations within 4 hours of a breach?", category: "Security" },
];

export const ScorecardModal: React.FC<ScorecardModalProps> = ({ isOpen, onClose, onBookConsultation }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{ score: number; text: string } | null>(null);

  if (!isOpen) return null;

  const handleAnswer = async (answer: boolean) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Finish Quiz
      setIsAnalyzing(true);
      const yesCount = newAnswers.filter(a => a).length;
      const calculatedScore = Math.round((yesCount / QUESTIONS.length) * 100);
      
      // Call Gemini
      const analysisText = await generateScorecardAnalysis(calculatedScore, newAnswers);
      
      setResult({
        score: calculatedScore,
        text: analysisText
      });
      setIsAnalyzing(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setResult(null);
  };

  const data = result ? [
    { name: 'Score', value: result.score },
    { name: 'Gap', value: 100 - result.score },
  ] : [];
  
  const COLORS = ['#059669', '#e2e8f0']; // Green and Slate-200

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-xl font-bold text-primary">IT Health Scorecard</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 overflow-y-auto">
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <Loader2 className="w-12 h-12 text-accent animate-spin" />
              <p className="text-lg font-medium text-slate-600">Analyzing your risk profile...</p>
            </div>
          ) : result ? (
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                      startAngle={180}
                      endAngle={0}
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-3xl font-bold fill-primary">
                      {result.score}%
                    </text>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                <h4 className="font-bold text-lg text-secondary mb-2">AI Assessment</h4>
                <p className="text-slate-700 leading-relaxed">{result.text}</p>
              </div>

              <div className="space-y-4 w-full max-w-md">
                 <p className="text-sm text-slate-500">
                    Your score indicates {result.score < 70 ? 'significant risk' : 'some room for improvement'}. 
                    Let's bridge the gap to 100% confidence.
                 </p>
                 <Button variant="cta" fullWidth onClick={() => { onClose(); onBookConsultation(); }}>
                   Book Your Free Plan Review
                 </Button>
                 <button onClick={resetQuiz} className="text-sm text-slate-500 hover:text-primary underline">
                   Retake Assessment
                 </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentQuestionIndex) / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="min-h-[120px]">
                <span className="text-sm font-bold text-secondary tracking-wider uppercase">
                  Question {currentQuestionIndex + 1} of {QUESTIONS.length}
                </span>
                <h2 className="text-2xl font-bold text-primary mt-2">
                  {QUESTIONS[currentQuestionIndex].text}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex items-center justify-center p-6 border-2 border-slate-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all group"
                >
                  <X className="w-6 h-6 mr-2 text-slate-400 group-hover:text-red-500" />
                  <span className="font-semibold text-slate-700 group-hover:text-red-700">No, I don't</span>
                </button>
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex items-center justify-center p-6 border-2 border-slate-200 rounded-xl hover:border-emerald-400 hover:bg-emerald-50 transition-all group"
                >
                  <Check className="w-6 h-6 mr-2 text-slate-400 group-hover:text-secondary" />
                  <span className="font-semibold text-slate-700 group-hover:text-secondary">Yes, I do</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};