'use client';

import { edgarProfile } from '@/lib/data/edgar';
import Link from 'next/link';
import { ArrowLeft, Heart, Users, Music, Image } from 'lucide-react';
import { useState } from 'react';

export default function GamesPage() {
  const [score, setScore] = useState(0);
  const [currentGame, setCurrentGame] = useState<string | null>(null);

  const games = [
    {
      id: 'family-quiz',
      title: 'Family Photo Quiz',
      icon: Users,
      description: 'Match family members with their names',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 'music',
      title: 'Music Recognition',
      icon: Music,
      description: 'Identify your favorite songs',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 'photo-match',
      title: 'Memory Match',
      icon: Image,
      description: 'Find matching photos from your life',
      color: 'from-green-500 to-green-600',
    },
    {
      id: 'timeline',
      title: 'Timeline Game',
      icon: Heart,
      description: 'Put events in order',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  if (currentGame === 'family-quiz') {
    return <FamilyQuizGame onBack={() => setCurrentGame(null)} />;
  }

  return (
    <div className="min-h-screen bg-[#FCFCF9] dark:bg-[#1F2121] p-6">
      <div className="max-w-6xl mx-auto">
        <Link 
          href="/resident"
          className="inline-flex items-center gap-2 text-xl text-[#218D8D] dark:text-[#32B8C6] mb-6 hover:underline"
        >
          <ArrowLeft className="w-6 h-6" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Memory Games
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <button
                key={game.id}
                onClick={() => setCurrentGame(game.id)}
                className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-left"
              >
                <div className="flex items-center gap-6 mb-4">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {game.title}
                  </h2>
                </div>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  {game.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6 text-center">
          <p className="text-2xl text-gray-700 dark:text-gray-300">
            All games celebrate your memories - there are no wrong answers!
          </p>
        </div>
      </div>
    </div>
  );
}

function FamilyQuizGame({ onBack }: { onBack: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const questions = [
    {
      question: "Who is your son?",
      correctAnswer: "Michael Thompson",
      options: ["Michael Thompson", "Jennifer Patterson", "Lucas Thompson", "Noah Patterson"],
      fact: "Michael visits every Sunday afternoon. He's a High School Principal in Denver."
    },
    {
      question: "Who was your wife?",
      correctAnswer: "Dorothy Thompson",
      options: ["Dorothy Thompson", "Dorothy Mitchell", "Jennifer Thompson", "Emma Thompson"],
      fact: "You and Dorothy were married for 53 wonderful years. You met at a church social in Kansas City."
    },
    {
      question: "What is your daughter's name?",
      correctAnswer: "Jennifer Patterson",
      options: ["Jennifer Patterson", "Emma Thompson", "Sophia Patterson", "Dorothy Thompson"],
      fact: "Jennifer is a Nurse Practitioner in Portland, Oregon. She visits monthly."
    }
  ];

  const question = questions[currentQuestion];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowResult(false);
      setSelectedAnswer(null);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFCF9] dark:bg-[#1F2121] p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xl text-[#218D8D] dark:text-[#32B8C6] mb-6 hover:underline"
        >
          <ArrowLeft className="w-6 h-6" />
          Back to Games
        </button>

        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8">
          <div className="mb-8">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              {question.question}
            </h2>
          </div>

          {!showResult ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="bg-[#F0F9F9] dark:bg-[#1F3333] hover:bg-[#E6F7F7] dark:hover:bg-[#1A2929] rounded-2xl p-6 text-2xl font-semibold text-gray-900 dark:text-white transition-colors min-h-[100px]"
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white text-center">
                <h3 className="text-3xl font-bold mb-4">
                  {selectedAnswer === question.correctAnswer ? "That's exactly right! Well done!" : "Great try!"}
                </h3>
                <p className="text-2xl">
                  The answer is: <strong>{question.correctAnswer}</strong>
                </p>
              </div>

              <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
                <p className="text-xl text-gray-700 dark:text-gray-300">
                  {question.fact}
                </p>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-[#218D8D] hover:bg-[#1a7070] text-white rounded-2xl py-6 text-2xl font-semibold transition-colors"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Game'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
