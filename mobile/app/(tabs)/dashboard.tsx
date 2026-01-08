import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  useWindowDimensions,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import {
  Plus,
  Building2,
  Edit,
  Trash2,
  Eye,
  MoreVertical,
  TrendingUp,
  Users,
  DollarSign,
  Star,
  X,
} from 'lucide-react-native';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal, AlertDialog } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { mockListings, type Listing } from '@/lib/mockData';
import { colors } from '@/theme/colors';
import { formatPrice, cn } from '@/lib/utils';

export default function DashboardScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [myListings, setMyListings] = useState<Listing[]>(mockListings.slice(0, 3));
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showActionsFor, setShowActionsFor] = useState<string | null>(null);

  const isTablet = width >= 768;

  const stats = [
    {
      icon: Building2,
      label: 'Total Listings',
      value: myListings.length.toString(),
      color: 'bg-blue-100',
      iconColor: '#2563EB',
    },
    {
      icon: Users,
      label: 'Total Views',
      value: '2,847',
      color: 'bg-green-100',
      iconColor: '#16A34A',
    },
    {
      icon: DollarSign,
      label: 'Monthly Revenue',
      value: formatPrice(myListings.reduce((sum, l) => sum + l.price, 0) * 0.8),
      color: 'bg-orange-100',
      iconColor: colors.primary.DEFAULT,
    },
    {
      icon: Star,
      label: 'Avg Rating',
      value: (myListings.reduce((sum, l) => sum + l.rating, 0) / myListings.length).toFixed(1),
      color: 'bg-purple-100',
      iconColor: '#7C3AED',
    },
  ];

  const handleDeleteListing = () => {
    if (selectedListing) {
      setMyListings(myListings.filter((l) => l.id !== selectedListing.id));
      setShowDeleteDialog(false);
      setSelectedListing(null);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View className="px-4 pt-4 pb-6">
          <View className="flex-row items-center justify-between mb-6">
            <View>
              <Text className="text-2xl font-bold text-foreground">Owner Dashboard</Text>
              <Text className="text-muted-foreground">Manage your PG listings</Text>
            </View>
            <Button
              size="sm"
              onPress={() => setShowAddModal(true)}
              leftIcon={<Plus size={18} color="#FFFFFF" />}
            >
              Add
            </Button>
          </View>

          {/* Stats Grid */}
          <View className={cn('flex-row flex-wrap', isTablet ? '-mx-2' : '-mx-1')}>
            {stats.map((stat, index) => (
              <Animated.View
                key={stat.label}
                entering={FadeInDown.delay(index * 100)}
                className={cn(
                  isTablet ? 'w-1/4 px-2' : 'w-1/2 px-1',
                  'mb-2'
                )}
              >
                <Card className="p-4">
                  <View className={cn('w-10 h-10 rounded-xl items-center justify-center mb-3', stat.color)}>
                    <stat.icon size={20} color={stat.iconColor} />
                  </View>
                  <Text className="text-xl font-bold text-foreground">{stat.value}</Text>
                  <Text className="text-xs text-muted-foreground">{stat.label}</Text>
                </Card>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Listings */}
        <View className="px-4">
          <Card>
            <View className="p-4 border-b border-border">
              <Text className="font-semibold text-lg text-foreground">My Listings</Text>
            </View>

            {myListings.length > 0 ? (
              myListings.map((listing, index) => (
                <Animated.View
                  key={listing.id}
                  entering={FadeIn.delay(index * 50)}
                >
                  <Pressable
                    onPress={() => router.push(`/listing/${listing.id}`)}
                    className={cn(
                      'p-4 flex-row',
                      index < myListings.length - 1 && 'border-b border-border'
                    )}
                  >
                    <Image
                      source={{ uri: listing.images[0] }}
                      className="w-20 h-16 rounded-xl"
                      resizeMode="cover"
                    />
                    <View className="flex-1 ml-4">
                      <View className="flex-row items-start justify-between">
                        <View className="flex-1 mr-2">
                          <Text className="font-semibold text-foreground" numberOfLines={1}>
                            {listing.name}
                          </Text>
                          <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                            {listing.address}
                          </Text>
                        </View>
                        <Badge
                          variant={listing.availableRooms > 0 ? 'success' : 'secondary'}
                        >
                          {listing.availableRooms > 0 ? `${listing.availableRooms} Available` : 'Full'}
                        </Badge>
                      </View>
                      <View className="flex-row items-center mt-2">
                        <Text className="text-primary font-semibold">
                          {formatPrice(listing.price)}/mo
                        </Text>
                        <View className="flex-row items-center ml-3">
                          <Star size={12} color="#F59E0B" fill="#F59E0B" />
                          <Text className="text-xs text-muted-foreground ml-1">
                            {listing.rating} ({listing.reviewCount})
                          </Text>
                        </View>
                        <View className="flex-row items-center ml-3">
                          <TrendingUp size={12} color={colors.muted.foreground} />
                          <Text className="text-xs text-muted-foreground ml-1">
                            {Math.floor(Math.random() * 500) + 100} views
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View className="justify-center ml-2">
                      <Pressable
                        onPress={() => setShowActionsFor(showActionsFor === listing.id ? null : listing.id)}
                        className="w-8 h-8 items-center justify-center"
                      >
                        <MoreVertical size={20} color={colors.muted.foreground} />
                      </Pressable>

                      {/* Actions Dropdown */}
                      {showActionsFor === listing.id && (
                        <Animated.View
                          entering={FadeIn}
                          className="absolute right-0 top-10 bg-white rounded-xl shadow-lg border border-border z-10 w-32"
                        >
                          <Pressable
                            onPress={() => {
                              router.push(`/listing/${listing.id}`);
                              setShowActionsFor(null);
                            }}
                            className="flex-row items-center px-4 py-3"
                          >
                            <Eye size={16} color={colors.foreground} />
                            <Text className="ml-2 text-foreground">View</Text>
                          </Pressable>
                          <Pressable
                            onPress={() => {
                              // Would open edit modal
                              setShowActionsFor(null);
                            }}
                            className="flex-row items-center px-4 py-3 border-t border-border"
                          >
                            <Edit size={16} color={colors.foreground} />
                            <Text className="ml-2 text-foreground">Edit</Text>
                          </Pressable>
                          <Pressable
                            onPress={() => {
                              setSelectedListing(listing);
                              setShowDeleteDialog(true);
                              setShowActionsFor(null);
                            }}
                            className="flex-row items-center px-4 py-3 border-t border-border"
                          >
                            <Trash2 size={16} color={colors.destructive.DEFAULT} />
                            <Text className="ml-2 text-destructive">Delete</Text>
                          </Pressable>
                        </Animated.View>
                      )}
                    </View>
                  </Pressable>
                </Animated.View>
              ))
            ) : (
              <View className="p-12 items-center">
                <Building2 size={48} color={colors.muted.foreground} />
                <Text className="text-lg font-semibold text-foreground mt-4">No listings yet</Text>
                <Text className="text-muted-foreground text-center mt-2">
                  Add your first property to start receiving inquiries.
                </Text>
                <Button
                  className="mt-6"
                  onPress={() => setShowAddModal(true)}
                  leftIcon={<Plus size={18} color="#FFFFFF" />}
                >
                  Add Your First Listing
                </Button>
              </View>
            )}
          </Card>
        </View>
      </ScrollView>

      {/* Add Listing Modal */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Listing"
        description="Fill in the details of your PG/Hostel"
      >
        <View className="gap-4">
          <Input
            label="Property Name"
            placeholder="e.g., Sunrise PG for Men"
          />
          <Input
            label="Address"
            placeholder="Full address"
          />
          <View className="flex-row gap-4">
            <View className="flex-1">
              <Input
                label="Monthly Rent"
                placeholder="8500"
                keyboardType="numeric"
              />
            </View>
            <View className="flex-1">
              <Input
                label="Available Rooms"
                placeholder="5"
                keyboardType="numeric"
              />
            </View>
          </View>
          <Input
            label="Description"
            placeholder="Describe your property..."
            multiline
            numberOfLines={3}
          />
          <View className="flex-row gap-3 mt-2">
            <Button
              variant="outline"
              className="flex-1"
              onPress={() => setShowAddModal(false)}
            >
              Cancel
            </Button>
            <Button className="flex-1">
              Add Listing
            </Button>
          </View>
        </View>
      </Modal>

      {/* Delete Confirmation */}
      <AlertDialog
        open={showDeleteDialog}
        onClose={() => {
          setShowDeleteDialog(false);
          setSelectedListing(null);
        }}
        onConfirm={handleDeleteListing}
        title="Delete Listing"
        description={`Are you sure you want to delete "${selectedListing?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </SafeAreaView>
  );
}
