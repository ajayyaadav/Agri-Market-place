import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  TrendingUp, 
  ShoppingBag, 
  Truck, 
  Cloud, 
  UserRound,
  Sprout,
  Store,
  Building2,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Dashboard() {
  const quickStats = [
    { label: "Today's Average Price", value: "₹2,450/quintal", trend: "+5.2%", up: true },
    { label: "Active Listings", value: "1,247", trend: "+12%", up: true },
    { label: "Available Transport", value: "89", trend: "-3%", up: false },
    { label: "Market Locations", value: "156", trend: "+8%", up: true },
  ];

  const topProducts = [
    { name: "Wheat", price: "₹2,200/quintal", change: "+3.5%", location: "Punjab" },
    { name: "Rice (Basmati)", price: "₹3,800/quintal", change: "+2.1%", location: "Haryana" },
    { name: "Tomatoes", price: "₹35/kg", change: "-5.2%", location: "Maharashtra" },
    { name: "Milk", price: "₹45/liter", change: "+1.8%", location: "Gujarat" },
  ];

  const quickLinks = [
    { name: "Market Prices", path: "/market-prices", icon: TrendingUp, color: "bg-blue-500" },
    { name: "Products", path: "/products", icon: ShoppingBag, color: "bg-green-500" },
    { name: "Transportation", path: "/transportation", icon: Truck, color: "bg-orange-500" },
    { name: "Weather", path: "/weather", icon: Cloud, color: "bg-sky-500" },
    { name: "Specialists", path: "/specialists", icon: UserRound, color: "bg-purple-500" },
    { name: "Plant Guide", path: "/plant-guide", icon: Sprout, color: "bg-emerald-500" },
    { name: "Sell Online", path: "/sell-online", icon: Store, color: "bg-pink-500" },
    { name: "Buyer Connect", path: "/buyer-connect", icon: Building2, color: "bg-indigo-500" },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden h-64 shadow-lg">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1623211268529-69c56e303312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXJtZXIlMjBhZ3JpY3VsdHVyYWwlMjBmaWVsZHxlbnwxfHx8fDE3NzQ0NTE5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Agricultural field"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 flex items-center">
          <div className="max-w-2xl px-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Welcome to AgriMarket
            </h2>
            <p className="text-lg text-white/90">
              Connect directly with buyers, check real-time market prices, and grow your agricultural business.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`flex items-center gap-1 text-sm ${stat.up ? "text-green-600" : "text-red-600"}`}>
                  {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.trend}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Products */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Trading Products Today</CardTitle>
            <CardDescription>Most active products in the market</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-slate-500">{product.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{product.price}</p>
                    <p className={`text-sm ${product.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {product.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weather Widget */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="w-5 h-5" />
              Weather Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">28°C</div>
              <p className="text-lg text-slate-600 mb-4">Partly Cloudy</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Humidity</p>
                  <p className="font-semibold">65%</p>
                </div>
                <div>
                  <p className="text-slate-500">Wind</p>
                  <p className="font-semibold">12 km/h</p>
                </div>
                <div>
                  <p className="text-slate-500">Rainfall</p>
                  <p className="font-semibold">0 mm</p>
                </div>
                <div>
                  <p className="text-slate-500">UV Index</p>
                  <p className="font-semibold">6 (High)</p>
                </div>
              </div>
              <Link to="/weather" className="text-blue-600 hover:underline text-sm mt-4 inline-block">
                View 7-day forecast →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Quick Access</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-md transition-shadow border border-slate-200"
              >
                <div className={`${link.color} p-3 rounded-full mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-center">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
