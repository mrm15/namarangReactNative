import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

type Props = TouchableOpacityProps & {
  title: string;
  loading?: boolean;
};

export default function Button({
  title,
  loading,
  className = '',
  ...props
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={loading}
      className={`items-center rounded-xl bg-primary py-4 ${
        loading ? 'opacity-60' : ''
      } ${className}`}
      {...props}
    >
      <Text className="font-byekan text-base text-white">
        {loading ? '...' : title}
      </Text>
    </TouchableOpacity>
  );
}
