'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import HomePage from './HomePage';
import RegistrationForm from './RegistrationForm';
import ShareChallenge from './ShareChallenge';
import SuccessPage from './SuccessPage';
import SocialProof from './SocialProof';
import { useUser, useAuth, useFirestore, useMemoFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { setDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, doc } from 'firebase/firestore';
import { toBengaliDigits } from '@/lib/utils';
import { useCollection } from '@/firebase';

export type Step = 'home' | 'form' | 'challenge' | 'success';

export type User = { name: string; mobile: string; uid: string };
export type Comment = {
  participantId: string;
  name: string;
  text: string;
  timestamp: string;
};

export default function GiveawayClient() {
  const [step, setStep] = useState<Step>('home');
  const [localUser, setLocalUser] = useState<User | null>(null);
  const [shares, setShares] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  const auth = useAuth();
  const firestore = useFirestore();
  const { user: firebaseUser, isUserLoading } = useUser();

  const user = localUser || (firebaseUser ? { name: firebaseUser.displayName || 'অংশগ্রহণকারী', mobile: '', uid: firebaseUser.uid } : null);

  const commentsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'comments');
  }, [firestore]);

  const { data: comments, isLoading: isLoadingComments } = useCollection<Comment>(commentsCollection);

  const handleRegistrationSuccess = async (newUser: { name: string; mobile: string; }) => {
    if (!auth || !firestore) return;
  
    try {
      // Create anonymous user
      await initiateAnonymousSignIn(auth);
      // The onAuthStateChanged listener in FirebaseProvider will handle the user state update.
      // We will wait for the user to be available before proceeding.
      setLocalUser({ ...newUser, uid: '' }); // Temporarily set local user
      setStep('challenge');
    } catch (error) {
      console.error("Error during anonymous sign in or data save:", error);
    }
  };

  useEffect(() => {
    if (firebaseUser && localUser && !localUser.uid) {
      const fullUser = { ...localUser, uid: firebaseUser.uid };
      setLocalUser(fullUser);

      if (firestore) {
          const participantRef = doc(firestore, 'participants', firebaseUser.uid);
          const participantData = {
            id: firebaseUser.uid,
            name: fullUser.name,
            mobile: fullUser.mobile,
            registrationDate: new Date().toISOString(),
            shareCount: 0,
            couponCode: '',
            invalidated: false,
          };
          setDocumentNonBlocking(participantRef, participantData, { merge: true });
      }
    }
  }, [firebaseUser, localUser, firestore]);

  const handleShare = useCallback(() => {
    if (shares < 4) {
      setShares((prev) => prev + 1);
    }
  }, [shares]);
  
  const handleChallengeComplete = useCallback(() => {
    const newCoupon = 'VICTORY' + Math.floor(1000 + Math.random() * 9000);
    setCouponCode(newCoupon);
    if(user && firestore) {
      const participantRef = doc(firestore, 'participants', user.uid);
      setDocumentNonBlocking(participantRef, { couponCode: newCoupon, shareCount: shares + 1 }, { merge: true });
    }
    setTimeout(() => {
        setStep('success');
    }, 1500)
  }, [user, firestore, shares]);

  const handlePostComment = (text: string) => {
    if (user && firestore) {
      const commentsRef = collection(firestore, 'comments');
      const newComment: Omit<Comment, 'id' | 'timestamp'> & { timestamp: any } = {
        participantId: user.uid,
        name: user.name,
        text,
        timestamp: new Date().toISOString(),
      };
      addDocumentNonBlocking(commentsRef, newComment);
    }
  };
  
  const formattedComments = useMemo(() => {
    return (comments || []).map(c => ({
      ...c,
      time: new Date(c.timestamp).toLocaleTimeString('bn-BD', { hour: 'numeric', minute: 'numeric' })
    })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [comments]);


  const totalCommentsBengali = useMemo(() => toBengaliDigits(comments?.length || 0), [comments]);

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
            comments={formattedComments} 
            onPostComment={handlePostComment}
            totalCommentsBengali={totalCommentsBengali}
        />
      )}
    </div>
  );
}
