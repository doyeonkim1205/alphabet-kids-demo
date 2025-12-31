'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DndContext, DragEndEvent, DragStartEvent, useDraggable, useDroppable, DragOverlay } from '@dnd-kit/core';
import { useGameStore, STAGES, ALPHABETS } from '@/stores/gameStore';
import { getFeedback, getCompleteFeedback } from '@/lib/feedback';

function DraggableAlphabet({ id, letter, isPlaced }: { id: string; letter: string; isPlaced: boolean }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  if (isPlaced) return null;

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`alphabet-tile ${isDragging ? 'opacity-50' : ''}`}
    >
      {letter}
    </div>
  );
}

function DroppableZone({ id, isCorrect, placedLetter }: { id: string; isCorrect: boolean | null; placedLetter: string | null }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone ${isOver ? 'active' : ''} ${isCorrect === true ? 'correct' : ''} ${isCorrect === false ? 'incorrect' : ''}`}
    >
      {placedLetter ? (
        <span className="text-3xl font-bold text-purple-600">{placedLetter}</span>
      ) : (
        <span className="text-2xl text-gray-400">?</span>
      )}
    </div>
  );
}

export default function GamePage() {
  const router = useRouter();
  const params = useParams();
  const stageId = parseInt(params.stageId as string);

  const { user, incrementCorrect, incrementAttempts, correctAnswers, totalAttempts, startGameLog, endGameLog, resetGame } = useGameStore();

  const [shuffledAlphabets, setShuffledAlphabets] = useState<string[]>([]);
  const [placedLetters, setPlacedLetters] = useState<(string | null)[]>(ALPHABETS.map(() => null));
  const [correctStates, setCorrectStates] = useState<(boolean | null)[]>(ALPHABETS.map(() => null));
  const [feedback, setFeedback] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const stage = STAGES.find(s => s.id === stageId);

  const initGame = useCallback(() => {
    const shuffled = [...ALPHABETS].sort(() => Math.random() - 0.5);
    setShuffledAlphabets(shuffled);
    if (stage) {
      startGameLog(stageId, stage.name);
    }
  }, [stageId, stage, startGameLog]);

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    initGame();
  }, [user, router, initGame]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveLetter(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveLetter(null);
    const { active, over } = event;

    if (!over) return;

    const draggedLetter = active.id as string;
    const dropIndex = parseInt(over.id as string);
    const expectedLetter = ALPHABETS[dropIndex];

    incrementAttempts();

    if (draggedLetter === expectedLetter) {
      incrementCorrect();
      const newPlaced = [...placedLetters];
      newPlaced[dropIndex] = draggedLetter;
      setPlacedLetters(newPlaced);

      const newCorrect = [...correctStates];
      newCorrect[dropIndex] = true;
      setCorrectStates(newCorrect);

      const fb = getFeedback(stageId, true, draggedLetter);
      setFeedback(fb);
      setShowFeedback(true);

      setTimeout(() => {
        setShowFeedback(false);
        const allPlaced = newPlaced.every(p => p !== null);
        if (allPlaced) {
          const completeFb = getCompleteFeedback(stageId, correctAnswers + 1, totalAttempts + 1);
          setFeedback(completeFb);
          setShowFeedback(true);
          setIsComplete(true);
          endGameLog(completeFb);
        }
      }, 2000);
    } else {
      const newCorrect = [...correctStates];
      newCorrect[dropIndex] = false;
      setCorrectStates(newCorrect);

      const fb = getFeedback(stageId, false, expectedLetter);
      setFeedback(fb);
      setShowFeedback(true);

      setTimeout(() => {
        const resetCorrect = [...newCorrect];
        resetCorrect[dropIndex] = null;
        setCorrectStates(resetCorrect);
        setShowFeedback(false);
      }, 2000);
    }
  };

  const handleRetry = () => {
    resetGame();
    setPlacedLetters(ALPHABETS.map(() => null));
    setCorrectStates(ALPHABETS.map(() => null));
    setIsComplete(false);
    setFeedback('');
    initGame();
  };

  if (!user || !stage) return null;

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-4">
            <span className="text-2xl">{stage.emoji}</span>
            <span className="font-bold text-purple-600">{stage.title}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Drag alphabets to the correct spots!
          </h1>
          <p className="text-gray-500">A, B, C, D, E in order</p>
        </div>

        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="card mb-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">Target</h3>
              <div className="flex justify-center gap-3 flex-wrap">
                {ALPHABETS.map((letter, index) => (
                  <DroppableZone
                    key={index}
                    id={index.toString()}
                    isCorrect={correctStates[index]}
                    placedLetter={placedLetters[index]}
                  />
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">Alphabets</h3>
              <div className="flex justify-center gap-3 flex-wrap">
                {shuffledAlphabets.map((letter) => (
                  <DraggableAlphabet
                    key={letter}
                    id={letter}
                    letter={letter}
                    isPlaced={placedLetters.includes(letter)}
                  />
                ))}
              </div>
            </div>
          </div>

          <DragOverlay>
            {activeLetter ? (
              <div className="alphabet-tile dragging">{activeLetter}</div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {showFeedback && (
          <div className="feedback-box animate-pop mb-6">
            <div className="flex items-start gap-3">
              <div className="text-3xl">{stage.emoji}</div>
              <div>
                <p className="font-bold text-gray-800 mb-1">{stage.title}</p>
                <p className="text-gray-700">{feedback}</p>
              </div>
            </div>
          </div>
        )}

        {isComplete && (
          <div className="text-center space-y-4">
            <button onClick={handleRetry} className="btn-primary">
              Try Again
            </button>
            <button
              onClick={() => router.push('/stages')}
              className="block w-full py-3 text-purple-600 hover:text-purple-800"
            >
              Back to Stages
            </button>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-gray-400">
          Correct: {correctAnswers} / {ALPHABETS.length} | Attempts: {totalAttempts}
        </div>
      </div>
    </main>
  );
}
