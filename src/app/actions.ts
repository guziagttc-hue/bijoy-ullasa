
'use server';

import { z } from 'zod';
import { detectAndInvalidateBotSignups } from '@/ai/flows/detect-and-invalidate-bot-signups';

const FormSchema = z.object({
  name: z.string().min(2, { message: 'অনুগ্রহ করে একটি সঠিক নাম লিখুন।' }),
  mobile: z.string().regex(/^[0-9]{11}$/, { message: 'সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।' }),
});

export type RegistrationState = {
  success: boolean;
  message: string | null;
  user?: { name: string; mobile: string };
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
        message: `দুঃখিত, আপনার অংশগ্রহণটি বট হিসাবে সনাক্ত করা হয়েছে। কারণ: ${botDetectionResult.reason}`,
      };
    }

    // In a real app, save the user to a database here.
    return {
      success: true,
      message: 'রেজিস্ট্রেশন সফল!',
      user: { name, mobile },
    };
  } catch (error) {
    console.error('Error during registration:', error);
    return {
      success: false,
      message: 'একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    };
  }
}
