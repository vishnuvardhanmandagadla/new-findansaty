import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mail, Lock, Home } from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { colors } from '@/theme/colors';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    router.replace('/(tabs)/dashboard');
  };

  const handleGoogleLogin = () => {
    // Would implement OAuth
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="px-6 py-8">
            {/* Logo */}
            <Animated.View
              entering={FadeInDown.delay(100)}
              className="items-center mb-8"
            >
              <Pressable onPress={() => router.push('/')}>
                <View className="flex-row items-center">
                  <View className="w-12 h-12 rounded-xl bg-primary items-center justify-center shadow-md">
                    <Home size={24} color="#FFFFFF" />
                  </View>
                  <Text className="font-bold text-2xl ml-3">
                    Find<Text className="text-primary">a</Text>Stay
                  </Text>
                </View>
              </Pressable>
              <Text className="text-2xl font-bold text-foreground mt-6">
                Welcome back
              </Text>
              <Text className="text-muted-foreground mt-2">
                Sign in to your account to continue
              </Text>
            </Animated.View>

            {/* Form Card */}
            <Animated.View entering={FadeInDown.delay(200)}>
              <Card variant="elevated" className="p-6">
                {/* Email */}
                <Input
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={<Mail size={20} color={colors.muted.foreground} />}
                  containerClassName="mb-5"
                />

                {/* Password */}
                <View>
                  <View className="flex-row justify-between items-center mb-1.5">
                    <Text className="text-sm font-medium text-foreground">Password</Text>
                    <Pressable>
                      <Text className="text-sm text-primary">Forgot password?</Text>
                    </Pressable>
                  </View>
                  <Input
                    value={password}
                    onChangeText={setPassword}
                    placeholder="********"
                    isPassword
                    leftIcon={<Lock size={20} color={colors.muted.foreground} />}
                  />
                </View>

                {/* Login Button */}
                <Button
                  onPress={handleLogin}
                  isLoading={isLoading}
                  className="mt-6"
                >
                  Sign in
                </Button>

                {/* Divider */}
                <View className="flex-row items-center my-6">
                  <Separator className="flex-1" />
                  <Text className="text-sm text-muted-foreground mx-4">or</Text>
                  <Separator className="flex-1" />
                </View>

                {/* Google Login */}
                <Button
                  variant="outline"
                  onPress={handleGoogleLogin}
                  leftIcon={
                    <View className="w-5 h-5 mr-2">
                      <Text className="text-lg">G</Text>
                    </View>
                  }
                >
                  Continue with Google
                </Button>

                {/* Sign Up Link */}
                <View className="flex-row justify-center mt-6">
                  <Text className="text-muted-foreground">
                    Don't have an account?{' '}
                  </Text>
                  <Link href="/(auth)/signup" asChild>
                    <Pressable>
                      <Text className="text-primary font-medium">Sign up</Text>
                    </Pressable>
                  </Link>
                </View>
              </Card>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
