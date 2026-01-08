import React from 'react';
import { View, Text, Image } from 'react-native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { MapPin, Navigation, Shield } from 'lucide-react-native';

import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { colors } from '@/theme/colors';

interface LocationPermissionModalProps {
  open: boolean;
  onClose: () => void;
  onAllow: () => void;
  isLoading?: boolean;
}

export function LocationPermissionModal({
  open,
  onClose,
  onAllow,
  isLoading,
}: LocationPermissionModalProps) {
  const features = [
    {
      icon: Navigation,
      title: 'Find Nearby PGs',
      description: 'Discover PGs closest to your current location',
    },
    {
      icon: MapPin,
      title: 'Distance Information',
      description: 'See how far each PG is from you',
    },
    {
      icon: Shield,
      title: 'Privacy Protected',
      description: 'Your location is only used to show nearby listings',
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      showCloseButton={false}
    >
      <View className="items-center pb-4">
        {/* Illustration */}
        <Animated.View
          entering={SlideInUp.springify()}
          className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-6"
        >
          <MapPin size={48} color={colors.primary.DEFAULT} />
        </Animated.View>

        {/* Title */}
        <Text className="text-2xl font-bold text-foreground text-center mb-2">
          Enable Location
        </Text>
        <Text className="text-muted-foreground text-center mb-6">
          Allow FindaStay to access your location to find PGs near you
        </Text>

        {/* Features */}
        <View className="w-full mb-6">
          {features.map((feature, index) => (
            <Animated.View
              key={feature.title}
              entering={FadeIn.delay(index * 100)}
              className="flex-row items-start mb-4"
            >
              <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mr-3">
                <feature.icon size={20} color={colors.primary.DEFAULT} />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">
                  {feature.title}
                </Text>
                <Text className="text-sm text-muted-foreground">
                  {feature.description}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>

        {/* Buttons */}
        <View className="w-full gap-3">
          <Button
            onPress={onAllow}
            isLoading={isLoading}
            leftIcon={<Navigation size={18} color="#FFFFFF" />}
          >
            Allow Location Access
          </Button>
          <Button
            variant="ghost"
            onPress={onClose}
          >
            Maybe Later
          </Button>
        </View>

        {/* Privacy Note */}
        <Text className="text-xs text-muted-foreground text-center mt-4">
          You can change this anytime in your device settings
        </Text>
      </View>
    </Modal>
  );
}
