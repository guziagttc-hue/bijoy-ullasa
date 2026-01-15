'use client';

import { Medal } from 'lucide-react';
import { toBengaliDigits } from '@/lib/utils';
import { Participant } from '@/components/giveaway/GiveawayClient';

type LeaderboardProps = {
  topParticipants: Participant[];
  isLoading: boolean;
};

const getBadgeColor = (rank: number) => {
  switch (rank) {
    case 1:
      return 'bg-yellow-100 text-yellow-700';
    case 2:
      return 'bg-gray-200 text-gray-700';
    case 3:
      return 'bg-orange-100 text-orange-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};


export default function Leaderboard({ topParticipants, isLoading }: LeaderboardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-lg mx-auto mt-8 h-fit">
      <div className="flex items-center justify-between mb-4 border-b pb-2">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <Medal className="text-yellow-500" width="20" height="20" /> শীর্ষ শেয়ারকারী
        </h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">লাইভ</span>
      </div>
      <div className="space-y-3">
        {isLoading ? (
          <p className="text-center text-sm text-gray-500">লোড হচ্ছে...</p>
        ) : topParticipants && topParticipants.length > 0 ? (
            topParticipants.map((entry, index) => (
            <div key={entry.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm ${getBadgeColor(index + 1)}`}>
                  {toBengaliDigits(index + 1)}
                </div>
                <span className="font-medium text-gray-700">{entry.name}</span>
              </div>
              <div className="text-sm font-bold text-bdGreen">{toBengaliDigits(entry.shareCount)} শেয়ার</div>
            </div>
          ))
        ) : (
          <p className="text-center text-sm text-gray-500">এখনও কোনো ডেটা নেই।</p>
        )}
      </div>
    </div>
  );
}
