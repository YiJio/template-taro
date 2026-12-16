// packages
import Taro, { useRouter } from '@tarojs/taro';
import { useEffect, useState } from 'react';
// components
import { Button, Field, Page } from '@/components';
// services
import { itemsService } from '@/services';
// utils
import { FeedbackUtil } from '@/utils/feedback.util';

export default function ItemPage() {
	// values from the URL: /pages/item/index?id=abc
	const id = useRouter().params.id ?? '';
	// states
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');

	useEffect(() => {
		FeedbackUtil.run(async () => {
			const item = await itemsService.get(id);
			setTitle(item?.title ?? '');
			setDescription(item?.description ?? '');
		});
	}, [id]);

	const save = () => FeedbackUtil.run(async () => {
		if (!title.trim()) return;
		await itemsService.update(id, { title: title.trim(), description });
		await Taro.navigateBack();
	});

	return (
		<Page>
			<Field label='Title' value={title} onChange={setTitle} />
			<Field label='Description' value={description} onChange={setDescription} />
			<Button title='Save' onClick={save} />
		</Page>
	);
}
