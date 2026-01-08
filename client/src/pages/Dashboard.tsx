import { useState } from 'react';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { Link } from 'wouter';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { mockListings, amenitiesList, type Listing } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { toast } = useToast();
  const [myListings, setMyListings] = useState<Listing[]>(mockListings.slice(0, 3));
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    price: '',
    description: '',
    genderPreference: '',
    availableRooms: '',
    totalRooms: '',
    amenities: [] as string[],
  });

  const stats = [
    {
      icon: Building2,
      label: 'Total Listings',
      value: myListings.length,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      label: 'Total Views',
      value: '2,847',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: DollarSign,
      label: 'Monthly Revenue',
      value: '₹' + (myListings.reduce((sum, l) => sum + l.price, 0) * 0.8).toLocaleString(),
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Star,
      label: 'Avg Rating',
      value: (myListings.reduce((sum, l) => sum + l.rating, 0) / myListings.length).toFixed(1),
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  const handleAddListing = () => {
    const newListing: Listing = {
      id: Date.now().toString(),
      name: formData.name,
      address: formData.address,
      city: 'Bangalore',
      area: 'Koramangala',
      latitude: 12.9352,
      longitude: 77.6245,
      price: parseInt(formData.price) || 0,
      amenities: formData.amenities,
      genderPreference: formData.genderPreference as 'male' | 'female' | 'any',
      availableRooms: parseInt(formData.availableRooms) || 0,
      totalRooms: parseInt(formData.totalRooms) || 0,
      images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
      ownerName: 'You',
      ownerPhone: '+91 98765 43210',
      ownerEmail: 'you@example.com',
      description: formData.description,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };

    setMyListings([...myListings, newListing]);
    setIsAddDialogOpen(false);
    resetForm();
    toast({
      title: 'Listing added!',
      description: 'Your new property has been added successfully.',
    });
  };

  const handleEditListing = () => {
    if (!selectedListing) return;

    setMyListings(
      myListings.map((l) =>
        l.id === selectedListing.id
          ? {
              ...l,
              name: formData.name || l.name,
              address: formData.address || l.address,
              price: parseInt(formData.price) || l.price,
              description: formData.description || l.description,
              genderPreference: (formData.genderPreference as 'male' | 'female' | 'any') || l.genderPreference,
              availableRooms: parseInt(formData.availableRooms) || l.availableRooms,
              totalRooms: parseInt(formData.totalRooms) || l.totalRooms,
              amenities: formData.amenities.length > 0 ? formData.amenities : l.amenities,
            }
          : l
      )
    );
    setIsEditDialogOpen(false);
    resetForm();
    toast({
      title: 'Listing updated!',
      description: 'Your property details have been updated.',
    });
  };

  const handleDeleteListing = () => {
    if (!selectedListing) return;

    setMyListings(myListings.filter((l) => l.id !== selectedListing.id));
    setIsDeleteDialogOpen(false);
    setSelectedListing(null);
    toast({
      title: 'Listing deleted',
      description: 'The property has been removed from your listings.',
    });
  };

  const openEditDialog = (listing: Listing) => {
    setSelectedListing(listing);
    setFormData({
      name: listing.name,
      address: listing.address,
      price: listing.price.toString(),
      description: listing.description,
      genderPreference: listing.genderPreference,
      availableRooms: listing.availableRooms.toString(),
      totalRooms: listing.totalRooms.toString(),
      amenities: listing.amenities,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      price: '',
      description: '',
      genderPreference: '',
      availableRooms: '',
      totalRooms: '',
      amenities: [],
    });
  };

  const toggleAmenity = (amenity: string) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({ ...formData, amenities: formData.amenities.filter((a) => a !== amenity) });
    } else {
      setFormData({ ...formData, amenities: [...formData.amenities, amenity] });
    }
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
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Owner Dashboard</h1>
                <p className="text-muted-foreground">Manage your PG listings</p>
              </div>
              <Button
                className="gradient-primary gap-2"
                onClick={() => {
                  resetForm();
                  setIsAddDialogOpen(true);
                }}
                data-testid="button-add-listing"
              >
                <Plus className="w-4 h-4" />
                Add Listing
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-bold" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="font-semibold text-lg">My Listings</h2>
              </div>

              {myListings.length > 0 ? (
                <div className="divide-y divide-border">
                  {myListings.map((listing, index) => (
                    <motion.div
                      key={listing.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 md:p-6 flex flex-col md:flex-row gap-4 hover:bg-muted/30 transition-colors"
                      data-testid={`listing-row-${listing.id}`}
                    >
                      <img
                        src={listing.images[0]}
                        alt={listing.name}
                        className="w-full md:w-32 h-24 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold truncate">{listing.name}</h3>
                            <p className="text-sm text-muted-foreground truncate">{listing.address}</p>
                          </div>
                          <Badge
                            variant={listing.availableRooms > 0 ? 'default' : 'secondary'}
                            className={listing.availableRooms > 0 ? 'bg-green-100 text-green-700' : ''}
                          >
                            {listing.availableRooms > 0 ? `${listing.availableRooms} Available` : 'Full'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span className="font-semibold text-primary">
                            ₹{listing.price.toLocaleString()}/mo
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {listing.rating} ({listing.reviewCount})
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <TrendingUp className="w-4 h-4" />
                            {Math.floor(Math.random() * 500) + 100} views
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 md:self-center">
                        <Link href={`/listing/${listing.id}`}>
                          <Button variant="outline" size="sm" className="gap-1" data-testid={`button-view-${listing.id}`}>
                            <Eye className="w-4 h-4" />
                            <span className="hidden md:inline">View</span>
                          </Button>
                        </Link>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" data-testid={`button-menu-${listing.id}`}>
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditDialog(listing)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setSelectedListing(listing);
                                setIsDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Add your first property to start receiving inquiries.
                  </p>
                  <Button onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Listing
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Listing</DialogTitle>
            <DialogDescription>Fill in the details of your PG/Hostel.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="name">Property Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Sunrise PG for Men"
                  data-testid="input-listing-name"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Full address"
                  data-testid="input-listing-address"
                />
              </div>
              <div>
                <Label htmlFor="price">Monthly Rent (₹)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="8500"
                  data-testid="input-listing-price"
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender Preference</Label>
                <Select
                  value={formData.genderPreference}
                  onValueChange={(value) => setFormData({ ...formData, genderPreference: value })}
                >
                  <SelectTrigger data-testid="select-listing-gender">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Men Only</SelectItem>
                    <SelectItem value="female">Women Only</SelectItem>
                    <SelectItem value="any">Co-ed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="available">Available Rooms</Label>
                <Input
                  id="available"
                  type="number"
                  value={formData.availableRooms}
                  onChange={(e) => setFormData({ ...formData, availableRooms: e.target.value })}
                  placeholder="5"
                  data-testid="input-listing-available-rooms"
                />
              </div>
              <div>
                <Label htmlFor="total">Total Rooms</Label>
                <Input
                  id="total"
                  type="number"
                  value={formData.totalRooms}
                  onChange={(e) => setFormData({ ...formData, totalRooms: e.target.value })}
                  placeholder="20"
                  data-testid="input-listing-total-rooms"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your property..."
                  rows={3}
                  data-testid="textarea-listing-description"
                />
              </div>
              <div className="col-span-2">
                <Label>Amenities</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Checkbox
                        id={`amenity-${amenity}`}
                        checked={formData.amenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <Label htmlFor={`amenity-${amenity}`} className="text-sm cursor-pointer">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddListing} className="gradient-primary" data-testid="button-submit-listing">
              Add Listing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Listing</DialogTitle>
            <DialogDescription>Update your property details.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="edit-name">Property Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="edit-address">Address</Label>
                <Input
                  id="edit-address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-price">Monthly Rent (₹)</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-gender">Gender Preference</Label>
                <Select
                  value={formData.genderPreference}
                  onValueChange={(value) => setFormData({ ...formData, genderPreference: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Men Only</SelectItem>
                    <SelectItem value="female">Women Only</SelectItem>
                    <SelectItem value="any">Co-ed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-available">Available Rooms</Label>
                <Input
                  id="edit-available"
                  type="number"
                  value={formData.availableRooms}
                  onChange={(e) => setFormData({ ...formData, availableRooms: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-total">Total Rooms</Label>
                <Input
                  id="edit-total"
                  type="number"
                  value={formData.totalRooms}
                  onChange={(e) => setFormData({ ...formData, totalRooms: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="col-span-2">
                <Label>Amenities</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Checkbox
                        id={`edit-amenity-${amenity}`}
                        checked={formData.amenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <Label htmlFor={`edit-amenity-${amenity}`} className="text-sm cursor-pointer">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditListing} className="gradient-primary">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Listing</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedListing?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteListing} data-testid="button-confirm-delete">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
