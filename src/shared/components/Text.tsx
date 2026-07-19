import { ReactNode } from 'react';
import { Text as RNText, TextProps } from 'react-native';

type Variant = 'title' | 'subtitle' | 'body' | 'caption' | 'button' | 'label';

interface Props extends TextProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}
const variants = {
  title: 'text-3xl font-byekan text-foreground',
  subtitle: 'text-xl font-byekan text-foreground',
  body: 'text-base font-byekan text-foreground',
  caption: 'text-sm font-byekan text-foreground/60',
  button: 'text-base font-byekan text-white',
  label: 'text-sm font-byekan text-foreground/70',
};

export default function Text({
  children,
  variant = 'body',
  className = '',
  ...props
}: Props) {
  return (
    <RNText {...props} className={`${variants[variant]} ${className}`}>
      {children}
    </RNText>
  );
}
