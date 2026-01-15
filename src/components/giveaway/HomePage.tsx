import { Button } from '@/components/ui/button';
import {
  Heart,
  Star,
  Award,
  Gift,
  CircleDollarSign,
  ArrowRight,
} from 'lucide-react';

type HomePageProps = {
  onParticipate: () => void;
};

export default function HomePage({ onParticipate }: HomePageProps) {
  return (
    <div className="w-full max-w-md mx-auto relative z-10">
      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-2 border-white overflow-hidden mb-8 p-6 text-center relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-bdRed to-bdGreen"></div>
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 bg-gray-50 rounded-full border-4 border-bdGreen/10 flex items-center justify-center animate-bounce-slow mx-auto">
            <Heart
              className="text-bdRed drop-shadow-sm"
              width="48"
              height="48"
              fill="currentColor"
            />
          </div>
          <Star
            className="absolute top-0 right-0 text-yellow-400 fill-yellow-400 animate-pulse drop-shadow-sm"
            width="28"
            height="28"
          />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2 leading-tight">
          ১৪ই ফেব্রুয়ারি <br /> <span className="text-bdRed">ভ্যালেন্টাইন'স ২০২৫</span>
        </h2>
        <div className="inline-block bg-bdGreen/10 px-4 py-1.5 rounded-lg mb-4">
          <span className="text-sm font-extrabold text-bdGreenDark uppercase tracking-wider">
            গিভঅ্যাওয়ে ক্যাম্পেইন
          </span>
        </div>
        <p className="text-gray-700 text-base font-bold leading-relaxed">
          ভালোবাসা ছড়িয়ে দিন এবং <br />{' '}
          <span className="text-bdRed underline decoration-2 underline-offset-2">
             জিতে নিন আকর্ষণীয় পুরস্কার!
          </span>
        </p>
      </div>

      <div className="flex items-center justify-center gap-3 mb-5">
        <Award className="text-bdGreenDark" width="24" height="24" />
        <h3 className="font-black text-xl text-gray-800 uppercase tracking-wide">
          আজকের পুরস্কার
        </h3>
      </div>
      <div className="space-y-4 mb-10">
        <div className="bg-white p-5 rounded-2xl shadow-lg border-l-[6px] border-bdRed flex items-center gap-5 transform hover:scale-[1.02] transition-transform">
          <div className="bg-red-50 p-3 rounded-full shrink-0">
            <Gift className="text-bdRed" width="32" height="32" />
          </div>
          <div>
            <div className="text-[10px] font-bold bg-bdRed text-white px-2 py-0.5 rounded w-fit mb-1">
              ১ম পুরস্কার
            </div>
            <h4 className="font-black text-gray-900 text-xl">iPhone 15</h4>
            <p className="text-gray-600 font-bold text-xs mt-0.5">
              মোট ১০ জন বিজয়ী
            </p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-lg border-l-[6px] border-bdGreen flex items-center gap-5 transform hover:scale-[1.02] transition-transform">
          <div className="bg-green-50 p-3 rounded-full shrink-0">
            <CircleDollarSign className="text-bdGreen" width="32" height="32" />
          </div>
          <div>
            <div className="text-[10px] font-bold bg-bdGreen text-white px-2 py-0.5 rounded w-fit mb-1">
              ২য় পুরস্কার
            </div>
            <h4 className="font-black text-gray-900 text-xl">১০,০০০ টাকা</h4>
            <p className="text-gray-600 font-bold text-xs mt-0.5">
              নিশ্চিত ক্যাশ প্রাইজ
            </p>
          </div>
        </div>
      </div>

      <Button
        onClick={onParticipate}
        className="w-full bg-bdRed hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-[0_4px_14px_0_rgba(244,42,65,0.39)] hover:shadow-[0_6px_20px_rgba(244,42,65,0.23)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg border-b-4 border-red-900 cursor-pointer h-auto"
      >
        এখনই অংশগ্রহণ করুন <ArrowRight width="24" height="24" strokeWidth="3" />
      </Button>
    </div>
  );
}
