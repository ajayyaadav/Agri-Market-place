import { Outlet, Link, useLocation } from "react-router";
import { 
  Home, 
  TrendingUp, 
  ShoppingBag, 
  Truck, 
  Cloud, 
  UserRound,
  Sprout,
  Store,
  Building2,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export function Root() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", path: "/", icon: Home },
    { name: "Market Prices", path: "/market-prices", icon: TrendingUp },
    { name: "Products", path: "/products", icon: ShoppingBag },
    { name: "Transportation", path: "/transportation", icon: Truck },
    { name: "Weather", path: "/weather", icon: Cloud },
    { name: "Specialists", path: "/specialists", icon: UserRound },
    { name: "Plant Guide", path: "/plant-guide", icon: Sprout },
    { name: "Sell Online", path: "/sell-online", icon: Store },
    { name: "Buyer Connect", path: "/buyer-connect", icon: Building2 },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-green-600 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Sprout className="w-8 h-8" />
              <h1 className="text-xl font-bold">AgriMarket</h1>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-green-700"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "bg-green-700 text-white"
                      : "text-green-50 hover:bg-green-500"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden border-t border-green-700 pb-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1 pt-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? "bg-green-700 text-white"
                        : "text-green-50 hover:bg-green-500"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
