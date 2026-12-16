// packages
import { Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
// components
import { Button, Page } from '@/components';
// contexts
import { useUser } from '@/contexts/user.context';

export default function IndexPage() {
	const { user } = useUser();

	return (
		<Page>
			<Text className='h-title'>Hello{user ? `, ${user.displayName ?? user.email}` : ''}!</Text>
			<Text className='h-muted'>Start learning in src/pages. Save a file and WeChat DevTools reloads.</Text>
			{/* switchTab for tab pages, navigateTo for all others */}
			<Button title='See my items' onClick={() => Taro.switchTab({ url: '/pages/items/index' })} />
		</Page>
	);
}
