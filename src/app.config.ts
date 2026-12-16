// app-wide settings. every page must be listed here, and the first one opens first
export default defineAppConfig({
	pages: ['pages/index/index', 'pages/items/index', 'pages/item/index', 'pages/me/index'],
	window: {
		navigationBarBackgroundColor: '#ffffff',
		navigationBarTitleText: 'PROJECT',
		navigationBarTextStyle: 'black',
		backgroundTextStyle: 'dark',
	},
	// the bar at the bottom. add iconPath / selectedIconPath for icons
	tabBar: {
		color: '#666666',
		selectedColor: '#07c160',
		list: [
			{ pagePath: 'pages/index/index', text: 'Home' },
			{ pagePath: 'pages/items/index', text: 'Items' },
			{ pagePath: 'pages/me/index', text: 'Me' },
		],
	},
});
