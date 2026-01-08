import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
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
  Utensils,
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
} from 'lucide-react';
import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { mockListings } from '@/lib/mockData';

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'AC': Wind,
  'Food': Utensils,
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

export default function ListingDetails() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const listing = mockListings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 text-center">
          <h1 className="text-2xl font-bold mb-4">Listing not found</h1>
          <Link href="/listings">
            <Button>Back to listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const genderLabels = {
    male: 'Men Only',
    female: 'Women Only',
    any: 'Co-ed',
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-6">
              <Link href="/listings">
                <Button variant="ghost" className="gap-2" data-testid="button-back">
                  <ArrowLeft className="w-4 h-4" />
                  Back to listings
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setIsFavorite(!isFavorite)}
                  data-testid="button-favorite"
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" data-testid="button-share">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="aspect-[4/3] rounded-2xl overflow-hidden"
                >
                  <img
                    src={listing.images[activeImage]}
                    alt={listing.name}
                    className="w-full h-full object-cover"
                    data-testid="img-listing-main"
                  />
                </motion.div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {listing.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImage === index
                          ? 'border-primary'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      data-testid={`button-thumbnail-${index}`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <Badge className="mb-3" data-testid="badge-gender">
                      <Users className="w-3 h-3 mr-1" />
                      {genderLabels[listing.genderPreference]}
                    </Badge>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-listing-name">
                      {listing.name}
                    </h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span data-testid="text-listing-address">{listing.address}</span>
                    </div>
                    <div className="text-muted-foreground text-sm mt-1">
                      {listing.area}, {listing.city}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                    <Star className="w-4 h-4 fill-primary" />
                    <span className="font-semibold">{listing.rating}</span>
                    <span className="text-sm">({listing.reviewCount})</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 mb-6">
                  <div className="flex items-end gap-2 mb-2">
                    <span className="text-4xl font-bold text-gradient" data-testid="text-listing-price">
                      ₹{listing.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground text-lg">/month</span>
                  </div>
                  <div className="flex items-center gap-2 text-accent">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="font-medium" data-testid="text-rooms-available">
                      {listing.availableRooms} rooms available
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6" data-testid="text-listing-description">
                  {listing.description}
                </p>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {listing.amenities.map((amenity) => {
                      const Icon = amenityIcons[amenity] || CheckCircle2;
                      return (
                        <div
                          key={amenity}
                          className="flex items-center gap-2 text-sm bg-muted/50 px-3 py-2 rounded-lg"
                          data-testid={`amenity-${amenity.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <Icon className="w-4 h-4 text-primary" />
                          {amenity}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="font-semibold mb-4">Contact Owner</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">
                        {listing.ownerName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold" data-testid="text-owner-name">{listing.ownerName}</div>
                      <div className="text-sm text-muted-foreground">Property Owner</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <a
                      href={`tel:${listing.ownerPhone}`}
                      className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
                      data-testid="link-owner-phone"
                    >
                      <Phone className="w-4 h-4" />
                      {listing.ownerPhone}
                    </a>
                    <a
                      href={`mailto:${listing.ownerEmail}`}
                      className="flex items-center gap-3 text-sm hover:text-primary transition-colors"
                      data-testid="link-owner-email"
                    >
                      <Mail className="w-4 h-4" />
                      {listing.ownerEmail}
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <Button className="gradient-primary" data-testid="button-call-owner">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                    <Button variant="outline" data-testid="button-schedule-visit">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Visit
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl border border-border p-6">
              <h3 className="font-semibold mb-4">Location</h3>
              <div className="aspect-[21/9] bg-muted/30 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    Google Maps integration would display here
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Coordinates: {listing.latitude}, {listing.longitude}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
