import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Search, MapPin, Shield, Star, ArrowRight, Wifi, Utensils, Car, Building2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navbar } from '@/components/Navbar';
import { ListingCard } from '@/components/ListingCard';
import { mockListings, cities } from '@/lib/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Home() {
  const [searchCity, setSearchCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredListings = mockListings.slice(0, 3);

  const features = [
    {
      icon: Search,
      title: 'Smart Search',
      description: 'Find PGs by location, price, and amenities with our intelligent filters.',
    },
    {
      icon: Shield,
      title: 'Verified Listings',
      description: 'All listings are verified by our team for authenticity and quality.',
    },
    {
      icon: MapPin,
      title: 'Location Based',
      description: 'Discover stays near your workplace or college with map integration.',
    },
    {
      icon: Star,
      title: 'Trusted Reviews',
      description: 'Read genuine reviews from students and professionals like you.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Verified PGs' },
    { value: '50+', label: 'Cities Covered' },
    { value: '1M+', label: 'Happy Tenants' },
    { value: '4.8', label: 'Average Rating' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden gradient-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Building2 className="w-4 h-4" />
              #1 PG & Hostel Finder in India
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              Find Your Perfect
              <span className="block font-display italic text-gradient">Stay Away From Home</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Discover comfortable, affordable PGs and hostels tailored for students and working professionals across India.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-3 md:p-4 max-w-3xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search area or landmark..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-11 h-14 rounded-xl border-0 bg-muted/30 text-base"
                    data-testid="input-hero-search"
                  />
                </div>
                <Select value={searchCity} onValueChange={setSearchCity}>
                  <SelectTrigger className="w-full md:w-[180px] h-14 rounded-xl border-0 bg-muted/30" data-testid="select-hero-city">
                    <SelectValue placeholder="Select City" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Link href="/listings">
                  <Button size="lg" className="w-full md:w-auto h-14 px-8 rounded-xl gradient-primary shadow-lg text-base" data-testid="button-hero-search">
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-1">
                <Wifi className="w-4 h-4" /> Wi-Fi
              </span>
              <span className="flex items-center gap-1">
                <Utensils className="w-4 h-4" /> Food
              </span>
              <span className="flex items-center gap-1">
                <Car className="w-4 h-4" /> Parking
              </span>
              <span className="text-primary font-medium">& 10+ more filters</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 border-b border-border/50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
                <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-gradient">FindaStay</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We make finding your ideal accommodation simple, safe, and stress-free.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-md">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Featured <span className="text-gradient">Stays</span>
              </h2>
              <p className="text-muted-foreground">Top-rated PGs handpicked for you</p>
            </div>
            <Link href="/listings">
              <Button variant="ghost" className="hidden md:flex gap-2" data-testid="button-view-all">
                View all
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing, index) => (
              <ListingCard key={listing.id} listing={listing} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/listings">
              <Button className="gap-2" data-testid="button-view-all-mobile">
                View all listings
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Own a PG or Hostel?
            </h2>
            <p className="text-background/70 mb-8 max-w-2xl mx-auto">
              List your property on FindaStay and reach thousands of students and professionals looking for accommodation.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary" className="rounded-xl px-8" data-testid="button-list-property">
                List Your Property
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">FindaStay</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 FindaStay. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

