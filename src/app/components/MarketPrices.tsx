import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown, Search, MapPin } from "lucide-react";

export function MarketPrices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const marketData = [
    { 
      product: "Wheat", 
      category: "Grain", 
      buyPrice: "₹2,150", 
      sellPrice: "₹2,250", 
      location: "Punjab - Ludhiana", 
      trend: "+3.5%", 
      up: true 
    },
    { 
      product: "Rice (Basmati)", 
      category: "Grain", 
      buyPrice: "₹3,750", 
      sellPrice: "₹3,850", 
      location: "Haryana - Karnal", 
      trend: "+2.1%", 
      up: true 
    },
    { 
      product: "Tomatoes", 
      category: "Vegetable", 
      buyPrice: "₹32", 
      sellPrice: "₹38", 
      location: "Maharashtra - Nashik", 
      trend: "-5.2%", 
      up: false 
    },
    { 
      product: "Onions", 
      category: "Vegetable", 
      buyPrice: "₹28", 
      sellPrice: "₹35", 
      location: "Maharashtra - Nashik", 
      trend: "+8.3%", 
      up: true 
    },
    { 
      product: "Potatoes", 
      category: "Vegetable", 
      buyPrice: "₹18", 
      sellPrice: "₹24", 
      location: "Uttar Pradesh - Agra", 
      trend: "-2.1%", 
      up: false 
    },
    { 
      product: "Mangoes", 
      category: "Fruit", 
      buyPrice: "₹65", 
      sellPrice: "₹80", 
      location: "Maharashtra - Ratnagiri", 
      trend: "+12.5%", 
      up: true 
    },
    { 
      product: "Bananas", 
      category: "Fruit", 
      buyPrice: "₹35", 
      sellPrice: "₹45", 
      location: "Tamil Nadu - Theni", 
      trend: "+4.2%", 
      up: true 
    },
    { 
      product: "Milk", 
      category: "Dairy", 
      buyPrice: "₹42", 
      sellPrice: "₹48", 
      location: "Gujarat - Anand", 
      trend: "+1.8%", 
      up: true 
    },
    { 
      product: "Ghee", 
      category: "Dairy", 
      buyPrice: "₹485", 
      sellPrice: "₹520", 
      location: "Punjab - Amritsar", 
      trend: "+3.2%", 
      up: true 
    },
    { 
      product: "Paneer", 
      category: "Dairy", 
      buyPrice: "₹285", 
      sellPrice: "₹320", 
      location: "Haryana - Gurgaon", 
      trend: "+2.5%", 
      up: true 
    },
    { 
      product: "Cotton", 
      category: "Crop", 
      buyPrice: "₹6,850", 
      sellPrice: "₹7,100", 
      location: "Gujarat - Rajkot", 
      trend: "-1.5%", 
      up: false 
    },
    { 
      product: "Sugarcane", 
      category: "Crop", 
      buyPrice: "₹310", 
      sellPrice: "₹340", 
      location: "Uttar Pradesh - Meerut", 
      trend: "+5.8%", 
      up: true 
    },
  ];

  const locations = ["all", "Punjab", "Haryana", "Maharashtra", "Gujarat", "Uttar Pradesh", "Tamil Nadu"];
  const categories = ["all", "Grain", "Vegetable", "Fruit", "Dairy", "Crop"];

  const filteredData = marketData.filter((item) => {
    const matchesSearch = item.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === "all" || item.location.includes(selectedLocation);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesLocation && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Market Prices</h1>
        <p className="text-slate-600">Real-time prices from different markets across India</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Market Prices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredData.map((item, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{item.product}</CardTitle>
                  <Badge variant="secondary" className="mt-2">
                    {item.category}
                  </Badge>
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${item.up ? "text-green-600" : "text-red-600"}`}>
                  {item.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {item.trend}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" />
                  {item.location}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-xs text-green-700 mb-1">Buy Price</p>
                    <p className="font-semibold text-green-900">{item.buyPrice}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-blue-700 mb-1">Sell Price</p>
                    <p className="font-semibold text-blue-900">{item.sellPrice}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500">Updated: 2 hours ago</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredData.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-slate-500">No products found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
