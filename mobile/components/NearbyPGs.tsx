import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';
import {
  Navigation,
  MapPin,
  Star,
  ChevronRight,
  AlertCircle,
} from 'lucide-react-native';

import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { ListingCard } from './ListingCard';
import { colors } from '@/theme/colors';
import { formatPrice, cn } from '@/lib/utils';
import {
  calculateDistance,
  formatDistance,
  type UserLocation,
} from '@/hooks/useLocation';
import type { Listing } from '@/lib/mockData';

interface ListingWithDistance extends Listing {
  distance: number;
}

interface NearbyPGsProps {
  listings: Listing[];
  userLocation: UserLocation | null;
  isLoadingLocation: boolean;
  onRequestLocation: () => void;
  maxDistance?: number; // in km
  maxResults?: number;
  variant?: 'horizontal' | 'vertical' | 'compact';
  title?: string;
  showViewAll?: boolean;
  onViewAll?: () => void;
}

export function NearbyPGs({
  listings,
  userLocation,
  isLoadingLocation,
  onRequestLocation,
  maxDistance = 10, // 10km default
  maxResults = 5,
  variant = 'horizontal',
  title = 'Nearby PGs',
  showViewAll = true,
  onViewAll,
}: NearbyPGsProps) {
  const router = useRouter();

  // Calculate distances and sort
  const nearbyListings = useMemo((): ListingWithDistance[] => {
    if (!userLocation) return [];

    const withDistance = listings.map((listing) => ({
      ...listing,
      distance: calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        listing.latitude,
        listing.longitude
      ),
    }));

    // Filter by max distance and sort by distance
    return withDistance
      .filter((l) => l.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, maxResults);
  }, [listings, userLocation, maxDistance, maxResults]);

  // No location - show enable location prompt
  if (!userLocation) {
    return (
      <Animated.View entering={FadeIn} className="px-4">
        <Card className="p-6">
          <View className="items-center">
            <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center mb-4">
              <Navigation size={32} color={colors.primary.DEFAULT} />
            </View>
            <Text className="text-lg font-semibold text-foreground text-center mb-2">
              Find PGs Near You
            </Text>
            <Text className="text-muted-foreground text-center mb-6">
              Enable location to discover PGs closest to your current location
            </Text>
            <Button
              onPress={onRequestLocation}
              isLoading={isLoadingLocation}
              leftIcon={!isLoadingLocation ? <Navigation size={18} color="#FFFFFF" /> : undefined}
            >
              Enable Location
            </Button>
          </View>
        </Card>
      </Animated.View>
    );
  }

  // Loading location
  if (isLoadingLocation) {
    return (
      <View className="px-4 py-8">
        <View className="items-center">
          <ActivityIndicator size="large" color={colors.primary.DEFAULT} />
          <Text className="text-muted-foreground mt-4">
            Finding nearby PGs...
          </Text>
        </View>
      </View>
    );
  }

  // No nearby listings
  if (nearbyListings.length === 0) {
    return (
      <Animated.View entering={FadeIn} className="px-4">
        <Card className="p-6">
          <View className="items-center">
            <View className="w-16 h-16 rounded-full bg-muted items-center justify-center mb-4">
              <AlertCircle size={32} color={colors.muted.foreground} />
            </View>
            <Text className="text-lg font-semibold text-foreground text-center mb-2">
              No PGs Nearby
            </Text>
            <Text className="text-muted-foreground text-center mb-4">
              We couldn't find any PGs within {maxDistance}km of your location.
              Try searching in a different area.
            </Text>
            <Button
              variant="outline"
              onPress={() => router.push('/listings')}
            >
              Browse All PGs
            </Button>
          </View>
        </Card>
      </Animated.View>
    );
  }

  // Compact variant - small horizontal cards
  if (variant === 'compact') {
    return (
      <View>
        <View className="flex-row items-center justify-between px-4 mb-3">
          <View className="flex-row items-center">
            <Navigation size={18} color={colors.primary.DEFAULT} />
            <Text className="font-semibold text-foreground ml-2">{title}</Text>
          </View>
          {showViewAll && (
            <Pressable
              onPress={onViewAll || (() => router.push('/listings'))}
              className="flex-row items-center"
            >
              <Text className="text-sm text-primary mr-1">View all</Text>
              <ChevronRight size={16} color={colors.primary.DEFAULT} />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {nearbyListings.map((listing, index) => (
            <Animated.View
              key={listing.id}
              entering={FadeInRight.delay(index * 50)}
            >
              <Pressable
                onPress={() => router.push(`/listing/${listing.id}`)}
                className="mr-3"
              >
                <Card className="p-3 w-48">
                  <View className="flex-row items-center mb-2">
                    <Navigation size={12} color={colors.accent.DEFAULT} />
                    <Text className="text-xs text-accent font-medium ml-1">
                      {formatDistance(listing.distance)}
                    </Text>
                  </View>
                  <Text className="font-semibold text-foreground" numberOfLines={1}>
                    {listing.name}
                  </Text>
                  <Text className="text-xs text-muted-foreground mt-0.5" numberOfLines={1}>
                    {listing.area}
                  </Text>
                  <View className="flex-row items-center justify-between mt-2">
                    <Text className="text-primary font-bold">
                      {formatPrice(listing.price)}
                    </Text>
                    <View className="flex-row items-center">
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text className="text-xs ml-1">{listing.rating}</Text>
                    </View>
                  </View>
                </Card>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Horizontal variant - scrollable listing cards
  if (variant === 'horizontal') {
    return (
      <View>
        <View className="flex-row items-center justify-between px-4 mb-4">
          <View>
            <View className="flex-row items-center">
              <Navigation size={20} color={colors.primary.DEFAULT} />
              <Text className="text-xl font-bold text-foreground ml-2">{title}</Text>
            </View>
            <Text className="text-muted-foreground text-sm mt-1">
              Based on your current location
            </Text>
          </View>
          {showViewAll && (
            <Pressable
              onPress={onViewAll || (() => router.push('/listings'))}
              className="flex-row items-center"
            >
              <Text className="text-primary font-medium mr-1">View all</Text>
              <ChevronRight size={18} color={colors.primary.DEFAULT} />
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {nearbyListings.map((listing, index) => (
            <Animated.View
              key={listing.id}
              entering={FadeInRight.delay(index * 50)}
              className="mr-4 w-72"
            >
              <Pressable onPress={() => router.push(`/listing/${listing.id}`)}>
                <Card variant="elevated" className="overflow-hidden">
                  {/* Distance Badge */}
                  <View className="absolute top-3 left-3 z-10">
                    <Badge variant="default" className="bg-accent">
                      <Navigation size={10} color="#FFFFFF" />
                      <Text className="text-white text-xs font-medium ml-1">
                        {formatDistance(listing.distance)}
                      </Text>
                    </Badge>
                  </View>

                  {/* Image */}
                  <View className="aspect-[16/10]">
                    <View className="w-full h-full bg-muted" />
                  </View>

                  {/* Content */}
                  <View className="p-4">
                    <Text className="font-semibold text-foreground text-lg" numberOfLines={1}>
                      {listing.name}
                    </Text>
                    <View className="flex-row items-center mt-1">
                      <MapPin size={14} color={colors.muted.foreground} />
                      <Text className="text-sm text-muted-foreground ml-1" numberOfLines={1}>
                        {listing.area}, {listing.city}
                      </Text>
                    </View>
                    <View className="flex-row items-center justify-between mt-3">
                      <Text className="text-xl font-bold text-primary">
                        {formatPrice(listing.price)}
                        <Text className="text-sm text-muted-foreground font-normal">/mo</Text>
                      </Text>
                      <View className="flex-row items-center">
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <Text className="font-medium ml-1">{listing.rating}</Text>
                      </View>
                    </View>
                  </View>
                </Card>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Vertical variant - full listing cards
  return (
    <View className="px-4">
      <View className="flex-row items-center justify-between mb-4">
        <View>
          <View className="flex-row items-center">
            <Navigation size={20} color={colors.primary.DEFAULT} />
            <Text className="text-xl font-bold text-foreground ml-2">{title}</Text>
          </View>
          <Text className="text-muted-foreground text-sm mt-1">
            {nearbyListings.length} PGs within {maxDistance}km
          </Text>
        </View>
        {showViewAll && (
          <Pressable
            onPress={onViewAll || (() => router.push('/listings'))}
            className="flex-row items-center"
          >
            <Text className="text-primary font-medium mr-1">View all</Text>
            <ChevronRight size={18} color={colors.primary.DEFAULT} />
          </Pressable>
        )}
      </View>

      {nearbyListings.map((listing, index) => (
        <Animated.View
          key={listing.id}
          entering={FadeIn.delay(index * 50)}
          className="mb-4"
        >
          <View className="relative">
            {/* Distance overlay */}
            <View className="absolute top-3 left-3 z-10">
              <Badge variant="default" className="bg-accent">
                <Navigation size={10} color="#FFFFFF" />
                <Text className="text-white text-xs font-medium ml-1">
                  {formatDistance(listing.distance)}
                </Text>
              </Badge>
            </View>
            <ListingCard listing={listing} index={index} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}
