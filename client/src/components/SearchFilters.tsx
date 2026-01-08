import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cities, areas, amenitiesList } from '@/lib/mockData';

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedCity: string;
  setSelectedCity: (value: string) => void;
  selectedArea: string;
  setSelectedArea: (value: string) => void;
  priceRange: [number, number];
  setPriceRange: (value: [number, number]) => void;
  selectedAmenities: string[];
  setSelectedAmenities: (value: string[]) => void;
  genderFilter: string;
  setGenderFilter: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export function SearchFilters({
  searchQuery,
  setSearchQuery,
  selectedCity,
  setSelectedCity,
  selectedArea,
  setSelectedArea,
  priceRange,
  setPriceRange,
  selectedAmenities,
  setSelectedAmenities,
  genderFilter,
  setGenderFilter,
  sortBy,
  setSortBy,
}: SearchFiltersProps) {
  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCity('');
    setSelectedArea('');
    setPriceRange([0, 20000]);
    setSelectedAmenities([]);
    setGenderFilter('');
    setSortBy('');
  };

  const activeFiltersCount =
    (selectedCity ? 1 : 0) +
    (selectedArea ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 20000 ? 1 : 0) +
    selectedAmenities.length +
    (genderFilter ? 1 : 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl border border-border/50 shadow-sm p-4 md:p-6"
    >
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 rounded-xl"
            data-testid="input-search"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Select value={selectedCity} onValueChange={(value) => {
            setSelectedCity(value);
            setSelectedArea('');
          }}>
            <SelectTrigger className="w-[160px] h-12 rounded-xl" data-testid="select-city">
              <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedArea} onValueChange={setSelectedArea} disabled={!selectedCity}>
            <SelectTrigger className="w-[160px] h-12 rounded-xl" data-testid="select-area">
              <SelectValue placeholder="Area" />
            </SelectTrigger>
            <SelectContent>
              {selectedCity && areas[selectedCity]?.map((area) => (
                <SelectItem key={area} value={area}>{area}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 rounded-xl gap-2" data-testid="button-price-filter">
                ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                <ChevronDown className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-medium">Price Range (per month)</h4>
                <Slider
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value as [number, number])}
                  min={0}
                  max={20000}
                  step={500}
                  className="mt-6"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 rounded-xl gap-2" data-testid="button-amenities-filter">
                <SlidersHorizontal className="w-4 h-4" />
                Amenities
                {selectedAmenities.length > 0 && (
                  <Badge variant="secondary" className="ml-1 rounded-full">
                    {selectedAmenities.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-medium">Amenities</h4>
                <div className="grid grid-cols-2 gap-3">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Checkbox
                        id={amenity}
                        checked={selectedAmenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <Label htmlFor={amenity} className="text-sm cursor-pointer">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger className="w-[140px] h-12 rounded-xl" data-testid="select-gender">
              <SelectValue placeholder="Gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Co-ed</SelectItem>
              <SelectItem value="male">Men Only</SelectItem>
              <SelectItem value="female">Women Only</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px] h-12 rounded-xl" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="availability">Most Available</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="flex items-center gap-2 mt-4 pt-4 border-t border-border"
        >
          <span className="text-sm text-muted-foreground">Active filters:</span>
          <div className="flex flex-wrap gap-2">
            {selectedCity && (
              <Badge variant="secondary" className="gap-1">
                {selectedCity}
                <X className="w-3 h-3 cursor-pointer" onClick={() => { setSelectedCity(''); setSelectedArea(''); }} />
              </Badge>
            )}
            {selectedArea && (
              <Badge variant="secondary" className="gap-1">
                {selectedArea}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedArea('')} />
              </Badge>
            )}
            {(priceRange[0] > 0 || priceRange[1] < 20000) && (
              <Badge variant="secondary" className="gap-1">
                ₹{priceRange[0]}-₹{priceRange[1]}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setPriceRange([0, 20000])} />
              </Badge>
            )}
            {selectedAmenities.map((amenity) => (
              <Badge key={amenity} variant="secondary" className="gap-1">
                {amenity}
                <X className="w-3 h-3 cursor-pointer" onClick={() => toggleAmenity(amenity)} />
              </Badge>
            ))}
            {genderFilter && (
              <Badge variant="secondary" className="gap-1">
                {genderFilter === 'male' ? 'Men' : genderFilter === 'female' ? 'Women' : 'Co-ed'}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setGenderFilter('')} />
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-auto text-muted-foreground">
            Clear all
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
