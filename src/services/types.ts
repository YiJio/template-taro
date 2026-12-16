// every provider must implement these, so pages never change when you switch
// types
import type { Credentials, Item, ItemInput, User } from '@/types';

export interface AuthService {
	getCurrentUser(): Promise<User | null>;
	signUp(data: Credentials): Promise<User>;
	signIn(data: Credentials): Promise<User>;
	/** `code` comes from Taro.login() */
	signInWithWeChat(code: string): Promise<User>;
	signOut(): Promise<void>;
	deleteAccount(password: string): Promise<void>;
	// binding: several sign-in methods, one account
	listIdentities(): Promise<string[]>;
	linkWeChat(code: string): Promise<void>;
	unlinkWeChat(): Promise<void>;
	linkPassword(data: Credentials): Promise<User>;
}

export interface ItemsService {
	list(): Promise<Item[]>;
	get(id: string): Promise<Item | null>;
	create(data: ItemInput): Promise<Item>;
	update(id: string, data: Partial<ItemInput>): Promise<Item>;
	remove(id: string): Promise<void>;
}
