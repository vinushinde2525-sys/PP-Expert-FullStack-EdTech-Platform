import React, { useState } from 'react';
import { CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function QuizComponent({ courseId, questions }) {
  const { saveQuizScore, user } = useApp();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [finished, setFinished] = useState(false);

  const prev = user.quizScores?.[courseId];
  const q = questions[current];

  const handleSelect = (idx) => {
    if (submitted) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    const correct = selected === q.answer;
    const newAnswers = [...answers, { selected, correct }];
    setAnswers(newAnswers);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      const score = answers.filter(a => a.correct).length + (selected === q.answer ? 1 : 0);
      // Already counted in handleSubmit, recount from answers array
      const finalAnswers = [...answers];
      const finalScore = finalAnswers.filter(a => a.correct).length;
      saveQuizScore(courseId, finalScore, questions.length);
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setSubmitted(false);
    setFinished(false);
  };

  if (finished) {
    const score = answers.filter(a => a.correct).length;
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card p-6 text-center animate-slide-up">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center mx-auto mb-4 shadow-glow-brand">
          <Award size={36} className="text-white" />
        </div>
        <h3 className="text-2xl font-display font-bold text-white mb-2">Quiz Complete!</h3>
        <p className="text-surface-400 mb-4">You scored <span className="text-brand-300 font-bold">{score}/{questions.length}</span> correct answers</p>
        <div className="text-5xl font-display font-extrabold text-gradient mb-2">{pct}%</div>
        <p className="text-sm text-surface-500 mb-2">+{score * 20} points earned</p>
        {pct >= 80 && <p className="text-accent-400 font-semibold mb-4">🎉 Excellent work!</p>}
        {pct < 80 && pct >= 60 && <p className="text-yellow-400 font-semibold mb-4">👍 Good effort! Keep practicing.</p>}
        {pct < 60 && <p className="text-surface-400 mb-4">📖 Review the material and try again.</p>}
        <button onClick={handleRestart} className="btn-secondary flex items-center gap-2 mx-auto">
          <RotateCcw size={15} /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="card p-6 animate-fade-in">
      {prev && (
        <div className="mb-4 p-2 rounded-lg bg-brand-600/10 border border-brand-500/20 text-xs text-brand-300">
          Previous best: {prev.score}/{prev.total} ({Math.round((prev.score/prev.total)*100)}%)
        </div>
      )}

      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-surface-400">Question {current + 1} of {questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`w-6 h-1.5 rounded-full transition-all ${
                i < current ? (answers[i]?.correct ? 'bg-accent-500' : 'bg-red-500') :
                i === current ? 'bg-brand-500' : 'bg-surface-700'
              }`}
            />
          ))}
        </div>
      </div>

      <h4 className="text-base font-semibold text-white mb-5 leading-relaxed">{q.q}</h4>

      <div className="space-y-2 mb-5">
        {q.options.map((opt, i) => {
          let cls = 'w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ';
          if (!submitted) {
            cls += i === selected
              ? 'border-brand-500 bg-brand-500/15 text-brand-200'
              : 'border-surface-700 bg-surface-800/50 text-surface-300 hover:border-brand-600/50 hover:bg-brand-600/8';
          } else {
            if (i === q.answer) cls += 'border-accent-500 bg-accent-500/15 text-accent-200';
            else if (i === selected && selected !== q.answer) cls += 'border-red-500 bg-red-500/15 text-red-300';
            else cls += 'border-surface-700/50 bg-surface-800/30 text-surface-500';
          }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)}>
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs flex-shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {submitted && i === q.answer && <CheckCircle size={15} className="ml-auto text-accent-400 flex-shrink-0" />}
                {submitted && i === selected && selected !== q.answer && <XCircle size={15} className="ml-auto text-red-400 flex-shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <button onClick={handleSubmit} disabled={selected === null} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
          Submit Answer
        </button>
      ) : (
        <div>
          <p className={`text-sm mb-3 font-medium ${selected === q.answer ? 'text-accent-400' : 'text-red-400'}`}>
            {selected === q.answer ? '✓ Correct!' : `✗ The correct answer was: ${q.options[q.answer]}`}
          </p>
          <button onClick={handleNext} className="btn-primary w-full">
            {current + 1 >= questions.length ? 'See Results' : 'Next Question →'}
          </button>
        </div>
      )}
    </div>
  );
}
