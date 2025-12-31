'use client';

import { useRouter } from 'next/navigation';
import { useGameStore, STAGES } from '@/stores/gameStore';
import { useEffect } from 'react';

export default function StagesPage() {
  const router = useRouter();
  const { user, setCurrentStage, resetGame } = useGameStore();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  const handleStageSelect = (stageId: number) => {
    resetGame();
    setCurrentStage(stageId);
    router.push('/game/' + stageId);
  };

  if (!user) return null;

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
            Stage Select
          </h1>
          <p className="text-gray-500">
            Hello, <span className="font-bold text-purple-500">{user.name}</span>! Choose your teacher!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STAGES.map((stage) => (
            <div
              key={stage.id}
              onClick={() => handleStageSelect(stage.id)}
              className="stage-card group"
            >
              <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${stage.color} flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform`}>
                {stage.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {stage.title}
              </h3>
              <p className="text-sm text-gray-500 mb-3">
                {stage.description}
              </p>
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full text-purple-600 text-sm font-medium">
                {stage.name}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-gray-500 hover:text-purple-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </main>
  );
}
