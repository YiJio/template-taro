// types
import type { User } from '@/types';
import type { AuthService } from '../types';
// client
import { request, RequestError, tokens } from './client';

type Session = { user: User; accessToken: string; refreshToken: string; mfaRequired?: boolean };

const start = async (path: string, body: object) => {
	const session = await request<Session>(path, { method: 'POST', body });
	// add a code page that posts to /auth/totp/verify if you use two-factor
	if (session.mfaRequired) throw new Error('This account needs a two-factor code.');
	tokens.save(session);
	return session.user;
};

export const authService: AuthService = {
	async getCurrentUser() {
		if (!tokens.read()) return null;
		try {
			return (await request<{ user: User }>('/auth/me')).user;
		} catch (error) {
			if (error instanceof RequestError && error.status === 401) return null;
			throw error;
		}
	},
	signUp: (data) => start('/auth/signup', data),
	signIn: ({ email, password }) => start('/auth/signin', { email, password }),
	signInWithWeChat: (code) => start('/auth/wechat/mini', { code }),
	async signOut() {
		await request('/auth/signout', { method: 'POST', body: { refreshToken: tokens.read()?.refreshToken } }).finally(tokens.clear);
	},
	async deleteAccount(password) {
		await request('/auth/me', { method: 'DELETE', body: { password } });
		tokens.clear();
	},
	async listIdentities() {
		return (await request<{ providers: string[] }>('/auth/identities')).providers;
	},
	async linkWeChat(code) {
		await request('/auth/wechat/mini/link', { method: 'POST', body: { code } });
	},
	async unlinkWeChat() {
		await request('/auth/identities/wechat', { method: 'DELETE' });
	},
	async linkPassword({ email, password }) {
		return (await request<{ user: User }>('/auth/password/link', { method: 'POST', body: { email, password } })).user;
	},
};
