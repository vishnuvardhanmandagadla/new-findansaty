import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import {
  Search,
  MapPin,
  Shield,
  Star,
  ArrowRight,
  Wifi,
  UtensilsCrossed,
  Car,
  Building2,
  Home as HomeIcon,
  Navigation,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ListingCard } from '@/components/ListingCard';
import { NearbyPGs } from '@/components/NearbyPGs';
import { LocationPermissionModal } from '@/components/LocationPermissionModal';
import { useLocation } from '@/hooks/useLocation';
import { mockListings, cities } from '@/lib/mockData';
import { colors } from '@/theme/colors';
import { cn } from '@/lib/utils';

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);

  // Location hook
  const {
    location,
    isLoading: isLoadingLocation,
    permissionStatus,
    requestPermission,
    getCurrentLocation,
  } = useLocation();

  // Responsive breakpoints
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  const featuredListings = mockListings.slice(0, isDesktop ? 3 : isTablet ? 2 : 3);

  // Show location permission modal on first visit
  useEffect(() => {
    // Only show on mobile platforms and if permission not yet determined
    if (Platform.OS !== 'web' && permissionStatus === null) {
      // Delay to let the UI render first
      const timer = setTimeout(() => {
        if (!location) {
          setShowLocationModal(true);
        }
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [permissionStatus, location]);

  // Handle location permission request
  const handleRequestLocation = async () => {
    setShowLocationModal(false);
    const granted = await requestPermission();
    if (granted) {
      await getCurrentLocation();
    }
  };

  const features = [
    {
      icon: Search,
      title: 'Smart Search',
      description: 'Find PGs by location, price, and amenities.',
    },
    {
      icon: Shield,
      title: 'Verified Listings',
      description: 'All listings verified for authenticity.',
    },
    {
      icon: Navigation,
      title: 'Location Based',
      description: 'Discover stays near your workplace.',
    },
    {
      icon: Star,
      title: 'Trusted Reviews',
      description: 'Read genuine reviews from tenants.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Verified PGs' },
    { value: '50+', label: 'Cities' },
    { value: '1M+', label: 'Happy Tenants' },
    { value: '4.8', label: 'Rating' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Hero Section */}
        <View className="px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 md:pt-8 pb-8">
          {/* Logo Header */}
          <Animated.View
            entering={FadeInDown.delay(100)}
            className="flex-row items-center justify-between mb-6"
          >
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-primary items-center justify-center shadow-md mr-3">
                <HomeIcon size={20} color="#FFFFFF" />
              </View>
              <Text className="font-bold text-xl">
                Find<Text className="text-primary">a</Text>Stay
              </Text>
            </View>

            {/* Location Status Indicator */}
            {location && (
              <Pressable
                onPress={() => router.push('/listings')}
                className="flex-row items-center bg-accent/10 px-3 py-1.5 rounded-full"
              >
                <Navigation size={14} color={colors.accent.DEFAULT} />
                <Text className="text-accent text-xs font-medium ml-1">
                  Location on
                </Text>
              </Pressable>
            )}
          </Animated.View>

          {/* Badge */}
          <Animated.View
            entering={FadeInDown.delay(200)}
            className="flex-row items-center bg-primary/10 self-start px-3 py-1.5 rounded-full mb-4"
          >
            <Building2 size={14} color={colors.primary.DEFAULT} />
            <Text className="text-primary text-xs font-medium ml-1.5">
              #1 PG & Hostel Finder in India
            </Text>
          </Animated.View>

          {/* Main Heading */}
          <Animated.View entering={FadeInDown.delay(300)}>
            <Text className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Find Your Perfect
            </Text>
            <Text className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary italic">
              Stay Away From Home
            </Text>
          </Animated.View>

          {/* Subtitle */}
          <Animated.Text
            entering={FadeInDown.delay(400)}
            className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed"
          >
            Discover comfortable, affordable PGs and hostels for students and professionals.
          </Animated.Text>

          {/* Search Box */}
          <Animated.View
            entering={FadeInDown.delay(500)}
            className="mt-6"
          >
            <Card variant="elevated" className="p-4">
              <View className={cn('gap-3', isTablet && 'flex-row')}>
                {/* Search Input */}
                <View className={cn('flex-1 flex-row items-center bg-muted/30 rounded-xl px-4 h-14')}>
                  <MapPin size={20} color={colors.muted.foreground} />
                  <TextInput
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search area or landmark..."
                    placeholderTextColor={colors.muted.foreground}
                    className="flex-1 ml-3 text-base text-foreground"
                  />
                </View>

                {/* City Selector */}
                <Pressable
                  onPress={() => {
                    // Would open a modal/picker
                  }}
                  className={cn(
                    'flex-row items-center justify-between bg-muted/30 rounded-xl px-4 h-14',
                    isTablet ? 'w-40' : 'w-full'
                  )}
                >
                  <Text className={selectedCity ? 'text-foreground' : 'text-muted-foreground'}>
                    {selectedCity || 'Select City'}
                  </Text>
                </Pressable>

                {/* Search Button */}
                <Button
                  onPress={() => router.push('/listings')}
                  className={cn('h-14', !isTablet && 'mt-2')}
                  leftIcon={<Search size={20} color="#FFFFFF" />}
                >
                  Search
                </Button>
              </View>

              {/* Quick Actions */}
              <View className="flex-row flex-wrap gap-4 mt-4">
                <View className="flex-row items-center">
                  <Wifi size={14} color={colors.muted.foreground} />
                  <Text className="text-xs text-muted-foreground ml-1">Wi-Fi</Text>
                </View>
                <View className="flex-row items-center">
                  <UtensilsCrossed size={14} color={colors.muted.foreground} />
                  <Text className="text-xs text-muted-foreground ml-1">Food</Text>
                </View>
                <View className="flex-row items-center">
                  <Car size={14} color={colors.muted.foreground} />
                  <Text className="text-xs text-muted-foreground ml-1">Parking</Text>
                </View>
                {!location && (
                  <Pressable
                    onPress={() => setShowLocationModal(true)}
                    className="flex-row items-center"
                  >
                    <Navigation size={14} color={colors.primary.DEFAULT} />
                    <Text className="text-xs text-primary font-medium ml-1">
                      Enable location
                    </Text>
                  </Pressable>
                )}
                <Text className="text-xs text-primary font-medium">& 10+ more</Text>
              </View>
            </Card>
          </Animated.View>
        </View>

        {/* Nearby PGs Section - Shows when location is available */}
        <View className="py-6">
          <NearbyPGs
            listings={mockListings}
            userLocation={location}
            isLoadingLocation={isLoadingLocation}
            onRequestLocation={() => setShowLocationModal(true)}
            variant="compact"
            title="Nearby PGs"
            maxDistance={15}
            maxResults={6}
          />
        </View>

        {/* Stats Section */}
        <View className="px-4 sm:px-6 lg:px-8 py-6 bg-white border-y border-border/50">
          <View className={cn('flex-row flex-wrap', isDesktop ? 'justify-around' : 'justify-between')}>
            {stats.map((stat, index) => (
              <Animated.View
                key={stat.label}
                entering={FadeInUp.delay(100 * index)}
                className={cn('items-center', !isDesktop && 'w-1/2 mb-4')}
              >
                <Text className="text-2xl sm:text-3xl font-bold text-primary">
                  {stat.value}
                </Text>
                <Text className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {stat.label}
                </Text>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Features Section */}
        <View className="px-4 sm:px-6 lg:px-8 py-8">
          <Animated.View entering={FadeIn.delay(200)} className="mb-6">
            <Text className="text-2xl sm:text-3xl font-bold text-foreground">
              Why Choose <Text className="text-primary">FindaStay</Text>?
            </Text>
            <Text className="text-muted-foreground mt-2">
              Simple, safe, and stress-free accommodation search.
            </Text>
          </Animated.View>

          <View className={cn('flex-row flex-wrap', isTablet ? '-mx-2' : '')}>
            {features.map((feature, index) => (
              <Animated.View
                key={feature.title}
                entering={FadeInUp.delay(100 * index)}
                className={cn(
                  'mb-4',
                  isDesktop ? 'w-1/4 px-2' : isTablet ? 'w-1/2 px-2' : 'w-full'
                )}
              >
                <Card className="p-5 h-full">
                  <View className="w-12 h-12 rounded-xl bg-primary items-center justify-center mb-4 shadow-md">
                    <feature.icon size={24} color="#FFFFFF" />
                  </View>
                  <Text className="font-semibold text-lg text-foreground mb-2">
                    {feature.title}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {feature.description}
                  </Text>
                </Card>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Featured Listings */}
        <View className="px-4 sm:px-6 lg:px-8 py-8 bg-muted/30">
          <Animated.View
            entering={FadeIn.delay(200)}
            className="flex-row items-center justify-between mb-6"
          >
            <View>
              <Text className="text-2xl sm:text-3xl font-bold text-foreground">
                Featured <Text className="text-primary">Stays</Text>
              </Text>
              <Text className="text-muted-foreground mt-1">
                Top-rated PGs handpicked for you
              </Text>
            </View>
            {isTablet && (
              <Pressable
                onPress={() => router.push('/listings')}
                className="flex-row items-center"
              >
                <Text className="text-primary font-medium mr-1">View all</Text>
                <ArrowRight size={16} color={colors.primary.DEFAULT} />
              </Pressable>
            )}
          </Animated.View>

          <View className={cn('flex-row flex-wrap', isTablet ? '-mx-2' : '')}>
            {featuredListings.map((listing, index) => (
              <View
                key={listing.id}
                className={cn(
                  isDesktop ? 'w-1/3 px-2' : isTablet ? 'w-1/2 px-2' : 'w-full'
                )}
              >
                <ListingCard listing={listing} index={index} />
              </View>
            ))}
          </View>

          {!isTablet && (
            <Button
              variant="outline"
              onPress={() => router.push('/listings')}
              className="mt-4 w-full"
              rightIcon={<ArrowRight size={16} color={colors.foreground} />}
            >
              View all listings
            </Button>
          )}
        </View>

        {/* CTA Section */}
        <View className="px-4 sm:px-6 lg:px-8 py-12 bg-foreground">
          <Animated.View entering={FadeIn.delay(200)} className="items-center">
            <Text className="text-2xl sm:text-3xl font-bold text-background text-center">
              Own a PG or Hostel?
            </Text>
            <Text className="text-background/70 text-center mt-3 max-w-md">
              List your property on FindaStay and reach thousands of students and professionals.
            </Text>
            <Button
              variant="secondary"
              onPress={() => router.push('/(auth)/signup')}
              className="mt-6"
              rightIcon={<ArrowRight size={16} color={colors.secondary.foreground} />}
            >
              List Your Property
            </Button>
          </Animated.View>
        </View>

        {/* Footer */}
        <View className="px-4 sm:px-6 lg:px-8 py-6 border-t border-border">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-8 h-8 rounded-lg bg-primary items-center justify-center">
                <Building2 size={16} color="#FFFFFF" />
              </View>
              <Text className="font-bold text-lg ml-2">FindaStay</Text>
            </View>
            <Text className="text-xs text-muted-foreground">
              2024 FindaStay. All rights reserved.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Location Permission Modal */}
      <LocationPermissionModal
        open={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        onAllow={handleRequestLocation}
        isLoading={isLoadingLocation}
      />
    </SafeAreaView>
  );
}
