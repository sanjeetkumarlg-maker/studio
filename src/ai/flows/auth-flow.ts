
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { cookies } from 'next/headers';

const LoginInputSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type LoginInput = z.infer<typeof LoginInputSchema>;

const LoginOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
});
export type LoginOutput = z.infer<typeof LoginOutputSchema>;

export async function login(input: LoginInput): Promise<LoginOutput> {
  return loginFlow(input);
}

const loginFlow = ai.defineFlow(
  {
    name: 'loginFlow',
    inputSchema: LoginInputSchema,
    outputSchema: LoginOutputSchema,
  },
  async (input) => {
    const isAdmin =
      (input.username === 'sanjeet' && input.password === 'MSE@1234') ||
      (input.username === 'vijay' && input.password === 'AGNI@1234') ||
      (input.username === 'BR' && input.password === 'GEHLOT@1234');

    if (isAdmin) {
      cookies().set('auth_token', 'admin_user', { secure: true, httpOnly: true });
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  }
);


const CreateUserInputSchema = z.object({
  username: z.string(),
  password: z.string(),
});
export type CreateUserInput = z.infer<typeof CreateUserInputSchema>;

const CreateUserOutputSchema = z.object({
    success: z.boolean(),
    message: z.string().optional(),
});
export type CreateUserOutput = z.infer<typeof CreateUserOutputSchema>;

export async function createUser(input: CreateUserInput): Promise<CreateUserOutput> {
    return createUserFlow(input);
}

const createUserFlow = ai.defineFlow(
    {
        name: 'createUserFlow',
        inputSchema: CreateUserInputSchema,
        outputSchema: CreateUserOutputSchema,
    },
    async (input) => {
        // TODO: Implement user creation logic, e.g., save to a database.
        console.log(`Creating user: ${input.username}`);
        return { success: true, message: `User ${input.username} created (simulation).` };
    }
);


const LogoutOutputSchema = z.object({
  success: z.boolean(),
});
export type LogoutOutput = z.infer<typeof LogoutOutputSchema>;

export async function logout(): Promise<LogoutOutput> {
    return logoutFlow();
}

const logoutFlow = ai.defineFlow(
    {
        name: 'logoutFlow',
        outputSchema: LogoutOutputSchema,
    },
    async () => {
        cookies().delete('auth_token');
        return { success: true };
    }
);
