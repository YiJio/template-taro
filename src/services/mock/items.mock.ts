// packages
import Taro from '@tarojs/taro';
// types
import type { Item } from '@/types';
import type { ItemsService } from '../types';

const KEY = 'mock-items';
const read = (): Item[] => Taro.getStorageSync(KEY) || [];
const save = (items: Item[]) => Taro.setStorageSync(KEY, items);

// Create, Read, Update, Delete
export const itemsService: ItemsService = {
	async create(data) {
		const item = { description: '', ...data, id: Date.now().toString(36) };
		save([...read(), item]);
		return item;
	},
	async list() {
		return read();
	},
	async get(id) {
		return read().find((item) => item.id === id) ?? null;
	},
	async update(id, data) {
		save(read().map((item) => (item.id === id ? { ...item, ...data } : item)));
		return read().find((item) => item.id === id)!;
	},
	async remove(id) {
		save(read().filter((item) => item.id !== id));
	},
};
