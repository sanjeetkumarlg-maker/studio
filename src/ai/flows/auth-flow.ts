'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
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

// In-memory user store. In a real app, use a database.
const users = [
  { username: 'sanjeet', password: 'MSE@1234' },
  { username: 'vijay', password: 'AGNI@1234' },
  { username: 'BR', password: 'GEHLOT@1234' },
];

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
    const user = users.find(
      (u) => u.username === input.username && u.password === input.password
    );

    if (user) {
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
        const authToken = cookies().get('auth_token')?.value;
        if (!authToken || authToken !== 'admin_user') {
            return { success: false, message: 'Unauthorized. Only admins can create users.' };
        }

        if (users.some(u => u.username === input.username)) {
            return { success: false, message: `User ${input.username} already exists.` };
        }
        users.push({ username: input.username, password: input.password });
        console.log('Current users:', users.map(u => u.username));
        return { success: true, message: `User ${input.username} created successfully.` };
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
