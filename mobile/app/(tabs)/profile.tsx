import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  User,
  Settings,
  Bell,
  Heart,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Moon,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { colors } from '@/theme/colors';

export default function ProfileScreen() {
  const router = useRouter();

  // Mock user data - in a real app, this would come from auth state
  const user = {
    name: 'Guest User',
    email: 'guest@example.com',
    isLoggedIn: false,
  };

  const menuItems = [
    {
      icon: Heart,
      label: 'Saved Listings',
      onPress: () => {},
    },
    {
      icon: Bell,
      label: 'Notifications',
      onPress: () => {},
    },
    {
      icon: Settings,
      label: 'Settings',
      onPress: () => {},
    },
    {
      icon: Moon,
      label: 'Dark Mode',
      onPress: () => {},
      showToggle: true,
    },
    {
      icon: Shield,
      label: 'Privacy & Security',
      onPress: () => {},
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <Text className="text-2xl font-bold text-foreground">Profile</Text>
        </View>

        {/* User Card */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-4 mb-6">
          <Card className="p-6">
            {user.isLoggedIn ? (
              <View className="flex-row items-center">
                <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center">
                  <Text className="text-2xl font-bold text-primary">
                    {user.name.charAt(0)}
                  </Text>
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-lg font-semibold text-foreground">
                    {user.name}
                  </Text>
                  <Text className="text-muted-foreground">{user.email}</Text>
                </View>
                <Pressable className="w-10 h-10 rounded-full bg-muted items-center justify-center">
                  <Settings size={20} color={colors.foreground} />
                </Pressable>
              </View>
            ) : (
              <View className="items-center py-4">
                <View className="w-20 h-20 rounded-full bg-muted items-center justify-center mb-4">
                  <User size={40} color={colors.muted.foreground} />
                </View>
                <Text className="text-lg font-semibold text-foreground mb-1">
                  Welcome to FindaStay
                </Text>
                <Text className="text-muted-foreground text-center mb-6">
                  Sign in to save listings, manage your properties, and more.
                </Text>
                <View className="flex-row gap-3 w-full">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onPress={() => router.push('/(auth)/login')}
                  >
                    Log in
                  </Button>
                  <Button
                    className="flex-1"
                    onPress={() => router.push('/(auth)/signup')}
                  >
                    Sign up
                  </Button>
                </View>
              </View>
            )}
          </Card>
        </Animated.View>

        {/* Menu Items */}
        <Animated.View entering={FadeInDown.delay(200)} className="px-4">
          <Card>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                className={`flex-row items-center px-4 py-4 ${
                  index < menuItems.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <View className="w-10 h-10 rounded-xl bg-muted items-center justify-center">
                  <item.icon size={20} color={colors.foreground} />
                </View>
                <Text className="flex-1 ml-4 text-foreground font-medium">
                  {item.label}
                </Text>
                {item.showToggle ? (
                  <View className="w-12 h-7 rounded-full bg-muted items-end justify-center px-1">
                    <View className="w-5 h-5 rounded-full bg-white shadow-sm" />
                  </View>
                ) : (
                  <ChevronRight size={20} color={colors.muted.foreground} />
                )}
              </Pressable>
            ))}
          </Card>
        </Animated.View>

        {/* Logout Button (if logged in) */}
        {user.isLoggedIn && (
          <Animated.View entering={FadeInDown.delay(300)} className="px-4 mt-6">
            <Button
              variant="outline"
              className="border-destructive"
              leftIcon={<LogOut size={18} color={colors.destructive.DEFAULT} />}
            >
              <Text className="text-destructive font-medium">Log out</Text>
            </Button>
          </Animated.View>
        )}

        {/* App Info */}
        <Animated.View entering={FadeInDown.delay(400)} className="px-4 mt-8">
          <View className="items-center">
            <Text className="text-xs text-muted-foreground">FindaStay v1.0.0</Text>
            <Text className="text-xs text-muted-foreground mt-1">
              Made with love in India
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
