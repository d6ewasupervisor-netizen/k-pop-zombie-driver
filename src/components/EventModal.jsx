import React, { useState, useEffect } from 'react';
import { maneuverChallenges, quizQuestions } from '../data/route';

function EventModal({ isOpen, onClose, eventType, onResolve, currentMile }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Get question based on event type
  const getQuestion = () => {
    if (eventType === 'Zombie Roadblock') {
      const allQuestions = [
        ...quizQuestions.roadSigns,
        ...quizQuestions.rightOfWay,
        ...quizQuestions.speedLimits
      ];
      return allQuestions[Math.floor(Math.random() * allQuestions.length)];
    }

    if (eventType.startsWith('Maneuver_')) {
      const index = parseInt(eventType.split('_')[1]);
      return maneuverChallenges[index];
    }

    // Default maintenance event
    return {
      question: 'What should you check regularly?',
      options: ['Oil level', 'Tire pressure', 'Lights', 'All of the above'],
      correct: 'All of the above',
      explanation: 'Regular maintenance includes checking oil, tires, and lights.'
    };
  };

  const question = getQuestion();

  const handleSelectAnswer = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    const correct = selectedAnswer === question.correct;
    setIsCorrect(correct);
    setShowResult(true);
    onResolve(correct, eventType);
  };

  const handleContinue = () => {
    onClose();
  };

  return (
    <div className="modal-overlay animate-slide-up">
      <div className="modal-content">
        {!showResult ? (
          /* Question Screen */
          <>
            <div className="text-center mb-6">
              <h2 className="text-4xl font-bold uppercase text-pink-bug mb-2">
                {eventType === 'Zombie Roadblock' && '🧟 Zombie Roadblock!'}
                {eventType === 'Flat Tire' && '🛞 Flat Tire!'}
                {eventType === 'Ice Storm' && '❄️ Ice Storm!'}
                {eventType.startsWith('Maneuver_') && '🚗 Driving Challenge!'}
              </h2>
              <p className="text-neo-yellow text-sm">
                Mile {currentMile} • Answer correctly to earn Z-Coins!
              </p>
            </div>

            <div className="card bg-stone-800 mb-6">
              <h3 className="text-xl font-bold mb-4">
                {question.question}
              </h3>
              
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(option)}
                    className={`w-full p-4 border-4 border-black font-bold text-left transition-all ${
                      selectedAnswer === option 
                        ? 'bg-pink-bug text-black scale-105' 
                        : 'bg-stone-700 text-white hover:bg-stone-600'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className={`w-full ${selectedAnswer ? 'btn-yellow' : 'btn bg-gray-600 cursor-not-allowed'}`}
            >
              {selectedAnswer ? '✅ Submit Answer' : '⚠️ Select an Answer'}
            </button>
          </>
        ) : (
          /* Result Screen */
          <>
            <div className={`text-center mb-6 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              <h2 className="text-5xl mb-2">
                {isCorrect ? '✅' : '❌'}
              </h2>
              <h3 className="text-3xl font-bold uppercase">
                {isCorrect ? 'Correct!' : 'Incorrect!'}
              </h3>
            </div>

            <div className="card bg-stone-800 mb-6">
              <div className="mb-4">
                <p className="font-bold text-neo-yellow mb-2">Question:</p>
                <p>{question.question}</p>
              </div>
              
              <div className="mb-4">
                <p className="font-bold text-neo-yellow mb-2">Your Answer:</p>
                <p className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                  {selectedAnswer}
                </p>
              </div>

              {!isCorrect && (
                <div className="mb-4">
                  <p className="font-bold text-neo-yellow mb-2">Correct Answer:</p>
                  <p className="text-green-400">{question.correct}</p>
                </div>
              )}

              {question.explanation && (
                <div className="border-t-4 border-black pt-4 mt-4">
                  <p className="font-bold text-neo-yellow mb-2">Explanation:</p>
                  <p className="text-sm">{question.explanation}</p>
                </div>
              )}
            </div>

            {isCorrect && (
              <div className="card bg-neo-yellow text-black mb-6 text-center">
                <p className="text-2xl font-bold">
                  💰 +10 Z-Coins Earned!
                </p>
              </div>
            )}

            <button
              onClick={handleContinue}
              className="btn-pink w-full"
            >
              Continue Driving →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default EventModal;
