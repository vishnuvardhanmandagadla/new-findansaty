import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Navigation } from 'lucide-react-native';

import { Button } from './ui/Button';
import { colors } from '@/theme/colors';
import { formatPrice, cn } from '@/lib/utils';
import { type UserLocation } from '@/hooks/useLocation';
import type { Listing } from '@/lib/mockData';

interface PGMapProps {
  listings: Listing[];
  userLocation: UserLocation | null;
  onRequestLocation?: () => void;
  selectedListingId?: string | null;
  onSelectListing?: (listing: Listing | null) => void;
  showUserLocation?: boolean;
  className?: string;
}

export function PGMap({
  listings,
  userLocation,
  onRequestLocation,
  className,
}: PGMapProps) {
  const router = useRouter();

  // Web fallback - show a placeholder with listing cards
  return (
    <View className={cn('flex-1 bg-muted/30 rounded-2xl overflow-hidden', className)}>
      <View className="flex-1 items-center justify-center p-8">
        <View className="w-20 h-20 rounded-full bg-muted items-center justify-center mb-4">
          <MapPin size={40} color={colors.muted.foreground} />
        </View>
        <Text className="text-xl font-semibold text-foreground mb-2">
          Map View
        </Text>
        <Text className="text-muted-foreground text-center mb-6">
          {userLocation
            ? `Showing ${listings.length} PGs near your location`
            : 'Enable location to see nearby PGs on the map'}
        </Text>

        {!userLocation && onRequestLocation && (
          <Button
            onPress={onRequestLocation}
            leftIcon={<Navigation size={18} color="#FFFFFF" />}
          >
            Enable Location
          </Button>
        )}

        {/* Show listing preview cards on web */}
        {listings.length > 0 && (
          <View className="w-full mt-6">
            <View className="flex-row flex-wrap gap-3 justify-center">
              {listings.slice(0, 6).map((listing) => (
                <Pressable
                  key={listing.id}
                  onPress={() => router.push(`/listing/${listing.id}`)}
                  className="bg-white rounded-xl p-3 shadow-sm border border-border w-40"
                >
                  <Text className="font-medium text-foreground" numberOfLines={1}>
                    {listing.name}
                  </Text>
                  <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                    {listing.area}
                  </Text>
                  <Text className="text-primary font-semibold mt-1">
                    {formatPrice(listing.price)}/mo
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  );
}
