
'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  MessageCircle,
  Send,
  Share2,
  Copy,
} from 'lucide-react';

type User = {
    name: string;
    mobile: string;
}

type ShareChallengeProps = {
  user: User;
  shares: number;
  onShare: () => void;
  onComplete: () => void;
};

const TARGET_SHARES = 4;

export default function ShareChallenge({ user, shares, onShare, onComplete }: ShareChallengeProps) {

  const percentage = Math.min((shares / TARGET_SHARES) * 100, 100);

  useEffect(() => {
    if (shares >= TARGET_SHARES) {
      onComplete();
    }
  }, [shares, onComplete]);

  const handleShareClick = (platform: string) => {
    if (shares >= TARGET_SHARES) return;

    const currentUrl = encodeURIComponent(window.location.href);
    const message = encodeURIComponent(`Valentine's 2025! I participated, you should too and win an iPhone! #ValentinesDay`);
    let shareUrl = '';

    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}&quote=${message}`;
            break;
        case 'messenger':
            shareUrl = `fb-messenger://share/?link=${currentUrl}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${message}%20${currentUrl}`;
            break;
        case 'native':
             if (navigator.share) {
                navigator.share({
                    title: 'Valentine\'s 2025',
                    text: decodeURIComponent(message),
                    url: window.location.href
                }).then(() => onShare()).catch(console.error);
            } else {
                alert("Share option is not available on your device. Please copy the link.");
            }
            return;
        case 'copy':
             navigator.clipboard.writeText(`${decodeURIComponent(message)} ${window.location.href}`);
             alert("Link copied! Send it to your friends.");
             onShare();
             return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank');
    }

    setTimeout(() => {
      onShare();
    }, 2000); // Increment share after a delay
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-xl p-5 md:p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">
          Hello, <span className="text-bdGreen">{user.name}</span>! 👋
        </h3>
        <p className="text-gray-600 text-sm mt-1">
          Registration successful! To be the final winner, share with{' '}
          <span className="font-bold text-bdRed">{TARGET_SHARES}</span> friends.
        </p>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-xs font-bold mb-1">
          <span className="text-bdGreen">
            Shares completed: {shares}/{TARGET_SHARES}
          </span>
          <span className="text-gray-500">{percentage.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-bdGreen to-green-400 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-center mt-1 text-gray-400">
          {shares >= TARGET_SHARES
            ? 'Congratulations! You have met the target!'
            : 'Click the share button to fill the counter'}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button onClick={() => handleShareClick('facebook')} className="bg-[#1877f2] hover:bg-blue-700 text-white font-bold py-2 px-3 h-auto rounded-lg flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
          <Facebook width="16" height="16" /> Facebook
        </Button>
        <Button onClick={() => handleShareClick('messenger')} className="bg-[#0084ff] hover:bg-blue-600 text-white font-bold py-2 px-3 h-auto rounded-lg flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
          <MessageCircle width="16" height="16" /> Messenger
        </Button>
        <Button onClick={() => handleShareClick('whatsapp')} className="bg-[#25d366] hover:bg-green-600 text-white font-bold py-2 px-3 h-auto rounded-lg flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
          <Send width="16" height="16" /> WhatsApp
        </Button>
        <Button onClick={() => handleShareClick('native')} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white font-bold py-2 px-3 h-auto rounded-lg flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
          <Share2 width="16" height="16" /> Others
        </Button>
        <Button onClick={() => handleShareClick('copy')} className="col-span-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-3 h-auto rounded-lg flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
          <Copy width="16" height="16" /> Copy Link
        </Button>
      </div>
    </div>
  );
}
