// Taro build settings. https://docs.taro.zone/docs/config
// packages
import { defineConfig, type UserConfigExport } from '@tarojs/cli';
import TsconfigPathsPlugin from 'tsconfig-paths-webpack-plugin';
// config
import devConfig from './dev';
import prodConfig from './prod';

export default defineConfig<'webpack5'>(async (merge) => {
	const baseConfig: UserConfigExport<'webpack5'> = {
		projectName: 'project',
		date: '2026-12-16',
		// write styles as if the screen is 750px wide: Taro converts px to rpx
		designWidth: 750,
		deviceRatio: { 640: 2.34 / 2, 750: 1, 375: 2, 828: 1.81 / 2 },
		sourceRoot: 'src',
		// each platform gets its own folder, so builds don't overwrite each other
		outputRoot: `dist/${process.env.TARO_ENV}`,
		framework: 'react',
		compiler: 'webpack5',
		cache: { enable: false },
		mini: {
			postcss: {
				pxtransform: { enable: true, config: {} },
				cssModules: { enable: false, config: { namingPattern: 'module', generateScopedName: '[name]__[local]___[hash:base64:5]' } },
			},
			webpackChain(chain) {
				chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin);
			},
		},
		h5: {
			publicPath: '/',
			staticDirectory: 'static',
			output: { filename: 'js/[name].[hash:8].js', chunkFilename: 'js/[name].[chunkhash:8].js' },
			miniCssExtractPluginOption: { ignoreOrder: true, filename: 'css/[name].[hash].css', chunkFilename: 'css/[name].[chunkhash].css' },
			postcss: {
				autoprefixer: { enable: true, config: {} },
				cssModules: { enable: false, config: { namingPattern: 'module', generateScopedName: '[name]__[local]___[hash:base64:5]' } },
			},
			webpackChain(chain) {
				chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin);
			},
		},
	};

	return merge({}, baseConfig, process.env.NODE_ENV === 'development' ? devConfig : prodConfig);
});
