'use server';

import { z } from 'zod';
import { detectAndInvalidateBotSignups } from '@/ai/flows/detect-and-invalidate-bot-signups';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { initializeFirebase } from '@/firebase';

const FormSchema = z.object({
  name: z.string().min(2, { message: 'অনুগ্রহ করে একটি বৈধ নাম লিখুন।' }),
  mobile: z.string().regex(/^[0-9]{11}$/, { message: 'অনুগ্রহ করে একটি ১১-সংখ্যার মোবাইল নম্বর লিখুন।' }),
});

export type RegistrationState = {
  success: boolean;
  message: string | null;
  user?: { name: string; mobile: string; uid: string };
};

export async function registerUserAction(
  prevState: RegistrationState,
  formData: FormData
): Promise<RegistrationState> {
  const validatedFields = FormSchema.safeParse({
    name: formData.get('name'),
    mobile: formData.get('mobile'),
  });

  if (!validatedFields.success) {
    const firstError = Object.values(validatedFields.error.flatten().fieldErrors)[0]?.[0];
    return {
      success: false,
      message: firstError || 'অনুগ্রহ করে ফর্মটি সঠিকভাবে পূরণ করুন।',
    };
  }

  const { name, mobile } = validatedFields.data;

  try {
    const botDetectionResult = await detectAndInvalidateBotSignups({
      name,
      mobile,
      shareCount: 0,
      referralLinks: [],
    });

    if (botDetectionResult.isBot) {
      return {
        success: false,
        message: `দুঃখিত, আপনার এন্ট্রি বট হিসাবে সনাক্ত করা হয়েছে। কারণ: ${botDetectionResult.reason}`,
      };
    }
    
    // This is a server action, so we can't use the client-side hooks.
    // We need to initialize firebase admin to save the data.
    // For now, we will just return the user data and save it on the client.
    // In a real app, this should be handled by a secure backend.

    return {
      success: true,
      message: 'রেজিস্ট্রেশন সফল হয়েছে!',
      // We will create the user on the client side after this action succeeds
      user: { name, mobile, uid: '' },
    };
  } catch (error) {
    console.error('Error during registration:', error);
    return {
      success: false,
      message: 'একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    };
  }
}
