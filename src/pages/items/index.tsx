// sample CRUD: replace "item" with your own thing
// packages
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
// components
import { Button, Field, Page } from '@/components';
// contexts
import { useUser } from '@/contexts/user.context';
// hooks
import { useItems } from '@/hooks/use-items';
// utils
import { FeedbackUtil } from '@/utils/feedback.util';
// styles
import './index.scss';

export default function ItemsPage() {
	const { user } = useUser();
	// hooks
	const { items, createItem, removeItem } = useItems(Boolean(user));
	// states
	const [title, setTitle] = useState('');

	// let people look around first: WeChat review rejects apps that force sign-in on open
	if (!user) {
		return (
			<Page>
				<Text className='h-muted'>Sign in to keep a list of items.</Text>
				<Button title='Go to sign in' onClick={() => Taro.switchTab({ url: '/pages/me/index' })} />
			</Page>
		);
	}

	const add = async () => {
		if (!title.trim()) return;
		await createItem({ title: title.trim() });
		setTitle('');
	};

	const remove = async (id: string) => {
		if (await FeedbackUtil.confirm('Delete this item?')) await removeItem(id);
	};

	return (
		<Page>
			<Field label='New item' value={title} onChange={setTitle} />
			<Button title='Add' onClick={add} />
			{!items.length && <Text className='h-muted'>Nothing here yet.</Text>}
			{items.map((item) => (
				<View key={item.id} className='item h-row'>
					<Text className='item__title' onClick={() => Taro.navigateTo({ url: `/pages/item/index?id=${item.id}` })}>{item.title}</Text>
					<Text className='item__delete' onClick={() => remove(item.id)}>Delete</Text>
				</View>
			))}
		</Page>
	);
}
