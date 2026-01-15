'use client';

import { useEffect } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { registerUserAction, RegistrationState } from '@/app/actions';

const FormSchema = z.object({
  name: z.string().min(2, { message: 'অনুগ্রহ করে একটি বৈধ নাম লিখুন।' }),
  mobile: z.string().regex(/^[0-9]{11}$/, { message: 'অনুগ্রহ করে একটি ১১-সংখ্যার মোবাইল নম্বর লিখুন।' }),
});

type UserType = { name: string; mobile: string; };

type RegistrationFormProps = {
  onRegistrationSuccess: (user: UserType) => void;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-bdGreen hover:bg-bdGreenDark text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer h-auto">
      {pending ? 'লোড হচ্ছে...' : 'পরবর্তী ধাপ'}
      <ArrowRight width="22" height="22" strokeWidth="3" />
    </Button>
  );
}

export default function RegistrationForm({ onRegistrationSuccess }: RegistrationFormProps) {
  const { toast } = useToast();
  const initialState: RegistrationState = { message: null, success: false };
  const [state, dispatch] = useActionState(registerUserAction, initialState);

  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: { name: '', mobile: '' },
  });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'সফল হয়েছে',
          description: state.message,
        });
        if (state.user) {
          onRegistrationSuccess(state.user);
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'ত্রুটি',
          description: state.message,
        });
      }
    }
  }, [state, onRegistrationSuccess, toast]);
  

  return (
    <div className="w-full max-w-md mx-auto relative z-10 bg-white rounded-3xl shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-2 border-white">
      <div className="bg-gray-50 p-6 text-center border-b border-gray-100 rounded-t-3xl">
        <h2 className="text-2xl font-black text-gray-900 mb-1">অংশগ্রহণ করুন</h2>
        <p className="text-gray-600 text-sm font-medium">
          আইফোন এবং ক্যাশ প্রাইজ জিততে নিচের ফর্মটি পূরণ করুন
        </p>
      </div>
      <div className="p-6 md:p-8 bg-white rounded-b-3xl">
        <form action={dispatch} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">
              আপনার নাম
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" width="20" height="20" />
              <Input type="text" id="name" name="name" required placeholder="আপনার নাম লিখুন" className="w-full pl-10 pr-4 py-3 h-auto bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 font-bold focus:ring-0 focus:border-bdGreen focus:bg-white outline-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="mobile" className="text-sm font-bold text-gray-700 ml-1">
              মোবাইল নম্বর
            </label>
            <div className="relative">
              <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" width="20" height="20" />
              <Input type="tel" id="mobile" name="mobile" required pattern="[0-9]{11}" maxLength={11} placeholder="017xxxxxxxx" className="w-full pl-10 pr-4 py-3 h-auto bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 font-bold focus:ring-0 focus:border-bdGreen focus:bg-white outline-none" />
            </div>
          </div>
          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
