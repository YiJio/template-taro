// packages
import { Input, Text, View, type InputProps } from '@tarojs/components';
// styles
import './styles.scss';

interface FieldProps {
	label: string;
	value: string;
	onChange: (value: string) => void;
	password?: boolean;
	type?: InputProps['type'];
}

export const Field = ({ label, value, onChange, password = false, type = 'text' }: FieldProps) => (
	<View className='field'>
		<Text className='h-muted'>{label}</Text>
		{/* Taro inputs use onInput and e.detail.value, not onChange and e.target.value */}
		<Input className='field__input' value={value} type={type} password={password} onInput={(e) => onChange(e.detail.value)} />
	</View>
);
