import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Truck, MapPin, Phone, Star, Search, Package } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Transportation() {
  const [searchLocation, setSearchLocation] = useState("");
  const [vehicleType, setVehicleType] = useState("all");

  const transportServices = [
    {
      company: "Fast Cargo Services",
      vehicle: "Tata LPT 1612",
      capacity: "15 tonnes",
      from: "Punjab",
      to: "Delhi, Haryana, UP",
      rate: "₹12/km",
      rating: 4.8,
      phone: "+91 98765 43210",
      available: true,
    },
    {
      company: "Reliable Transport Co.",
      vehicle: "Ashok Leyland 1616",
      capacity: "16 tonnes",
      from: "Maharashtra",
      to: "Gujarat, Rajasthan, MP",
      rate: "₹14/km",
      rating: 4.6,
      phone: "+91 98765 43211",
      available: true,
    },
    {
      company: "Express Logistics",
      vehicle: "Mahindra Blazo X 28",
      capacity: "28 tonnes",
      from: "Gujarat",
      to: "All India",
      rate: "₹18/km",
      rating: 4.9,
      phone: "+91 98765 43212",
      available: false,
    },
    {
      company: "Green Transport",
      vehicle: "Eicher Pro 3015",
      capacity: "12 tonnes",
      from: "Tamil Nadu",
      to: "Karnataka, AP, Telangana",
      rate: "₹10/km",
      rating: 4.5,
      phone: "+91 98765 43213",
      available: true,
    },
    {
      company: "Speedway Carriers",
      vehicle: "Bharat Benz 1617R",
      capacity: "17 tonnes",
      from: "Haryana",
      to: "North India",
      rate: "₹13/km",
      rating: 4.7,
      phone: "+91 98765 43214",
      available: true,
    },
    {
      company: "Agri Transport Solutions",
      vehicle: "Tata Prima 4038.S",
      capacity: "38 tonnes",
      from: "Uttar Pradesh",
      to: "All India",
      rate: "₹20/km",
      rating: 4.9,
      phone: "+91 98765 43215",
      available: true,
    },
  ];

  const vehicleTypes = ["all", "Small (10-15T)", "Medium (15-20T)", "Large (20-40T)"];

  const filteredServices = transportServices.filter((service) => {
    const matchesLocation = 
      service.from.toLowerCase().includes(searchLocation.toLowerCase()) ||
      service.to.toLowerCase().includes(searchLocation.toLowerCase());
    
    let matchesVehicle = true;
    if (vehicleType !== "all") {
      const capacity = parseInt(service.capacity);
      if (vehicleType === "Small (10-15T)") matchesVehicle = capacity <= 15;
      else if (vehicleType === "Medium (15-20T)") matchesVehicle = capacity > 15 && capacity <= 20;
      else if (vehicleType === "Large (20-40T)") matchesVehicle = capacity > 20;
    }
    
    return (searchLocation === "" || matchesLocation) && matchesVehicle;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Transportation Services</h1>
        <p className="text-slate-600">Find reliable transport for your agricultural products</p>
      </div>

      {/* Hero Image */}
      <Card className="overflow-hidden">
        <div className="relative h-48">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1644316552207-c2747cd2881d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc3BvcnQlMjB0cnVjayUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc3NDQ1MTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Transportation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
            <div className="px-8">
              <h2 className="text-2xl font-bold text-white mb-2">Quick & Safe Delivery</h2>
              <p className="text-white/90">Connect with verified transport partners</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by location..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={vehicleType} onValueChange={setVehicleType}>
              <SelectTrigger>
                <SelectValue placeholder="Vehicle capacity" />
              </SelectTrigger>
              <SelectContent>
                {vehicleTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === "all" ? "All Vehicle Types" : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Transport Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredServices.map((service, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-1">{service.company}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant={service.available ? "default" : "secondary"}>
                      {service.available ? "Available" : "Busy"}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-yellow-600">
                      <Star className="w-4 h-4 fill-yellow-600" />
                      {service.rating}
                    </div>
                  </div>
                </div>
                <Truck className="w-10 h-10 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Vehicle</p>
                  <p className="font-medium">{service.vehicle}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Capacity</p>
                  <div className="flex items-center gap-1">
                    <Package className="w-4 h-4 text-slate-600" />
                    <p className="font-medium">{service.capacity}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">From</p>
                    <p className="text-sm font-medium">{service.from}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">To</p>
                    <p className="text-sm font-medium">{service.to}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs text-blue-700 mb-1">Rate</p>
                <p className="text-2xl font-bold text-blue-900">{service.rate}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4" />
                {service.phone}
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                disabled={!service.available}
              >
                Book Now
              </Button>
              <Button variant="outline" className="flex-1">
                Get Quote
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-slate-500">No transport services found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
