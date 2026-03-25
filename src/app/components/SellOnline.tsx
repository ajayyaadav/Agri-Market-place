import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Plus, Package, Edit, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";

export function SellOnline() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    quality: "",
    quantity: "",
    unit: "",
    price: "",
    description: "",
    location: "",
  });

  const myListings = [
    {
      id: 1,
      name: "Premium Wheat",
      category: "Grain",
      quality: "Grade A",
      quantity: "500",
      unit: "quintals",
      price: "2200",
      location: "Ludhiana, Punjab",
      views: 124,
      inquiries: 8,
      status: "active",
    },
    {
      id: 2,
      name: "Organic Tomatoes",
      category: "Vegetable",
      quality: "Grade A",
      quantity: "2000",
      unit: "kg",
      price: "35",
      location: "Nashik, Maharashtra",
      views: 89,
      inquiries: 12,
      status: "active",
    },
    {
      id: 3,
      name: "Fresh Milk",
      category: "Dairy",
      quality: "Premium",
      quantity: "1000",
      unit: "liters",
      price: "45",
      location: "Anand, Gujarat",
      views: 156,
      inquiries: 15,
      status: "active",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Product listed successfully!");
    setShowForm(false);
    setFormData({
      productName: "",
      category: "",
      quality: "",
      quantity: "",
      unit: "",
      price: "",
      description: "",
      location: "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Sell Online</h1>
          <p className="text-slate-600">List your products and connect with buyers directly</p>
        </div>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus className="w-4 h-4 mr-2" />
          {showForm ? "Cancel" : "Add New Listing"}
        </Button>
      </div>

      {/* Add Listing Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Listing</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name *</Label>
                  <Input
                    id="productName"
                    placeholder="e.g., Premium Wheat"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="grain">Grain</SelectItem>
                      <SelectItem value="vegetable">Vegetable</SelectItem>
                      <SelectItem value="fruit">Fruit</SelectItem>
                      <SelectItem value="dairy">Dairy</SelectItem>
                      <SelectItem value="crop">Crop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quality">Quality Grade *</Label>
                  <Select
                    value={formData.quality}
                    onValueChange={(value) => setFormData({ ...formData, quality: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gradeA">Grade A (Premium)</SelectItem>
                      <SelectItem value="gradeB">Grade B (Good)</SelectItem>
                      <SelectItem value="gradeC">Grade C (Standard)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Ludhiana, Punjab"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="e.g., 500"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit *</Label>
                  <Select
                    value={formData.unit}
                    onValueChange={(value) => setFormData({ ...formData, unit: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilograms (kg)</SelectItem>
                      <SelectItem value="quintal">Quintals</SelectItem>
                      <SelectItem value="ton">Tonnes</SelectItem>
                      <SelectItem value="liter">Liters</SelectItem>
                      <SelectItem value="dozen">Dozen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price per Unit (₹) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="e.g., 2200"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your product quality, certifications, etc."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  <Package className="w-4 h-4 mr-2" />
                  List Product
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Active Listings</p>
              <p className="text-3xl font-bold text-green-600">{myListings.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Total Views</p>
              <p className="text-3xl font-bold text-blue-600">
                {myListings.reduce((sum, item) => sum + item.views, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Total Inquiries</p>
              <p className="text-3xl font-bold text-purple-600">
                {myListings.reduce((sum, item) => sum + item.inquiries, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Listings */}
      <div>
        <h2 className="text-xl font-semibold mb-4">My Listings</h2>
        <div className="space-y-4">
          {myListings.map((listing) => (
            <Card key={listing.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg">{listing.name}</CardTitle>
                      <Badge className="bg-green-600">{listing.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>Category: {listing.category}</span>
                      <span>•</span>
                      <span>Quality: {listing.quality}</span>
                      <span>•</span>
                      <span>{listing.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-3 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Quantity</p>
                    <p className="font-semibold">{listing.quantity} {listing.unit}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-xs text-green-700 mb-1">Price</p>
                    <p className="font-semibold text-green-900">₹{listing.price}/{listing.unit === "quintals" ? "quintal" : listing.unit}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-blue-700 mb-1">Views</p>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4 text-blue-900" />
                      <p className="font-semibold text-blue-900">{listing.views}</p>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <p className="text-xs text-purple-700 mb-1">Inquiries</p>
                    <p className="font-semibold text-purple-900">{listing.inquiries}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  View Inquiries
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Tips for Better Sales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-blue-800">
          <p>• Provide accurate product descriptions and quality grades</p>
          <p>• Update your listings regularly with current availability</p>
          <p>• Respond quickly to buyer inquiries to build trust</p>
          <p>• Use competitive pricing based on market rates</p>
          <p>• Maintain good quality to get positive reviews</p>
        </CardContent>
      </Card>
    </div>
  );
}
