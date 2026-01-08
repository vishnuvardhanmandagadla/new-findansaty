import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home } from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { colors } from '@/theme/colors';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background items-center justify-center px-8">
      <View className="w-24 h-24 rounded-full bg-muted items-center justify-center mb-6">
        <Text className="text-5xl">404</Text>
      </View>
      <Text className="text-2xl font-bold text-foreground mb-2 text-center">
        Page not found
      </Text>
      <Text className="text-muted-foreground text-center mb-8">
        The page you're looking for doesn't exist or has been moved.
      </Text>
      <Button
        onPress={() => router.replace('/')}
        leftIcon={<Home size={18} color="#FFFFFF" />}
      >
        Go to Home
      </Button>
    </SafeAreaView>
  );
}
