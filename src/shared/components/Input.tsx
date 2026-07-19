import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & {
  label?: string;
};

export default function Input({ label, className = '', ...props }: Props) {
  return (
    <View className="gap-2">
      {label && (
        <Text className="text-sm font-byekan text-right text-foreground/70">
          {label}
        </Text>
      )}

      <TextInput
        {...props}
        placeholderTextColor="#9CA3AF"
        className={`rounded-xl bg-background px-4 py-3 text-right text-foreground font-byekan ${className}`}
      />
    </View>
  );
}
