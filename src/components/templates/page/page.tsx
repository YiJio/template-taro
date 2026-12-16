// packages
import { View } from '@tarojs/components';
// styles
import './styles.scss';

export const Page = ({ children }: { children: React.ReactNode }) => <View className='page'>{children}</View>;
