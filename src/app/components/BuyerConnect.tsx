import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Building2, MapPin, Phone, Mail, Search, Package, TrendingUp } from "lucide-react";

export function BuyerConnect() {
  const [searchTerm, setSearchTerm] = useState("");
  const [buyerType, setBuyerType] = useState("all");
  const [industry, setIndustry] = useState("all");

  const buyers = [
    {
      name: "Amul Dairy Cooperative",
      type: "Dairy Processing",
      industry: "Dairy",
      location: "Anand, Gujarat",
      requirements: ["Milk", "Butter", "Cheese"],
      volume: "10,000+ liters/day",
      rating: 4.9,
      verified: true,
      phone: "+91 2692 258506",
      email: "procurement@amul.coop",
      description: "Leading dairy cooperative looking for consistent milk suppliers.",
    },
    {
      name: "ITC Limited - Foods Division",
      type: "Food Processing",
      industry: "Food Manufacturing",
      location: "Multiple locations",
      requirements: ["Wheat", "Rice", "Spices", "Fruits", "Vegetables"],
      volume: "5,000+ tonnes/month",
      rating: 4.8,
      verified: true,
      phone: "+91 33 2288 9371",
      email: "agriprocurement@itc.in",
      description: "Major FMCG company sourcing agricultural produce for food products.",
    },
    {
      name: "Parle Agro",
      type: "Beverage Manufacturing",
      industry: "Food & Beverage",
      location: "Mumbai, Maharashtra",
      requirements: ["Fruits", "Sugar", "Mango Pulp"],
      volume: "2,000+ tonnes/month",
      rating: 4.7,
      verified: true,
      phone: "+91 22 6693 8500",
      email: "sourcing@parleagro.com",
      description: "Leading beverage company sourcing fruits and pulp for juice production.",
    },
    {
      name: "Mother Dairy",
      type: "Dairy Processing",
      industry: "Dairy",
      location: "Delhi NCR",
      requirements: ["Milk", "Cream", "Curd"],
      volume: "8,000+ liters/day",
      rating: 4.8,
      verified: true,
      phone: "+91 11 2649 0011",
      email: "procurement@motherdairy.com",
      description: "Major dairy brand looking for quality milk suppliers in North India.",
    },
    {
      name: "Britannia Industries",
      type: "Bakery & Confectionery",
      industry: "Food Manufacturing",
      location: "Kolkata & Pan India",
      requirements: ["Wheat Flour", "Sugar", "Milk Powder", "Eggs"],
      volume: "3,000+ tonnes/month",
      rating: 4.9,
      verified: true,
      phone: "+91 33 2248 9479",
      email: "rawmaterial@britannia.co.in",
      description: "Leading biscuit and bakery company sourcing quality ingredients.",
    },
    {
      name: "McCain Foods India",
      type: "Frozen Foods",
      industry: "Food Manufacturing",
      location: "Gujarat & Punjab",
      requirements: ["Potatoes", "Vegetables", "Corn"],
      volume: "4,000+ tonnes/month",
      rating: 4.6,
      verified: true,
      phone: "+91 79 6620 1000",
      email: "agrisourcing@mccain.com",
      description: "Global frozen food company sourcing vegetables for processing.",
    },
    {
      name: "Hindustan Unilever",
      type: "FMCG Manufacturing",
      industry: "Food & Personal Care",
      location: "Pan India",
      requirements: ["Tea", "Tomatoes", "Milk", "Palm Oil", "Wheat"],
      volume: "10,000+ tonnes/month",
      rating: 4.9,
      verified: true,
      phone: "+91 22 3980 0000",
      email: "agriprocurement@unilever.com",
      description: "Major FMCG company sourcing diverse agricultural raw materials.",
    },
    {
      name: "PepsiCo India",
      type: "Food & Beverage",
      industry: "Food & Beverage",
      location: "Gurgaon & Multiple locations",
      requirements: ["Potatoes", "Tomatoes", "Corn", "Oats", "Fruits"],
      volume: "6,000+ tonnes/month",
      rating: 4.7,
      verified: true,
      phone: "+91 124 418 2000",
      email: "procurement@pepsico.com",
      description: "Global F&B company with contract farming and direct procurement.",
    },
  ];

  const buyerTypes = ["all", "Dairy Processing", "Food Processing", "Beverage Manufacturing", "FMCG Manufacturing", "Frozen Foods"];
  const industries = ["all", "Dairy", "Food Manufacturing", "Food & Beverage"];

  const filteredBuyers = buyers.filter((buyer) => {
    const matchesSearch = 
      buyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      buyer.requirements.some(req => req.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = buyerType === "all" || buyer.type === buyerType;
    const matchesIndustry = industry === "all" || buyer.industry === industry;
    
    return matchesSearch && matchesType && matchesIndustry;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Connect with Buyers</h1>
        <p className="text-slate-600">Direct connections with factories, industries, and bulk buyers</p>
      </div>

      {/* Info Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Building2 className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Verified Corporate Buyers</h3>
              <p className="text-sm text-blue-800 mb-3">
                Connect directly with leading companies and industries for bulk purchases. 
                All buyers are verified and offer fair market prices with timely payments.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-blue-800">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Better Prices
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Bulk Orders
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Long-term Contracts
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search buyers or products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={buyerType} onValueChange={setBuyerType}>
              <SelectTrigger>
                <SelectValue placeholder="Buyer type" />
              </SelectTrigger>
              <SelectContent>
                {buyerTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === "all" ? "All Types" : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger>
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((ind) => (
                  <SelectItem key={ind} value={ind}>
                    {ind === "all" ? "All Industries" : ind}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Buyers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBuyers.map((buyer, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <CardTitle className="text-xl">{buyer.name}</CardTitle>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{buyer.type}</p>
                  <div className="flex items-center gap-2">
                    {buyer.verified && (
                      <Badge className="bg-green-600">
                        ✓ Verified
                      </Badge>
                    )}
                    <Badge variant="secondary">{buyer.industry}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-700">{buyer.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{buyer.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Package className="w-4 h-4 text-slate-500" />
                  <span>Volume: {buyer.volume}</span>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">Looking For:</p>
                <div className="flex flex-wrap gap-2">
                  {buyer.requirements.map((req, idx) => (
                    <Badge key={idx} variant="outline">
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4" />
                  {buyer.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4" />
                  {buyer.email}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                Contact Buyer
              </Button>
              <Button variant="outline" className="flex-1">
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredBuyers.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-slate-500">No buyers found matching your criteria.</p>
          </CardContent>
        </Card>
      )}

      {/* How it Works */}
      <Card>
        <CardHeader>
          <CardTitle>How Buyer Connect Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Browse Buyers</h3>
              <p className="text-sm text-slate-600">
                Find buyers that match your products and location
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">Contact Buyer</h3>
              <p className="text-sm text-slate-600">
                Reach out via phone or email with your product details
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">Negotiate Deal</h3>
              <p className="text-sm text-slate-600">
                Discuss quantity, quality, pricing and delivery terms
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="font-semibold mb-2">Deliver & Get Paid</h3>
              <p className="text-sm text-slate-600">
                Supply products as agreed and receive timely payment
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
