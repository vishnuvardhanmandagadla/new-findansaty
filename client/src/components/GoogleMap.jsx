import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

export function GoogleMap({ listings = [], center = null, selectedListing = null, onMarkerClick = null }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if Google Maps is loaded
    if (window.google && window.google.maps) {
      setIsLoaded(true);
    } else {
      // Wait for Google Maps to load
      const checkGoogleMaps = setInterval(() => {
        if (window.google && window.google.maps) {
          setIsLoaded(true);
          clearInterval(checkGoogleMaps);
        }
      }, 100);

      return () => clearInterval(checkGoogleMaps);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded || !window.google || !mapRef.current) return;

    // Default center (Bangalore)
    const defaultCenter = center || { lat: 12.9716, lng: 77.5946 };
    
    // Initialize map
    const map = new window.google.maps.Map(mapRef.current, {
      center: defaultCenter,
      zoom: selectedListing ? 15 : 12,
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }]
        }
      ]
    });

    mapInstanceRef.current = map;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    // Add markers for each listing
    listings.forEach((listing) => {
      const marker = new window.google.maps.Marker({
        position: { lat: listing.latitude, lng: listing.longitude },
        map: map,
        title: listing.name,
        animation: selectedListing && selectedListing.id === listing.id 
          ? window.google.maps.Animation.BOUNCE 
          : null,
      });

      // Add info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${listing.name}</h3>
            <p style="margin: 0 0 4px 0; color: #666; font-size: 14px;">${listing.area}, ${listing.city}</p>
            <p style="margin: 0; color: #2563eb; font-size: 16px; font-weight: 600;">₹${listing.price.toLocaleString()}/month</p>
          </div>
        `,
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
        if (onMarkerClick) {
          onMarkerClick(listing);
        }
      });

      markersRef.current.push(marker);
    });

    // If a specific listing is selected, center on it
    if (selectedListing) {
      map.setCenter({ lat: selectedListing.latitude, lng: selectedListing.longitude });
      map.setZoom(15);
    } else if (listings.length > 0) {
      // Fit bounds to show all markers
      const bounds = new window.google.maps.LatLngBounds();
      listings.forEach(listing => {
        bounds.extend({ lat: listing.latitude, lng: listing.longitude });
      });
      map.fitBounds(bounds);
    }

    return () => {
      markersRef.current.forEach(marker => marker.setMap(null));
    };
  }, [listings, selectedListing, center, onMarkerClick, isLoaded]);

  if (!isLoaded) {
    return (
      <div 
        style={{ 
          width: '100%', 
          height: '100%', 
          borderRadius: '12px', 
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f3f4f6'
        }}
      >
        <div className="text-center">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3 animate-pulse" />
          <p className="text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={mapRef} 
      style={{ width: '100%', height: '100%', borderRadius: '12px', overflow: 'hidden' }}
    />
  );
}

