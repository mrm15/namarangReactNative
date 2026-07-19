import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';

import { Button, Input, Text } from '@/shared/components';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-background"
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="flex-grow justify-center px-6"
      >
        {/* Logo */}
        <View className="mb-12 items-center">
          <View className="mb-4 bg-seccess h-20 w-20 items-center justify-center rounded-2xl bg-success">
            <Text className="text-3xl text-white">ن</Text>
          </View>

          <Text variant="title">نمارنگ</Text>

          <Text variant="caption" className="mt-2">
            به حساب خودت وارد شو
          </Text>
        </View>

        {/* Card */}
        <View className="gap-3 rounded-3xl bg-card p-6">
          <Input
            label="ایمیل"
            value={email}
            onChangeText={setEmail}
            placeholder="example@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="رمز عبور"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          <TouchableOpacity activeOpacity={0.8}>
            <Text variant="caption" className="self-start text-primary">
              رمز عبور را فراموش کردی؟
            </Text>
          </TouchableOpacity>

          <Button title="ورود" />

          {/* Divider */}
          <View className="my-2 flex-row items-center">
            <View className="h-px flex-1 bg-foreground/10" />

            <Text variant="caption" className="mx-3">
              یا
            </Text>

            <View className="h-px flex-1 bg-foreground/10" />
          </View>

          {/* Register */}
          <View className="flex-row items-center justify-center">
            <Text variant="caption">حساب نداری؟</Text>

            <TouchableOpacity activeOpacity={0.8}>
              <Text className="mr-1 text-primary">ثبت‌نام کن</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
