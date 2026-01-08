import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { MapPin, Star, Wifi, Wind, Utensils, Car, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Listing } from '@/lib/mockData';

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'AC': Wind,
  'Food': Utensils,
  'Parking': Car,
};

export function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const genderColors = {
    male: 'bg-blue-100 text-blue-700 border-blue-200',
    female: 'bg-pink-100 text-pink-700 border-pink-200',
    any: 'bg-purple-100 text-purple-700 border-purple-200',
  };

  const genderLabels = {
    male: 'Men Only',
    female: 'Women Only',
    any: 'Co-ed',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/listing/${listing.id}`}>
        <div
          data-testid={`card-listing-${listing.id}`}
          className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={listing.images[0]}
              alt={listing.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3">
              <Badge className={`${genderColors[listing.genderPreference]} border`}>
                <Users className="w-3 h-3 mr-1" />
                {genderLabels[listing.genderPreference]}
              </Badge>
            </div>
            {listing.availableRooms <= 3 && (
              <div className="absolute top-3 right-3">
                <Badge variant="destructive" className="animate-pulse-soft">
                  Only {listing.availableRooms} left!
                </Badge>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <div className="flex items-center gap-1 text-white">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{listing.rating}</span>
                <span className="text-white/80 text-sm">({listing.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
              {listing.name}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
              <MapPin className="w-4 h-4" />
              <span>{listing.area}, {listing.city}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {listing.amenities.slice(0, 4).map((amenity) => {
                const Icon = amenityIcons[amenity];
                return (
                  <span
                    key={amenity}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-md"
                  >
                    {Icon && <Icon className="w-3 h-3" />}
                    {amenity}
                  </span>
                );
              })}
              {listing.amenities.length > 4 && (
                <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
                  +{listing.amenities.length - 4} more
                </span>
              )}
            </div>

            <div className="flex items-end justify-between">
              <div>
                <span className="text-2xl font-bold text-gradient">₹{listing.price.toLocaleString()}</span>
                <span className="text-muted-foreground text-sm">/month</span>
              </div>
              <span className="text-sm text-accent font-medium">
                {listing.availableRooms} rooms available
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
