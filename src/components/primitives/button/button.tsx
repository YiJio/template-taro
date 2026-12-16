// packages
import { Button as TaroButton } from '@tarojs/components';
// styles
import './styles.scss';

interface ButtonProps {
	title: string;
	onClick: () => void;
	variant?: 'primary' | 'outline' | 'danger';
}

export const Button = ({ title, onClick, variant = 'primary' }: ButtonProps) => (
	<TaroButton className={`button button--${variant}`} onClick={onClick}>{title}</TaroButton>
);
