import React from 'react';
import { View, Text, Image, Pressable, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { MapPin, Star, Wifi, Wind, UtensilsCrossed, Car, Users } from 'lucide-react-native';
import { Badge, getGenderBadgeVariant, getGenderLabel } from './ui/Badge';
import { Card } from './ui/Card';
import { cn, formatPrice } from '@/lib/utils';
import { colors } from '@/theme/colors';
import type { Listing } from '@/lib/mockData';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ListingCardProps {
  listing: Listing;
  index?: number;
  variant?: 'default' | 'compact';
}

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'AC': Wind,
  'Food': UtensilsCrossed,
  'Parking': Car,
};

export function ListingCard({
  listing,
  index = 0,
  variant = 'default',
}: ListingCardProps) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scale = useSharedValue(1);

  // Calculate card width based on screen size (responsive)
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 10, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 400 });
  };

  const handlePress = () => {
    router.push(`/listing/${listing.id}`);
  };

  if (variant === 'compact') {
    return (
      <AnimatedPressable
        entering={FadeInDown.delay(index * 50).springify()}
        style={animatedStyle}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
      >
        <Card className="flex-row overflow-hidden">
          <Image
            source={{ uri: listing.images[0] }}
            className="w-24 h-24"
            resizeMode="cover"
          />
          <View className="flex-1 p-3 justify-between">
            <View>
              <Text className="font-semibold text-foreground" numberOfLines={1}>
                {listing.name}
              </Text>
              <View className="flex-row items-center mt-1">
                <MapPin size={12} color={colors.muted.foreground} />
                <Text className="text-xs text-muted-foreground ml-1" numberOfLines={1}>
                  {listing.area}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-primary font-bold">
                {formatPrice(listing.price)}/mo
              </Text>
              <View className="flex-row items-center">
                <Star size={12} color="#F59E0B" fill="#F59E0B" />
                <Text className="text-xs ml-1">{listing.rating}</Text>
              </View>
            </View>
          </View>
        </Card>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      entering={FadeInDown.delay(index * 50).springify()}
      style={animatedStyle}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      className="mb-4"
    >
      <Card variant="elevated">
        {/* Image Container */}
        <View className="relative aspect-[4/3]">
          <Image
            source={{ uri: listing.images[0] }}
            className="w-full h-full"
            resizeMode="cover"
          />

          {/* Gender Badge - Top Left */}
          <View className="absolute top-3 left-3">
            <Badge
              variant={getGenderBadgeVariant(listing.genderPreference)}
              icon={<Users size={12} color={colors.gender[listing.genderPreference === 'any' ? 'any' : listing.genderPreference].text} />}
            >
              {getGenderLabel(listing.genderPreference)}
            </Badge>
          </View>

          {/* Low Availability Badge - Top Right */}
          {listing.availableRooms <= 3 && (
            <View className="absolute top-3 right-3">
              <Badge variant="destructive">
                Only {listing.availableRooms} left!
              </Badge>
            </View>
          )}

          {/* Rating Overlay - Bottom */}
          <View className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <View className="flex-row items-center">
              <Star size={16} color="#FBBF24" fill="#FBBF24" />
              <Text className="text-white font-semibold ml-1">
                {listing.rating}
              </Text>
              <Text className="text-white/80 text-sm ml-1">
                ({listing.reviewCount} reviews)
              </Text>
            </View>
          </View>
        </View>

        {/* Content */}
        <View className="p-4">
          {/* Title */}
          <Text className="font-semibold text-lg text-foreground" numberOfLines={1}>
            {listing.name}
          </Text>

          {/* Location */}
          <View className="flex-row items-center mt-1">
            <MapPin size={14} color={colors.muted.foreground} />
            <Text className="text-sm text-muted-foreground ml-1" numberOfLines={1}>
              {listing.area}, {listing.city}
            </Text>
          </View>

          {/* Amenities */}
          <View className="flex-row flex-wrap gap-2 mt-3">
            {listing.amenities.slice(0, 4).map((amenity) => {
              const Icon = amenityIcons[amenity];
              return (
                <View
                  key={amenity}
                  className="flex-row items-center bg-muted/50 px-2 py-1 rounded-md"
                >
                  {Icon && <Icon size={12} color={colors.muted.foreground} />}
                  <Text className="text-xs text-muted-foreground ml-1">
                    {amenity}
                  </Text>
                </View>
              );
            })}
            {listing.amenities.length > 4 && (
              <View className="bg-muted/50 px-2 py-1 rounded-md">
                <Text className="text-xs text-muted-foreground">
                  +{listing.amenities.length - 4} more
                </Text>
              </View>
            )}
          </View>

          {/* Price and Availability */}
          <View className="flex-row items-end justify-between mt-4">
            <View>
              <Text className="text-2xl font-bold text-primary">
                {formatPrice(listing.price)}
              </Text>
              <Text className="text-muted-foreground text-sm">/month</Text>
            </View>
            <Text className="text-sm text-accent font-medium">
              {listing.availableRooms} rooms available
            </Text>
          </View>
        </View>
      </Card>
    </AnimatedPressable>
  );
}
