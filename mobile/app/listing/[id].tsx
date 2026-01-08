import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Linking,
  useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, SlideInRight } from 'react-native-reanimated';
import {
  ArrowLeft,
  MapPin,
  Star,
  Phone,
  Mail,
  Share2,
  Heart,
  Wifi,
  Wind,
  UtensilsCrossed,
  Car,
  Dumbbell,
  Shield,
  Zap,
  Tv,
  BookOpen,
  Waves,
  Users,
  CheckCircle2,
  Calendar,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Badge, getGenderBadgeVariant, getGenderLabel } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { mockListings } from '@/lib/mockData';
import { colors } from '@/theme/colors';
import { formatPrice, cn } from '@/lib/utils';

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'AC': Wind,
  'Food': UtensilsCrossed,
  'Parking': Car,
  'Gym': Dumbbell,
  'Security': Shield,
  'CCTV': Shield,
  'Power Backup': Zap,
  'TV Room': Tv,
  'Study Room': BookOpen,
  'Swimming Pool': Waves,
  'Laundry': Waves,
  'Washing Machine': Waves,
};

export default function ListingDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  const listing = mockListings.find((l) => l.id === id);

  if (!listing) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-xl font-semibold mb-4">Listing not found</Text>
        <Button onPress={() => router.back()}>Go Back</Button>
      </SafeAreaView>
    );
  }

  const handleCall = () => {
    Linking.openURL(`tel:${listing.ownerPhone.replace(/\s/g, '')}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${listing.ownerEmail}`);
  };

  const handleShare = async () => {
    // In a real app, would use Share API
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3">
          <Pressable
            onPress={() => router.back()}
            className="flex-row items-center"
          >
            <ArrowLeft size={24} color={colors.foreground} />
            <Text className="ml-2 text-foreground font-medium">Back</Text>
          </Pressable>
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 rounded-full bg-white border border-border items-center justify-center"
            >
              <Heart
                size={20}
                color={isFavorite ? '#EF4444' : colors.foreground}
                fill={isFavorite ? '#EF4444' : 'transparent'}
              />
            </Pressable>
            <Pressable
              onPress={handleShare}
              className="w-10 h-10 rounded-full bg-white border border-border items-center justify-center"
            >
              <Share2 size={20} color={colors.foreground} />
            </Pressable>
          </View>
        </View>

        {/* Content */}
        <View className={cn('px-4', isDesktop && 'flex-row max-w-7xl mx-auto')}>
          {/* Left Column - Images */}
          <View className={cn(isDesktop && 'flex-1 pr-4')}>
            {/* Main Image */}
            <Animated.View entering={FadeIn}>
              <View className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  source={{ uri: listing.images[activeImageIndex] }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
            </Animated.View>

            {/* Thumbnail Gallery */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mt-3"
            >
              <View className="flex-row gap-3">
                {listing.images.map((image, index) => (
                  <Pressable
                    key={index}
                    onPress={() => setActiveImageIndex(index)}
                    className={cn(
                      'w-20 h-16 rounded-xl overflow-hidden border-2',
                      activeImageIndex === index
                        ? 'border-primary'
                        : 'border-transparent opacity-70'
                    )}
                  >
                    <Image
                      source={{ uri: image }}
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Right Column - Details */}
          <View className={cn('mt-6', isDesktop && 'flex-1 pl-4 mt-0')}>
            {/* Header Info */}
            <Animated.View entering={FadeInDown.delay(100)}>
              <View className="flex-row items-start justify-between mb-3">
                <Badge variant={getGenderBadgeVariant(listing.genderPreference)}>
                  <Users size={12} color={colors.gender[listing.genderPreference === 'any' ? 'any' : listing.genderPreference].text} />
                  <Text className="ml-1">{getGenderLabel(listing.genderPreference)}</Text>
                </Badge>
                <View className="flex-row items-center bg-primary/10 px-3 py-1.5 rounded-full">
                  <Star size={16} color={colors.primary.DEFAULT} fill={colors.primary.DEFAULT} />
                  <Text className="text-primary font-semibold ml-1">{listing.rating}</Text>
                  <Text className="text-primary text-sm ml-1">({listing.reviewCount})</Text>
                </View>
              </View>

              <Text className="text-2xl font-bold text-foreground mb-2">
                {listing.name}
              </Text>

              <View className="flex-row items-center">
                <MapPin size={16} color={colors.muted.foreground} />
                <Text className="text-muted-foreground ml-1 flex-1">
                  {listing.address}
                </Text>
              </View>
              <Text className="text-muted-foreground text-sm mt-1">
                {listing.area}, {listing.city}
              </Text>
            </Animated.View>

            {/* Price Card */}
            <Animated.View entering={FadeInDown.delay(200)} className="mt-6">
              <Card className="bg-gradient-to-br from-primary/5 to-accent/5 p-6">
                <View className="flex-row items-end">
                  <Text className="text-4xl font-bold text-primary">
                    {formatPrice(listing.price)}
                  </Text>
                  <Text className="text-lg text-muted-foreground ml-1">/month</Text>
                </View>
                <View className="flex-row items-center mt-2">
                  <CheckCircle2 size={16} color={colors.accent.DEFAULT} />
                  <Text className="text-accent font-medium ml-2">
                    {listing.availableRooms} rooms available
                  </Text>
                </View>
              </Card>
            </Animated.View>

            {/* Description */}
            <Animated.View entering={FadeInDown.delay(300)} className="mt-6">
              <Text className="text-muted-foreground leading-relaxed">
                {listing.description}
              </Text>
            </Animated.View>

            {/* Amenities */}
            <Animated.View entering={FadeInDown.delay(400)} className="mt-6">
              <Text className="font-semibold text-foreground mb-3">Amenities</Text>
              <View className="flex-row flex-wrap gap-3">
                {listing.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity] || CheckCircle2;
                  return (
                    <View
                      key={amenity}
                      className="flex-row items-center bg-muted/50 px-3 py-2 rounded-lg"
                    >
                      <Icon size={16} color={colors.primary.DEFAULT} />
                      <Text className="text-sm text-foreground ml-2">{amenity}</Text>
                    </View>
                  );
                })}
              </View>
            </Animated.View>

            <Separator className="my-6" />

            {/* Contact Owner */}
            <Animated.View entering={FadeInDown.delay(500)}>
              <Card className="p-6">
                <Text className="font-semibold text-foreground mb-4">Contact Owner</Text>

                <View className="flex-row items-center mb-4">
                  <View className="w-14 h-14 rounded-full bg-primary/10 items-center justify-center">
                    <Text className="text-xl font-bold text-primary">
                      {listing.ownerName.charAt(0)}
                    </Text>
                  </View>
                  <View className="ml-4">
                    <Text className="font-semibold text-foreground">{listing.ownerName}</Text>
                    <Text className="text-sm text-muted-foreground">Property Owner</Text>
                  </View>
                </View>

                <Pressable
                  onPress={handleCall}
                  className="flex-row items-center py-2"
                >
                  <Phone size={16} color={colors.foreground} />
                  <Text className="text-foreground ml-3">{listing.ownerPhone}</Text>
                </Pressable>

                <Pressable
                  onPress={handleEmail}
                  className="flex-row items-center py-2"
                >
                  <Mail size={16} color={colors.foreground} />
                  <Text className="text-foreground ml-3">{listing.ownerEmail}</Text>
                </Pressable>

                <View className="flex-row gap-3 mt-4">
                  <Button
                    className="flex-1"
                    onPress={handleCall}
                    leftIcon={<Phone size={18} color="#FFFFFF" />}
                  >
                    Call Now
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    leftIcon={<Calendar size={18} color={colors.foreground} />}
                  >
                    Schedule
                  </Button>
                </View>
              </Card>
            </Animated.View>

            {/* Location Map Placeholder */}
            <Animated.View entering={FadeInDown.delay(600)} className="mt-6 mb-8">
              <Card className="p-6">
                <Text className="font-semibold text-foreground mb-4">Location</Text>
                <View className="aspect-[21/9] bg-muted/30 rounded-xl items-center justify-center">
                  <MapPin size={32} color={colors.muted.foreground} />
                  <Text className="text-muted-foreground mt-2">
                    Map integration
                  </Text>
                  <Text className="text-xs text-muted-foreground mt-1">
                    {listing.latitude}, {listing.longitude}
                  </Text>
                </View>
              </Card>
            </Animated.View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom CTA (Mobile Only) */}
      {!isTablet && (
        <Animated.View
          entering={SlideInRight}
          className="absolute bottom-0 left-0 right-0 bg-white border-t border-border px-4 py-4 pb-8"
        >
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-2xl font-bold text-primary">
                {formatPrice(listing.price)}
              </Text>
              <Text className="text-muted-foreground text-sm">/month</Text>
            </View>
            <Button
              onPress={handleCall}
              leftIcon={<Phone size={18} color="#FFFFFF" />}
              className="px-8"
            >
              Call Now
            </Button>
          </View>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
