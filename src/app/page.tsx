'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/stores/gameStore';

export default function Home() {
  const router = useRouter();
  const { setUser } = useGameStore();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setUser({ name: name.trim(), isGuest: false });
      router.push('/stages');
    }
  };

  const handleGuestLogin = () => {
    const guestName = 'Guest_' + Math.random().toString(36).substring(7);
    setUser({ name: guestName, isGuest: true });
    router.push('/stages');
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="card max-w-md w-full text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4 animate-float">🔤</div>
          <h1 className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
            ABC 알파벳 놀이
          </h1>
          <p className="text-gray-500 text-lg">
            재미있게 알파벳을 배워요!
          </p>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="이름을 입력해주세요"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field text-center"
                maxLength={20}
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="비밀번호 (선택사항)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field text-center"
                maxLength={20}
              />
            </div>
            <button
              type="submit"
              disabled={!name.trim()}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              시작하기! 🚀
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className="text-purple-500 hover:text-purple-700 underline text-sm"
            >
              뒤로 가기
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <button
              onClick={() => setIsLogin(true)}
              className="btn-primary w-full"
            >
              이름으로 시작하기 ✨
            </button>
            <button
              onClick={handleGuestLogin}
              className="w-full py-4 px-6 bg-gray-100 hover:bg-gray-200 rounded-2xl text-gray-600 font-bold text-lg transition-all"
            >
              바로 시작하기 (비회원) 🎮
            </button>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <span>🎯 5개 스테이지</span>
            <span>🔤 알파벳 게임</span>
            <span>🤖 AI 피드백</span>
          </div>
        </div>
      </div>
    </main>
  );
}
