import { Pressable, Text, View } from 'react-native';
import { Uniwind } from 'uniwind';

export default function HomeScreen() {
  return (
    <View className={'bg-background flex-1'}>
      <Text className="text-foreground">HomeScreen 🚚</Text>

      <Pressable
        onPress={() =>
          Uniwind.setTheme(Uniwind.currentTheme === 'dark' ? 'light' : 'dark')
        }
        className="mt-8 rounded-xl bg-blue-600 px-6 py-3"
      >
        <Text className="font-bold text-white">تغییر تم</Text>
      </Pressable>
    </View>
  );
}
