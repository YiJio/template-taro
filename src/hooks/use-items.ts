// packages
import { useDidShow } from '@tarojs/taro';
import { useCallback, useEffect, useState } from 'react';
// services
import { itemsService } from '@/services';
// types
import type { Item, ItemInput } from '@/types';
// utils
import { FeedbackUtil } from '@/utils/feedback.util';

export function useItems(isSignedIn: boolean) {
	const [items, setItems] = useState<Item[]>([]);

	const reload = useCallback(() => {
		if (!isSignedIn) return setItems([]);
		FeedbackUtil.run(async () => setItems(await itemsService.list()));
	}, [isSignedIn]);

	useEffect(() => { reload(); }, [reload]);
	// useDidShow: runs every time the page comes back into view, e.g. after editing
	useDidShow(reload);

	const createItem = (data: ItemInput) => FeedbackUtil.run(async () => {
		const item = await itemsService.create(data);
		setItems((list) => [...list, item]);
	});

	const removeItem = (id: string) => FeedbackUtil.run(async () => {
		await itemsService.remove(id);
		setItems((list) => list.filter((item) => item.id !== id));
	});

	return { items, createItem, removeItem };
}
