import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Animated, { SlideInDown } from 'react-native-reanimated';
import {
  MapPin,
  Navigation,
  X,
  Star,
  Users,
  ChevronRight,
} from 'lucide-react-native';

import { Card } from './ui/Card';
import { Badge, getGenderBadgeVariant, getGenderLabel } from './ui/Badge';
import { Button } from './ui/Button';
import { colors } from '@/theme/colors';
import { formatPrice, cn } from '@/lib/utils';
import { formatDistance, type UserLocation } from '@/hooks/useLocation';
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

interface ListingWithDistance extends Listing {
  distance?: number;
}

export function PGMap({
  listings,
  userLocation,
  onRequestLocation,
  selectedListingId,
  onSelectListing,
  showUserLocation = true,
  className,
}: PGMapProps) {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const [selectedListing, setSelectedListing] = useState<ListingWithDistance | null>(null);

  // Calculate initial region based on listings or user location
  const getInitialRegion = () => {
    if (userLocation) {
      return {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    }

    if (listings.length > 0) {
      // Calculate center of all listings
      const avgLat = listings.reduce((sum, l) => sum + l.latitude, 0) / listings.length;
      const avgLng = listings.reduce((sum, l) => sum + l.longitude, 0) / listings.length;
      return {
        latitude: avgLat,
        longitude: avgLng,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };
    }

    // Default to Bangalore
    return {
      latitude: 12.9716,
      longitude: 77.5946,
      latitudeDelta: 0.2,
      longitudeDelta: 0.2,
    };
  };

  // Handle marker press
  const handleMarkerPress = (listing: ListingWithDistance) => {
    setSelectedListing(listing);
    onSelectListing?.(listing);

    // Animate to the marker
    mapRef.current?.animateToRegion({
      latitude: listing.latitude,
      longitude: listing.longitude,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    }, 500);
  };

  // Handle recenter to user location
  const handleRecenter = () => {
    if (userLocation) {
      mapRef.current?.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }, 500);
    } else {
      onRequestLocation?.();
    }
  };

  // Close listing card
  const handleCloseCard = () => {
    setSelectedListing(null);
    onSelectListing?.(null);
  };

  // Navigate to listing
  const handleViewListing = () => {
    if (selectedListing) {
      router.push(`/listing/${selectedListing.id}`);
    }
  };

  return (
    <View className={cn('flex-1', className)}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        initialRegion={getInitialRegion()}
        showsUserLocation={showUserLocation && !!userLocation}
        showsMyLocationButton={false}
        showsCompass={false}
        onPress={() => handleCloseCard()}
      >
        {/* Listing Markers */}
        {listings.map((listing) => (
          <Marker
            key={listing.id}
            coordinate={{
              latitude: listing.latitude,
              longitude: listing.longitude,
            }}
            onPress={() => handleMarkerPress(listing as ListingWithDistance)}
          >
            <View
              className={cn(
                'items-center',
                selectedListingId === listing.id && 'scale-110'
              )}
            >
              <View
                className={cn(
                  'px-2 py-1 rounded-lg shadow-md',
                  selectedListingId === listing.id ? 'bg-primary' : 'bg-white'
                )}
              >
                <Text
                  className={cn(
                    'text-xs font-bold',
                    selectedListingId === listing.id ? 'text-white' : 'text-primary'
                  )}
                >
                  {formatPrice(listing.price)}
                </Text>
              </View>
              <View
                className={cn(
                  'w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent',
                  selectedListingId === listing.id ? 'border-t-primary' : 'border-t-white'
                )}
              />
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Recenter Button */}
      <Pressable
        onPress={handleRecenter}
        className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center"
      >
        <Navigation
          size={24}
          color={userLocation ? colors.primary.DEFAULT : colors.muted.foreground}
        />
      </Pressable>

      {/* Selected Listing Card */}
      {selectedListing && (
        <Animated.View
          entering={SlideInDown.springify()}
          className="absolute bottom-4 left-4 right-4"
        >
          <Card variant="elevated" className="p-4">
            <Pressable
              onPress={handleCloseCard}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-muted items-center justify-center z-10"
            >
              <X size={16} color={colors.muted.foreground} />
            </Pressable>

            <Pressable onPress={handleViewListing}>
              <View className="flex-row">
                {/* Info */}
                <View className="flex-1 pr-4">
                  <Badge
                    variant={getGenderBadgeVariant(selectedListing.genderPreference)}
                    className="self-start mb-2"
                  >
                    <Users size={10} color={colors.gender[selectedListing.genderPreference === 'any' ? 'any' : selectedListing.genderPreference].text} />
                    <Text className="ml-1 text-xs">
                      {getGenderLabel(selectedListing.genderPreference)}
                    </Text>
                  </Badge>

                  <Text className="font-semibold text-foreground text-lg" numberOfLines={1}>
                    {selectedListing.name}
                  </Text>

                  <View className="flex-row items-center mt-1">
                    <MapPin size={12} color={colors.muted.foreground} />
                    <Text className="text-sm text-muted-foreground ml-1" numberOfLines={1}>
                      {selectedListing.area}, {selectedListing.city}
                    </Text>
                  </View>

                  {selectedListing.distance !== undefined && (
                    <View className="flex-row items-center mt-1">
                      <Navigation size={12} color={colors.accent.DEFAULT} />
                      <Text className="text-sm text-accent font-medium ml-1">
                        {formatDistance(selectedListing.distance)} away
                      </Text>
                    </View>
                  )}

                  <View className="flex-row items-center justify-between mt-3">
                    <View>
                      <Text className="text-xl font-bold text-primary">
                        {formatPrice(selectedListing.price)}
                      </Text>
                      <Text className="text-xs text-muted-foreground">/month</Text>
                    </View>
                    <View className="flex-row items-center">
                      <Star size={14} color="#F59E0B" fill="#F59E0B" />
                      <Text className="text-sm font-medium ml-1">
                        {selectedListing.rating}
                      </Text>
                      <Text className="text-xs text-muted-foreground ml-1">
                        ({selectedListing.reviewCount})
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Arrow */}
                <View className="justify-center">
                  <ChevronRight size={24} color={colors.muted.foreground} />
                </View>
              </View>
            </Pressable>
          </Card>
        </Animated.View>
      )}

      {/* Location prompt if no location */}
      {!userLocation && onRequestLocation && (
        <View className="absolute bottom-4 left-4 right-4">
          <Card variant="elevated" className="p-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mr-4">
                <Navigation size={24} color={colors.primary.DEFAULT} />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">
                  Enable Location
                </Text>
                <Text className="text-sm text-muted-foreground">
                  See PGs nearest to you
                </Text>
              </View>
              <Button size="sm" onPress={onRequestLocation}>
                Enable
              </Button>
            </View>
          </Card>
        </View>
      )}
    </View>
  );
}
