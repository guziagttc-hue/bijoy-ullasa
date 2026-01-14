
import { Medal } from 'lucide-react';

const leaderboardData = [
  { rank: 1, name: 'রহিম চৌধুরী', shares: 154, color: 'bg-yellow-100 text-yellow-700' },
  { rank: 2, name: 'সাবিনা ইয়াসমিন', shares: 132, color: 'bg-gray-200 text-gray-700' },
  { rank: 3, name: 'তানভীর আহমেদ', shares: 98, color: 'bg-orange-100 text-orange-700' },
];

export default function Leaderboard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-lg mx-auto mt-8 h-fit">
      <div className="flex items-center justify-between mb-4 border-b pb-2">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <Medal className="text-yellow-500" width="20" height="20" /> সর্বোচ্চ শেয়ারকারী
        </h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">LIVE</span>
      </div>
      <div className="space-y-3">
        {leaderboardData.map((entry) => (
          <div key={entry.rank} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm ${entry.color}`}>
                {entry.rank}
              </div>
              <span className="font-medium text-gray-700">{entry.name}</span>
            </div>
            <div className="text-sm font-bold text-bdGreen">{entry.shares} শেয়ার</div>
          </div>
        ))}
      </div>
    </div>
  );
}
