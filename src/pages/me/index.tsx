// sign in, bind other sign-in methods, delete the account
// packages
import { Text } from '@tarojs/components';
import { useCallback, useEffect, useState } from 'react';
// components
import { Button, Field, Page } from '@/components';
// contexts
import { useUser } from '@/contexts/user.context';
// services
import { authService } from '@/services';
// utils
import { FeedbackUtil } from '@/utils/feedback.util';
import { WeChatUtil } from '@/utils/wechat.util';

export default function MePage() {
	const { user, isLoading, setUser } = useUser();
	// states
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [username, setUsername] = useState('');
	const [isNew, setIsNew] = useState(false);
	const [providers, setProviders] = useState<string[]>([]);

	const loadProviders = useCallback(() => {
		if (user) FeedbackUtil.run(async () => setProviders(await authService.listIdentities()));
	}, [user]);

	useEffect(() => { loadProviders(); }, [loadProviders]);

	const clear = () => {
		setEmail('');
		setPassword('');
		setUsername('');
	};

	if (isLoading) return <Page><Text className='h-muted'>Loading...</Text></Page>;

	if (!user) {
		const submit = () => FeedbackUtil.run(async () => {
			const data = { email: email.trim(), password, username: username.trim() };
			setUser(await (isNew ? authService.signUp(data) : authService.signIn(data)));
			clear();
		});
		const signInWithWeChat = () => FeedbackUtil.run(async () => setUser(await authService.signInWithWeChat(await WeChatUtil.getLoginCode())));

		return (
			<Page>
				{WeChatUtil.isAvailable && <Button title='Sign in with WeChat' onClick={signInWithWeChat} />}
				{isNew && <Field label='Username' value={username} onChange={setUsername} />}
				<Field label='Email' value={email} onChange={setEmail} />
				<Field label='Password (12+ characters)' value={password} onChange={setPassword} password />
				<Button title={isNew ? 'Create account' : 'Sign in with email'} variant='outline' onClick={submit} />
				<Button title={isNew ? 'I already have an account' : 'Create an account'} variant='outline' onClick={() => setIsNew(!isNew)} />
			</Page>
		);
	}

	const hasWeChat = providers.includes('wechat');

	const toggleWeChat = () => FeedbackUtil.run(async () => {
		if (hasWeChat) await authService.unlinkWeChat();
		else await authService.linkWeChat(await WeChatUtil.getLoginCode());
		loadProviders();
	});

	const addPassword = () => FeedbackUtil.run(async () => {
		setUser(await authService.linkPassword({ email: email.trim(), password }));
		clear();
	});

	const signOut = () => FeedbackUtil.run(async () => {
		await authService.signOut();
		setUser(null);
		clear();
	});

	const remove = async () => {
		if (!(await FeedbackUtil.confirm('This permanently deletes your account and data.'))) return;
		await FeedbackUtil.run(async () => {
			await authService.deleteAccount(password);
			setUser(null);
			clear();
		});
	};

	return (
		<Page>
			<Text className='h-title'>{user.displayName ?? user.email}</Text>
			<Text className='h-muted'>Email: {user.email ?? 'none yet'} | WeChat: {hasWeChat ? 'bound' : 'not bound'}</Text>

			{(WeChatUtil.isAvailable || hasWeChat) && <Button title={hasWeChat ? 'Unbind WeChat' : 'Bind WeChat'} variant='outline' onClick={toggleWeChat} />}

			{/* people who started with WeChat can add email sign-in to the same account */}
			{!user.email && (
				<>
					<Field label='Email' value={email} onChange={setEmail} />
					<Field label='New password (12+ characters)' value={password} onChange={setPassword} password />
					<Button title='Add email sign-in' variant='outline' onClick={addPassword} />
				</>
			)}

			<Button title='Sign out' variant='outline' onClick={signOut} />

			{user.email && <Field label='Password (needed to delete)' value={password} onChange={setPassword} password />}
			<Button title='Delete account' variant='danger' onClick={remove} />
		</Page>
	);
}
