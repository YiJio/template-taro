// pretend sign-in saved on the device. NOT secure: never release with this
// packages
import Taro from '@tarojs/taro';
// types
import type { User } from '@/types';
import type { AuthService } from '../types';

type Saved = { user: User; wechat: boolean; isSignedIn: boolean };

const KEY = 'mock-account';
const read = (): Saved | undefined => Taro.getStorageSync(KEY) || undefined;
const save = (saved: Saved) => {
	Taro.setStorageSync(KEY, saved);
	return saved.user;
};

export const authService: AuthService = {
	async getCurrentUser() {
		const saved = read();
		return saved?.isSignedIn ? saved.user : null;
	},
	async signUp({ email, username }) {
		return save({ user: { id: 'mock', email, displayName: username }, wechat: false, isSignedIn: true });
	},
	async signIn({ email }) {
		return save({ user: { id: 'mock', email, displayName: email.split('@')[0] }, wechat: read()?.wechat ?? false, isSignedIn: true });
	},
	async signInWithWeChat() {
		const saved = read();
		return save({ user: saved?.wechat ? saved.user : { id: 'mock', email: null, displayName: 'WeChat user' }, wechat: true, isSignedIn: true });
	},
	async signOut() {
		const saved = read();
		if (saved) save({ ...saved, isSignedIn: false });
	},
	async deleteAccount() {
		Taro.removeStorageSync(KEY);
		Taro.removeStorageSync('mock-items');
	},
	async listIdentities() {
		return read()?.wechat ? ['wechat'] : [];
	},
	async linkWeChat() {
		save({ ...read()!, wechat: true });
	},
	async unlinkWeChat() {
		if (!read()!.user.email) throw new Error('Add another way to sign in before removing this one.');
		save({ ...read()!, wechat: false });
	},
	async linkPassword({ email }) {
		const saved = read()!;
		return save({ ...saved, user: { ...saved.user, email } });
	},
};
