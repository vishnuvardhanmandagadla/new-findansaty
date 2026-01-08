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
import { Mail, Lock, Home, User, Building2 } from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { colors } from '@/theme/colors';

export default function SignupScreen() {
  const router = useRouter();
  const [userType, setUserType] = useState<'tenant' | 'owner'>('tenant');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);

    if (userType === 'owner') {
      router.replace('/(tabs)/dashboard');
    } else {
      router.replace('/(tabs)/listings');
    }
  };

  const handleGoogleSignup = () => {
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
                Create your account
              </Text>
              <Text className="text-muted-foreground mt-2">
                Join thousands finding their perfect stay
              </Text>
            </Animated.View>

            {/* Form Card */}
            <Animated.View entering={FadeInDown.delay(200)}>
              <Card variant="elevated" className="p-6">
                {/* User Type Tabs */}
                <Tabs value={userType} onValueChange={(v) => setUserType(v as 'tenant' | 'owner')}>
                  <TabsList className="mb-6">
                    <TabsTrigger
                      value="tenant"
                      icon={<User size={16} color={userType === 'tenant' ? colors.foreground : colors.muted.foreground} />}
                    >
                      Looking for PG
                    </TabsTrigger>
                    <TabsTrigger
                      value="owner"
                      icon={<Building2 size={16} color={userType === 'owner' ? colors.foreground : colors.muted.foreground} />}
                    >
                      Property Owner
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                {/* Name */}
                <Input
                  label="Full Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Your full name"
                  autoCapitalize="words"
                  leftIcon={<User size={20} color={colors.muted.foreground} />}
                  containerClassName="mb-5"
                />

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
                <Input
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Create a strong password"
                  isPassword
                  leftIcon={<Lock size={20} color={colors.muted.foreground} />}
                />
                <Text className="text-xs text-muted-foreground mt-1.5">
                  Must be at least 8 characters
                </Text>

                {/* Signup Button */}
                <Button
                  onPress={handleSignup}
                  isLoading={isLoading}
                  className="mt-6"
                >
                  Create account
                </Button>

                {/* Divider */}
                <View className="flex-row items-center my-6">
                  <Separator className="flex-1" />
                  <Text className="text-sm text-muted-foreground mx-4">or</Text>
                  <Separator className="flex-1" />
                </View>

                {/* Google Signup */}
                <Button
                  variant="outline"
                  onPress={handleGoogleSignup}
                  leftIcon={
                    <View className="w-5 h-5 mr-2">
                      <Text className="text-lg">G</Text>
                    </View>
                  }
                >
                  Continue with Google
                </Button>

                {/* Login Link */}
                <View className="flex-row justify-center mt-6">
                  <Text className="text-muted-foreground">
                    Already have an account?{' '}
                  </Text>
                  <Link href="/(auth)/login" asChild>
                    <Pressable>
                      <Text className="text-primary font-medium">Sign in</Text>
                    </Pressable>
                  </Link>
                </View>

                {/* Terms */}
                <Text className="text-xs text-muted-foreground text-center mt-4">
                  By signing up, you agree to our{' '}
                  <Text className="underline">Terms of Service</Text> and{' '}
                  <Text className="underline">Privacy Policy</Text>
                </Text>
              </Card>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
