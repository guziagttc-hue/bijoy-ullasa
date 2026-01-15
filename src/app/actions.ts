'use server';

import { z } from 'zod';
import { detectAndInvalidateBotSignups } from '@/ai/flows/detect-and-invalidate-bot-signups';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { initializeFirebase } from '@/firebase';

const FormSchema = z.object({
  name: z.string().min(2, { message: 'Please enter a valid name.' }),
  mobile: z.string().regex(/^[0-9]{11}$/, { message: 'Please enter a valid 11-digit mobile number.' }),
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
      message: firstError || 'Please fill out the form correctly.',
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
        message: `Sorry, your entry has been detected as a bot. Reason: ${botDetectionResult.reason}`,
      };
    }
    
    // This is a server action, so we can't use the client-side hooks.
    // We need to initialize firebase admin to save the data.
    // For now, we will just return the user data and save it on the client.
    // In a real app, this should be handled by a secure backend.

    return {
      success: true,
      message: 'Registration successful!',
      // We will create the user on the client side after this action succeeds
      user: { name, mobile, uid: '' },
    };
  } catch (error) {
    console.error('Error during registration:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
