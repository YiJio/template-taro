// packages
import Taro from '@tarojs/taro';

export const WeChatUtil = {
	// wx.login only exists inside WeChat, not in the browser build
	isAvailable: process.env.TARO_ENV === 'weapp',
	// a one-time code your SERVER exchanges for the person's openid
	async getLoginCode() {
		const { code } = await Taro.login();
		if (!code) throw new Error('WeChat did not return a login code.');
		return code;
	},
}
