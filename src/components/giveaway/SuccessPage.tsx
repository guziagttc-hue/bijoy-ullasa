
import { CheckCircle, Trophy, MessageSquare } from 'lucide-react';

type User = {
    name: string;
}

type SuccessPageProps = {
  user: User;
  couponCode: string;
};

export default function SuccessPage({ user, couponCode }: SuccessPageProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg mx-auto text-center border-t-8 border-bdGreen">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
        <CheckCircle className="text-bdGreen" width="40" height="40" />
      </div>
      <h2 className="text-3xl font-bold text-bdGreen mb-2">Congratulations!</h2>
      <h3 className="text-xl font-semibold text-gray-700 mb-4">{user.name}</h3>
      <p className="text-gray-600 mb-6">
        You have successfully participated in the competition. The results will be announced on February 20th.
      </p>
      <div className="bg-gradient-to-r from-bdGreen to-bdGreenDark text-white p-4 rounded-xl shadow-lg mb-8 transform hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Trophy className="text-yellow-300" width="24" height="24" />
          <span className="font-bold text-lg">Your Coupon Code</span>
        </div>
        <div className="text-2xl font-mono tracking-widest font-bold text-yellow-300">
          {couponCode}
        </div>
        <p className="text-xs text-green-200 mt-1">Take a screenshot of this</p>
      </div>
      <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
        <MessageSquare width="16" height="16" />
        <span>Announce your presence by leaving a comment below 👇</span>
      </div>
    </div>
  );
}
