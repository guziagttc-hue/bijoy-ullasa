
'use client';

import { useState, useMemo, useCallback } from 'react';
import HomePage from './HomePage';
import RegistrationForm from './RegistrationForm';
import ShareChallenge from './ShareChallenge';
import SuccessPage from './SuccessPage';
import SocialProof from './SocialProof';

export type Step = 'home' | 'form' | 'challenge' | 'success';
export type User = { name: string; mobile: string };
export type Comment = { name: string; text: string; time: string };

const toBengaliDigits = (num: number) => {
  return num.toString().replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)]);
};

const initialComments: Comment[] = [
    { name: 'করিম', text: 'জয় বাংলা! অফারটি খুব ভালো লেগেছে।', time: '১০ মিনিট আগে' },
    { name: 'সুমাইয়া', text: 'আমি ১০ জনকে শেয়ার করেছি! আশা করি জিতবো।', time: '২০ মিনিট আগে' },
];

export default function GiveawayClient() {
  const [step, setStep] = useState<Step>('home');
  const [user, setUser] = useState<User | null>(null);
  const [shares, setShares] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [comments, setComments] = useState<Comment[]>(initialComments);

  const handleRegistrationSuccess = (newUser: User) => {
    setUser(newUser);
    setStep('challenge');
  };

  const handleShare = useCallback(() => {
    if (shares < 4) {
      setShares((prev) => prev + 1);
    }
  }, [shares]);
  
  const handleChallengeComplete = useCallback(() => {
    const newCoupon = 'VICTORY' + Math.floor(1000 + Math.random() * 9000);
    setCouponCode(newCoupon);
    setTimeout(() => {
        setStep('success');
    }, 1500)
  }, []);

  const handlePostComment = (text: string) => {
    if (user) {
      const newComment: Comment = { name: user.name, text, time: 'এখনই' };
      setComments([newComment, ...comments]);
    }
  };

  const totalCommentsBengali = useMemo(() => toBengaliDigits(comments.length), [comments]);

  const renderStep = () => {
    switch (step) {
      case 'form':
        return <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />;
      case 'challenge':
        return user && <ShareChallenge user={user} shares={shares} onShare={handleShare} onComplete={handleChallengeComplete} />;
      case 'success':
        return user && <SuccessPage user={user} couponCode={couponCode} />;
      case 'home':
      default:
        return <HomePage onParticipate={() => setStep('form')} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="animate-fade-in">{renderStep()}</div>
      {step !== 'home' && (
        <SocialProof 
            user={user} 
            comments={comments} 
            onPostComment={handlePostComment}
            totalCommentsBengali={totalCommentsBengali}
        />
      )}
    </div>
  );
}
