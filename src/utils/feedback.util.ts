// packages
import Taro from '@tarojs/taro';

export const FeedbackUtil = {
	// runs an action and shows its error as a toast instead of crashing
	async run(action: () => Promise<unknown>) {
		try {
			await action();
		} catch (error) {
			Taro.showToast({ title: (error as Error).message || 'Something went wrong', icon: 'none' });
		}
	},
	async confirm(content: string) {
		return (await Taro.showModal({ title: 'Are you sure?', content, confirmText: 'Yes', cancelText: 'No' })).confirm;
	},
}
