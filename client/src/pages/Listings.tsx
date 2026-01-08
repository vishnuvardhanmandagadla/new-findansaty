import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Grid, Map, Building2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { ListingCard } from '@/components/ListingCard';
import { SearchFilters } from '@/components/SearchFilters';
import { mockListings } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function Listings() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [genderFilter, setGenderFilter] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [isLoading] = useState(false);

  const filteredListings = useMemo(() => {
    let result = [...mockListings];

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

    if (selectedCity) {
      result = result.filter((l) => l.city === selectedCity);
    }

    if (selectedArea) {
      result = result.filter((l) => l.area === selectedArea);
    }

    result = result.filter(
      (l) => l.price >= priceRange[0] && l.price <= priceRange[1]
    );

    if (selectedAmenities.length > 0) {
      result = result.filter((l) =>
        selectedAmenities.every((amenity) => l.amenities.includes(amenity))
      );
    }

    if (genderFilter) {
      result = result.filter(
        (l) => l.genderPreference === genderFilter || l.genderPreference === 'any'
      );
    }

    if (sortBy) {
      switch (sortBy) {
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
  }, [searchQuery, selectedCity, selectedArea, priceRange, selectedAmenities, genderFilter, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Find Your Stay</h1>
                <p className="text-muted-foreground">
                  {filteredListings.length} properties found
                </p>
              </div>
              <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-lg"
                  data-testid="button-grid-view"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'map' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('map')}
                  className="rounded-lg"
                  data-testid="button-map-view"
                >
                  <Map className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <SearchFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              selectedArea={selectedArea}
              setSelectedArea={setSelectedArea}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedAmenities={selectedAmenities}
              setSelectedAmenities={setSelectedAmenities}
              genderFilter={genderFilter}
              setGenderFilter={setGenderFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </motion.div>

          {viewMode === 'grid' ? (
            <>
              {isLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden">
                      <Skeleton className="aspect-[4/3]" />
                      <div className="p-4 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-8 w-1/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredListings.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredListings.map((listing, index) => (
                    <ListingCard key={listing.id} listing={listing} index={index} />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                    <Building2 className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No listings found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters or search in a different area.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCity('');
                      setSelectedArea('');
                      setPriceRange([0, 20000]);
                      setSelectedAmenities([]);
                      setGenderFilter('');
                    }}
                    data-testid="button-clear-filters"
                  >
                    Clear all filters
                  </Button>
                </motion.div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
              style={{ height: 'calc(100vh - 280px)' }}
            >
              <div className="w-full h-full bg-muted/30 flex flex-col items-center justify-center p-8">
                <Map className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Map View</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Interactive map with Google Maps integration would display here, showing all {filteredListings.length} listings as markers.
                </p>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredListings.slice(0, 6).map((listing) => (
                    <div
                      key={listing.id}
                      className="bg-white rounded-lg p-3 shadow-sm border border-border text-sm"
                    >
                      <div className="font-medium truncate">{listing.name}</div>
                      <div className="text-muted-foreground text-xs">{listing.area}</div>
                      <div className="text-primary font-semibold mt-1">₹{listing.price.toLocaleString()}/mo</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
