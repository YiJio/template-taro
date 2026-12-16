// talks to template-node / template-nest. Mini Programs have no cookies, so
// tokens are returned in the body and kept in storage
// packages
import Taro from '@tarojs/taro';

const API_URL = process.env.TARO_APP_API_URL;

type Tokens = { accessToken: string; refreshToken: string };
// no PATCH: wx.request does not support it
type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Options = { method?: Method; body?: object };

export const tokens = {
	read: (): Tokens | undefined => Taro.getStorageSync('tokens') || undefined,
	save: ({ accessToken, refreshToken }: Tokens) => Taro.setStorageSync('tokens', { accessToken, refreshToken }),
	clear: () => Taro.removeStorageSync('tokens'),
};

export class RequestError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

const send = (path: string, { method = 'GET', body }: Options = {}) => {
	const current = tokens.read();
	return Taro.request({
		url: `${API_URL}${path}`,
		method,
		data: body,
		header: {
			'x-token-transport': 'body',
			'content-type': 'application/json',
			...(current ? { authorization: `Bearer ${current.accessToken}` } : {}),
		},
	});
};

let refreshing: Promise<boolean> | null = null;

const refresh = async () => {
	const current = tokens.read();
	if (!current) return false;
	const response = await send('/auth/refresh', { method: 'POST', body: { refreshToken: current.refreshToken } });
	if (response.statusCode === 200) tokens.save(response.data);
	else tokens.clear();
	return response.statusCode === 200;
};

export async function request<T>(path: string, options?: Options): Promise<T> {
	let response = await send(path, options);

	// access token expired: refresh once (shared by parallel requests), then retry
	if (response.statusCode === 401 && !path.startsWith('/auth/sign') && path !== '/auth/wechat/mini') {
		refreshing ??= refresh().finally(() => { refreshing = null; });
		if (await refreshing) response = await send(path, options);
	}

	// Taro.request only fails on network errors, so check the status ourselves
	if (response.statusCode >= 400) throw new RequestError(response.statusCode, response.data?.error || 'Request failed.');
	return response.data as T;
}
