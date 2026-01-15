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
import { collection, doc, query, orderBy, limit } from 'firebase/firestore';
import { toBengaliDigits } from '@/lib/utils';
import { useCollection, useDoc } from '@/firebase';

export type Step = 'home' | 'form' | 'challenge' | 'success';

export type User = { name: string; mobile: string; uid: string };
export type Comment = {
  participantId: string;
  name: string;
  text: string;
  timestamp: string;
};
export type Participant = {
  id: string;
  name: string;
  mobile: string;
  registrationDate: string;
  shareCount: number;
  couponCode: string;
  invalidated?: boolean;
};

const MOCK_TOP_PARTICIPANTS: Participant[] = [
  { id: '1', name: 'মোঃ আরিফুল ইসলাম', mobile: '', registrationDate: '', shareCount: 838, couponCode: '' },
  { id: '2', name: 'সুরাইয়া আক্তার', mobile: '', registrationDate: '', shareCount: 752, couponCode: '' },
  { id: '3', name: 'খালেদ আহমেদ', mobile: '', registrationDate: '', shareCount: 691, couponCode: '' },
];

const MOCK_COMMENTS: Comment[] = [
    { participantId: '4', name: 'আকাশ', text: 'খুবই সুন্দর একটি আয়োজন।', timestamp: new Date(Date.now() - 1 * 60000).toISOString() },
    { participantId: '5', name: 'নদী', text: 'আমি কি জিততে পারবো?', timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
    { participantId: '6', name: 'সাগর', text: 'অপেক্ষা করছি ফলাফলের জন্য।', timestamp: new Date(Date.now() - 10 * 60000).toISOString() },
];


export default function GiveawayClient() {
  const [step, setStep] = useState<Step>('home');
  const [localUser, setLocalUser] = useState<User | null>(null);
  const [shares, setShares] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  const auth = useAuth();
  const firestore = useFirestore();
  const { user: firebaseUser, isUserLoading } = useUser();

  const participantDocRef = useMemoFirebase(() => {
    if (!firestore || !firebaseUser) return null;
    return doc(firestore, 'participants', firebaseUser.uid);
  }, [firestore, firebaseUser]);

  const { data: participantData, isLoading: isLoadingParticipant } = useDoc<Participant>(participantDocRef);

  const user = localUser || (participantData ? { name: participantData.name, mobile: participantData.mobile, uid: participantData.id } : null) || (firebaseUser ? { name: firebaseUser.displayName || 'অংশগ্রহণকারী', mobile: '', uid: firebaseUser.uid } : null);

  const commentsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'comments');
  }, [firestore]);

  const { data: comments, isLoading: isLoadingComments } = useCollection<Comment>(commentsCollection);
  
  const leaderboardQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'participants'),
      orderBy('shareCount', 'desc'),
      limit(3)
    );
  }, [firestore]);

  const { data: topParticipants, isLoading: isLoadingLeaderboard } = useCollection<Participant>(leaderboardQuery);

  useEffect(() => {
    if (isUserLoading || isLoadingParticipant) return;

    if (participantData) {
      setLocalUser({ name: participantData.name, mobile: participantData.mobile, uid: participantData.id });
      setShares(participantData.shareCount || 0);
      setCouponCode(participantData.couponCode || '');
      
      if (participantData.couponCode) {
        setStep('success');
      } else if (participantData.name) {
        setStep('challenge');
      }
    } else {
      setStep('home');
    }
  }, [participantData, isUserLoading, isLoadingParticipant]);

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
    const newShareCount = shares + 1;
    setShares(newShareCount);
    if(user && firestore) {
      const participantRef = doc(firestore, 'participants', user.uid);
      setDocumentNonBlocking(participantRef, { shareCount: newShareCount }, { merge: true });
    }
  }, [shares, user, firestore]);
  
  const handleChallengeComplete = useCallback(() => {
    const newCoupon = 'VICTORY' + Math.floor(1000 + Math.random() * 9000);
    setCouponCode(newCoupon);
    if(user && firestore) {
      const participantRef = doc(firestore, 'participants', user.uid);
      setDocumentNonBlocking(participantRef, { couponCode: newCoupon }, { merge: true });
    }
    setTimeout(() => {
        setStep('success');
    }, 1500)
  }, [user, firestore]);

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
  
  const allComments = useMemo(() => {
    const combined = [...MOCK_COMMENTS, ...(comments || [])];
    const uniqueComments = Array.from(new Map(combined.map(c => [c.participantId + c.timestamp, c])).values());
    return uniqueComments;
  }, [comments]);


  const formattedComments = useMemo(() => {
    return (allComments).map(c => ({
      ...c,
      time: new Date(c.timestamp).toLocaleTimeString('bn-BD', { hour: 'numeric', minute: 'numeric' })
    })).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [allComments]);
  
  const displayTopParticipants = useMemo(() => {
    if (topParticipants && topParticipants.length > 0) {
      return topParticipants;
    }
    return MOCK_TOP_PARTICIPANTS;
  }, [topParticipants]);


  const totalCommentsBengali = useMemo(() => toBengaliDigits(1256), []);

  const renderStep = () => {
    if (isUserLoading || isLoadingParticipant) {
      return <div className="text-center p-10">লোড হচ্ছে...</div>;
    }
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
            topParticipants={displayTopParticipants}
            isLoadingLeaderboard={isLoadingLeaderboard}
        />
      )}
    </div>
  );
}

    