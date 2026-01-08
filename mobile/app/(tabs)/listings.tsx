import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Pressable,
  TextInput,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import {
  Search,
  Grid3X3,
  Map,
  SlidersHorizontal,
  X,
  Building2,
  ChevronDown,
  Navigation,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { ListingCard } from '@/components/ListingCard';
import { PGMap } from '@/components/PGMap';
import { LocationPermissionModal } from '@/components/LocationPermissionModal';
import { useLocation, calculateDistance, formatDistance } from '@/hooks/useLocation';
import { mockListings, cities, areas, amenitiesList, type Listing } from '@/lib/mockData';
import { colors } from '@/theme/colors';
import { cn } from '@/lib/utils';

interface ListingWithDistance extends Listing {
  distance?: number;
}

export default function ListingsScreen() {
  const { width } = useWindowDimensions();

  // Location hook
  const {
    location,
    isLoading: isLoadingLocation,
    requestPermission,
    getCurrentLocation,
  } = useLocation();

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [genderFilter, setGenderFilter] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Modal states
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedMapListing, setSelectedMapListing] = useState<string | null>(null);

  // Responsive
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  // Handle location request
  const handleRequestLocation = async () => {
    setShowLocationModal(false);
    const granted = await requestPermission();
    if (granted) {
      await getCurrentLocation();
      // Auto-sort by distance when location is enabled
      setSortBy('distance');
    }
  };

  // Filtered and sorted listings
  const filteredListings = useMemo((): ListingWithDistance[] => {
    let result: ListingWithDistance[] = [...mockListings];

    // Add distance if location is available
    if (location) {
      result = result.map((listing) => ({
        ...listing,
        distance: calculateDistance(
          location.latitude,
          location.longitude,
          listing.latitude,
          listing.longitude
        ),
      }));
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(query) ||
          l.address.toLowerCase().includes(query) ||
          l.area.toLowerCase().includes(query) ||
          l.city.toLowerCase().includes(query)
      );
    }

    // City filter
    if (selectedCity) {
      result = result.filter((l) => l.city === selectedCity);
    }

    // Area filter
    if (selectedArea) {
      result = result.filter((l) => l.area === selectedArea);
    }

    // Price filter
    result = result.filter(
      (l) => l.price >= priceRange[0] && l.price <= priceRange[1]
    );

    // Amenities filter
    if (selectedAmenities.length > 0) {
      result = result.filter((l) =>
        selectedAmenities.every((amenity) => l.amenities.includes(amenity))
      );
    }

    // Gender filter
    if (genderFilter) {
      result = result.filter(
        (l) => l.genderPreference === genderFilter || l.genderPreference === 'any'
      );
    }

    // Sorting
    if (sortBy) {
      switch (sortBy) {
        case 'distance':
          if (location) {
            result.sort((a, b) => (a.distance || 0) - (b.distance || 0));
          }
          break;
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'availability':
          result.sort((a, b) => b.availableRooms - a.availableRooms);
          break;
      }
    }

    return result;
  }, [searchQuery, selectedCity, selectedArea, priceRange, selectedAmenities, genderFilter, sortBy, location]);

  const activeFiltersCount =
    (selectedCity ? 1 : 0) +
    (selectedArea ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 20000 ? 1 : 0) +
    selectedAmenities.length +
    (genderFilter ? 1 : 0);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCity('');
    setSelectedArea('');
    setPriceRange([0, 20000]);
    setSelectedAmenities([]);
    setGenderFilter('');
    setSortBy('');
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const numColumns = isDesktop ? 3 : isTablet ? 2 : 1;

  const renderListingItem = ({ item, index }: { item: ListingWithDistance; index: number }) => (
    <View
      className={cn(
        'p-2',
        numColumns === 1 && 'w-full',
        numColumns === 2 && 'w-1/2',
        numColumns === 3 && 'w-1/3'
      )}
      style={{ width: `${100 / numColumns}%` }}
    >
      {/* Distance badge overlay */}
      {location && item.distance !== undefined && (
        <View className="absolute top-4 left-4 z-10">
          <Badge variant="default" className="bg-accent">
            <Navigation size={10} color="#FFFFFF" />
            <Text className="text-white text-xs font-medium ml-1">
              {formatDistance(item.distance)}
            </Text>
          </Badge>
        </View>
      )}
      <ListingCard listing={item} index={index} />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Header */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-2xl font-bold text-foreground">Find Your Stay</Text>
            <View className="flex-row items-center">
              <Text className="text-muted-foreground">
                {filteredListings.length} properties
              </Text>
              {location && (
                <View className="flex-row items-center ml-2">
                  <Navigation size={12} color={colors.accent.DEFAULT} />
                  <Text className="text-accent text-sm font-medium ml-1">
                    Near you
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View className="flex-row items-center gap-2">
            {/* Location Button */}
            <Pressable
              onPress={() => location ? setSortBy('distance') : setShowLocationModal(true)}
              className={cn(
                'w-10 h-10 rounded-xl items-center justify-center',
                location ? 'bg-accent/10' : 'bg-muted'
              )}
            >
              <Navigation
                size={20}
                color={location ? colors.accent.DEFAULT : colors.muted.foreground}
              />
            </Pressable>

            {/* View Mode Toggle */}
            <View className="flex-row items-center gap-1 bg-muted rounded-xl p-1">
              <Pressable
                onPress={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-lg',
                  viewMode === 'grid' ? 'bg-white shadow-sm' : ''
                )}
              >
                <Grid3X3 size={18} color={viewMode === 'grid' ? colors.foreground : colors.muted.foreground} />
              </Pressable>
              <Pressable
                onPress={() => setViewMode('map')}
                className={cn(
                  'p-2 rounded-lg',
                  viewMode === 'map' ? 'bg-white shadow-sm' : ''
                )}
              >
                <Map size={18} color={viewMode === 'map' ? colors.foreground : colors.muted.foreground} />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Search & Filters */}
        <Card className="p-4">
          {/* Search Input */}
          <View className="flex-row items-center bg-muted/30 rounded-xl px-4 h-12 mb-3">
            <Search size={20} color={colors.muted.foreground} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by name or location..."
              placeholderTextColor={colors.muted.foreground}
              className="flex-1 ml-3 text-base text-foreground"
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <X size={18} color={colors.muted.foreground} />
              </Pressable>
            )}
          </View>

          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="-mx-1"
          >
            <View className="flex-row gap-2 px-1">
              {/* Distance Sort (when location available) */}
              {location && (
                <Pressable
                  onPress={() => setSortBy(sortBy === 'distance' ? '' : 'distance')}
                  className={cn(
                    'flex-row items-center px-4 py-2.5 rounded-xl border',
                    sortBy === 'distance' ? 'border-accent bg-accent/10' : 'border-border'
                  )}
                >
                  <Navigation size={16} color={sortBy === 'distance' ? colors.accent.DEFAULT : colors.foreground} />
                  <Text className={cn('ml-2', sortBy === 'distance' ? 'text-accent font-medium' : 'text-foreground')}>
                    Nearest
                  </Text>
                </Pressable>
              )}

              {/* City Filter */}
              <Pressable
                onPress={() => setShowCityModal(true)}
                className={cn(
                  'flex-row items-center px-4 py-2.5 rounded-xl border',
                  selectedCity ? 'border-primary bg-primary/10' : 'border-border'
                )}
              >
                <Text className={selectedCity ? 'text-primary font-medium' : 'text-foreground'}>
                  {selectedCity || 'City'}
                </Text>
                <ChevronDown size={16} color={selectedCity ? colors.primary.DEFAULT : colors.foreground} className="ml-1" />
              </Pressable>

              {/* All Filters */}
              <Pressable
                onPress={() => setShowFiltersModal(true)}
                className={cn(
                  'flex-row items-center px-4 py-2.5 rounded-xl border',
                  activeFiltersCount > 0 ? 'border-primary bg-primary/10' : 'border-border'
                )}
              >
                <SlidersHorizontal size={16} color={activeFiltersCount > 0 ? colors.primary.DEFAULT : colors.foreground} />
                <Text className={cn('ml-2', activeFiltersCount > 0 ? 'text-primary font-medium' : 'text-foreground')}>
                  Filters
                </Text>
                {activeFiltersCount > 0 && (
                  <View className="ml-2 bg-primary rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-white text-xs font-medium">{activeFiltersCount}</Text>
                  </View>
                )}
              </Pressable>

              {/* Sort */}
              <Pressable
                onPress={() => {
                  const sortOptions = location
                    ? ['distance', 'price-asc', 'price-desc', 'rating', 'availability', '']
                    : ['price-asc', 'price-desc', 'rating', 'availability', ''];
                  const currentIndex = sortOptions.indexOf(sortBy);
                  setSortBy(sortOptions[(currentIndex + 1) % sortOptions.length]);
                }}
                className={cn(
                  'flex-row items-center px-4 py-2.5 rounded-xl border',
                  sortBy && sortBy !== 'distance' ? 'border-primary bg-primary/10' : 'border-border'
                )}
              >
                <Text className={sortBy && sortBy !== 'distance' ? 'text-primary font-medium' : 'text-foreground'}>
                  {sortBy === 'price-asc' ? 'Price: Low' :
                   sortBy === 'price-desc' ? 'Price: High' :
                   sortBy === 'rating' ? 'Rating' :
                   sortBy === 'availability' ? 'Available' : 'Sort'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>

          {/* Active Filters Display */}
          {activeFiltersCount > 0 && (
            <Animated.View
              entering={FadeIn}
              className="flex-row flex-wrap gap-2 mt-3 pt-3 border-t border-border"
            >
              {selectedCity && (
                <Badge variant="secondary" className="gap-1">
                  <Text className="text-xs">{selectedCity}</Text>
                  <Pressable onPress={() => { setSelectedCity(''); setSelectedArea(''); }}>
                    <X size={12} color={colors.muted.foreground} />
                  </Pressable>
                </Badge>
              )}
              {selectedArea && (
                <Badge variant="secondary" className="gap-1">
                  <Text className="text-xs">{selectedArea}</Text>
                  <Pressable onPress={() => setSelectedArea('')}>
                    <X size={12} color={colors.muted.foreground} />
                  </Pressable>
                </Badge>
              )}
              {genderFilter && (
                <Badge variant="secondary" className="gap-1">
                  <Text className="text-xs">
                    {genderFilter === 'male' ? 'Men' : genderFilter === 'female' ? 'Women' : 'Co-ed'}
                  </Text>
                  <Pressable onPress={() => setGenderFilter('')}>
                    <X size={12} color={colors.muted.foreground} />
                  </Pressable>
                </Badge>
              )}
              <Pressable onPress={clearFilters}>
                <Text className="text-xs text-primary font-medium">Clear all</Text>
              </Pressable>
            </Animated.View>
          )}
        </Card>
      </View>

      {/* Content - Grid or Map View */}
      {viewMode === 'grid' ? (
        filteredListings.length > 0 ? (
          <FlatList
            data={filteredListings}
            renderItem={renderListingItem}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            key={numColumns}
            contentContainerStyle={{ padding: 8 }}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <Animated.View
            entering={FadeIn}
            className="flex-1 items-center justify-center px-8"
          >
            <View className="w-20 h-20 rounded-full bg-muted items-center justify-center mb-6">
              <Building2 size={40} color={colors.muted.foreground} />
            </View>
            <Text className="text-xl font-semibold text-foreground mb-2">
              No listings found
            </Text>
            <Text className="text-muted-foreground text-center mb-6">
              Try adjusting your filters or search in a different area.
            </Text>
            <Button variant="outline" onPress={clearFilters}>
              Clear all filters
            </Button>
          </Animated.View>
        )
      ) : (
        // Map View
        <View className="flex-1">
          <PGMap
            listings={filteredListings}
            userLocation={location}
            onRequestLocation={() => setShowLocationModal(true)}
            selectedListingId={selectedMapListing}
            onSelectListing={(listing) => setSelectedMapListing(listing?.id || null)}
            showUserLocation={true}
          />
        </View>
      )}

      {/* City Selection Modal */}
      <Modal
        open={showCityModal}
        onClose={() => setShowCityModal(false)}
        title="Select City"
      >
        <View className="gap-2">
          {cities.map((city) => (
            <Pressable
              key={city}
              onPress={() => {
                setSelectedCity(city);
                setSelectedArea('');
                setShowCityModal(false);
              }}
              className={cn(
                'p-4 rounded-xl',
                selectedCity === city ? 'bg-primary/10' : 'bg-muted/30'
              )}
            >
              <Text
                className={cn(
                  'text-base',
                  selectedCity === city ? 'text-primary font-medium' : 'text-foreground'
                )}
              >
                {city}
              </Text>
            </Pressable>
          ))}
        </View>
      </Modal>

      {/* Filters Modal */}
      <Modal
        open={showFiltersModal}
        onClose={() => setShowFiltersModal(false)}
        title="Filters"
        description="Refine your search"
      >
        <View className="gap-6">
          {/* Gender Filter */}
          <View>
            <Text className="font-medium text-foreground mb-3">Gender Preference</Text>
            <View className="flex-row flex-wrap gap-2">
              {[
                { value: '', label: 'All' },
                { value: 'male', label: 'Men Only' },
                { value: 'female', label: 'Women Only' },
                { value: 'any', label: 'Co-ed' },
              ].map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => setGenderFilter(option.value)}
                  className={cn(
                    'px-4 py-2 rounded-lg',
                    genderFilter === option.value ? 'bg-primary' : 'bg-muted'
                  )}
                >
                  <Text
                    className={cn(
                      'text-sm font-medium',
                      genderFilter === option.value ? 'text-white' : 'text-foreground'
                    )}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Amenities */}
          <View>
            <Text className="font-medium text-foreground mb-3">Amenities</Text>
            <View className="flex-row flex-wrap gap-2">
              {amenitiesList.map((amenity) => (
                <Pressable
                  key={amenity}
                  onPress={() => toggleAmenity(amenity)}
                  className={cn(
                    'px-3 py-2 rounded-lg',
                    selectedAmenities.includes(amenity) ? 'bg-primary' : 'bg-muted'
                  )}
                >
                  <Text
                    className={cn(
                      'text-sm',
                      selectedAmenities.includes(amenity) ? 'text-white' : 'text-foreground'
                    )}
                  >
                    {amenity}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Apply Button */}
          <Button onPress={() => setShowFiltersModal(false)}>
            Apply Filters
          </Button>
        </View>
      </Modal>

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
