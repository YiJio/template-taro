// packages
import { createContext, useContext, useEffect, useState } from 'react';
// services
import { authService } from '@/services';
// types
import type { User } from '@/types';
// utils
import { FeedbackUtil } from '@/utils/feedback.util';

interface UserContextType {
	user: User | null;
	isLoading: boolean;
	setUser: (user: User | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser(): UserContextType {
	const context = useContext(UserContext);
	if (!context) throw new Error('useUser must be used within a UserProvider');
	return context;
}

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
	// states
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		FeedbackUtil.run(async () => setUser(await authService.getCurrentUser())).finally(() => setIsLoading(false));
	}, []);

	return <UserContext.Provider value={{ user, isLoading, setUser }}>{children}</UserContext.Provider>;
};
