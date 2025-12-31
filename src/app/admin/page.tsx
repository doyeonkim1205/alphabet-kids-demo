'use client';

import { useGameStore, STAGES } from '@/stores/gameStore';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const router = useRouter();
  const { gameLogs } = useGameStore();

  const totalSessions = gameLogs.length;
  const avgCorrectRate = gameLogs.length > 0
    ? Math.round((gameLogs.reduce((acc, log) => acc + (log.correctCount / log.totalCount), 0) / gameLogs.length) * 100)
    : 0;
  const avgAttempts = gameLogs.length > 0
    ? Math.round(gameLogs.reduce((acc, log) => acc + log.attempts, 0) / gameLogs.length)
    : 0;

  const stageStats = STAGES.map(stage => {
    const stageLogs = gameLogs.filter(log => log.stageId === stage.id);
    return {
      ...stage,
      sessions: stageLogs.length,
      avgCorrect: stageLogs.length > 0
        ? Math.round((stageLogs.reduce((acc, log) => acc + log.correctCount, 0) / stageLogs.length) * 10) / 10
        : 0,
    };
  });

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <button
            onClick={() => router.push('/')}
            className="text-purple-600 hover:text-purple-800"
          >
            Back to Home
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-3xl font-bold text-purple-600">{totalSessions}</div>
            <div className="text-gray-500">Total Sessions</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-3xl font-bold text-green-600">{avgCorrectRate}%</div>
            <div className="text-gray-500">Avg Correct Rate</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="text-4xl mb-2">🔄</div>
            <div className="text-3xl font-bold text-blue-600">{avgAttempts}</div>
            <div className="text-gray-500">Avg Attempts</div>
          </div>
        </div>

        {/* Stage Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-md mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Stage Statistics</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Stage</th>
                  <th className="text-left py-3 px-4">Persona</th>
                  <th className="text-center py-3 px-4">Sessions</th>
                  <th className="text-center py-3 px-4">Avg Correct</th>
                </tr>
              </thead>
              <tbody>
                {stageStats.map((stage) => (
                  <tr key={stage.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <span className="mr-2">{stage.emoji}</span>
                      {stage.name}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{stage.title}</td>
                    <td className="py-3 px-4 text-center">{stage.sessions}</td>
                    <td className="py-3 px-4 text-center">{stage.avgCorrect}/5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Logs */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity Logs</h2>
          {gameLogs.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No activity logs yet. Play some games!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">User</th>
                    <th className="text-left py-3 px-4">Stage</th>
                    <th className="text-center py-3 px-4">Correct</th>
                    <th className="text-center py-3 px-4">Attempts</th>
                    <th className="text-left py-3 px-4">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {[...gameLogs].reverse().slice(0, 20).map((log) => (
                    <tr key={log.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{log.userName}</td>
                      <td className="py-3 px-4">{log.stageName}</td>
                      <td className="py-3 px-4 text-center">{log.correctCount}/{log.totalCount}</td>
                      <td className="py-3 px-4 text-center">{log.attempts}</td>
                      <td className="py-3 px-4 text-gray-500 text-sm">
                        {new Date(log.startTime).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          Note: This demo stores data in memory only. Data will be lost on page refresh.
          <br />
          Production version will use a database for persistent storage.
        </div>
      </div>
    </main>
  );
}
