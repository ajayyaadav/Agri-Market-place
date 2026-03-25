import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Search, ShoppingCart, Star } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Products() {
  const [searchTerm, setSearchTerm] = useState("");

  const products = {
    crops: [
      { 
        name: "Premium Wheat", 
        seller: "Rajesh Farms", 
        price: "₹2,200/quintal", 
        rating: 4.8, 
        quantity: "500 quintals",
        image: "https://images.unsplash.com/photo-1721594489316-14f1cfff9566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyYWluJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQzNjA3NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Basmati Rice", 
        seller: "Kumar Agriculture", 
        price: "₹3,800/quintal", 
        rating: 4.9, 
        quantity: "300 quintals",
        image: "https://images.unsplash.com/photo-1721594489316-14f1cfff9566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyYWluJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQzNjA3NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Cotton Bales", 
        seller: "Patel Cotton Co.", 
        price: "₹6,900/quintal", 
        rating: 4.6, 
        quantity: "200 quintals",
        image: "https://images.unsplash.com/photo-1721594489316-14f1cfff9566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyYWluJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQzNjA3NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Sugarcane", 
        seller: "Singh Farms", 
        price: "₹320/quintal", 
        rating: 4.7, 
        quantity: "1000 quintals",
        image: "https://images.unsplash.com/photo-1721594489316-14f1cfff9566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyYWluJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQzNjA3NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
    ],
    vegetables: [
      { 
        name: "Fresh Tomatoes", 
        seller: "Green Valley Farm", 
        price: "₹35/kg", 
        rating: 4.5, 
        quantity: "2000 kg",
        image: "https://images.unsplash.com/photo-1549248581-cf105cd081f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXQlMjBwcm9kdWNlfGVufDF8fHx8MTc3NDQ1MTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Red Onions", 
        seller: "Nashik Farmers", 
        price: "₹32/kg", 
        rating: 4.7, 
        quantity: "3000 kg",
        image: "https://images.unsplash.com/photo-1549248581-cf105cd081f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXQlMjBwcm9kdWNlfGVufDF8fHx8MTc3NDQ1MTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Potatoes", 
        seller: "Agra Agriculture", 
        price: "₹22/kg", 
        rating: 4.6, 
        quantity: "5000 kg",
        image: "https://images.unsplash.com/photo-1549248581-cf105cd081f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXQlMjBwcm9kdWNlfGVufDF8fHx8MTc3NDQ1MTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Cauliflower", 
        seller: "Organic Greens", 
        price: "₹28/kg", 
        rating: 4.8, 
        quantity: "1500 kg",
        image: "https://images.unsplash.com/photo-1549248581-cf105cd081f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXQlMjBwcm9kdWNlfGVufDF8fHx8MTc3NDQ1MTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
    ],
    fruits: [
      { 
        name: "Alphonso Mangoes", 
        seller: "Ratnagiri Exports", 
        price: "₹75/kg", 
        rating: 5.0, 
        quantity: "800 kg",
        image: "https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZydWl0cyUyMGZyZXNofGVufDF8fHx8MTc3NDQ1MTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Fresh Bananas", 
        seller: "Theni Banana Co.", 
        price: "₹40/dozen", 
        rating: 4.6, 
        quantity: "5000 dozen",
        image: "https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZydWl0cyUyMGZyZXNofGVufDF8fHx8MTc3NDQ1MTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Pomegranates", 
        seller: "Maharashtra Fruits", 
        price: "₹85/kg", 
        rating: 4.8, 
        quantity: "1200 kg",
        image: "https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZydWl0cyUyMGZyZXNofGVufDF8fHx8MTc3NDQ1MTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Apples (Shimla)", 
        seller: "Himachal Orchards", 
        price: "₹120/kg", 
        rating: 4.9, 
        quantity: "600 kg",
        image: "https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZydWl0cyUyMGZyZXNofGVufDF8fHx8MTc3NDQ1MTk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
    ],
    dairy: [
      { 
        name: "Fresh Cow Milk", 
        seller: "Amul Dairy", 
        price: "₹45/liter", 
        rating: 4.9, 
        quantity: "10000 liters",
        image: "https://images.unsplash.com/photo-1630086443087-ba126864a2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGZhcm0lMjBtaWxrJTIwY293c3xlbnwxfHx8fDE3NzQ0NTE5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Pure Desi Ghee", 
        seller: "Punjab Dairy", 
        price: "₹500/kg", 
        rating: 5.0, 
        quantity: "500 kg",
        image: "https://images.unsplash.com/photo-1630086443087-ba126864a2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGZhcm0lMjBtaWxrJTIwY293c3xlbnwxfHx8fDE3NzQ0NTE5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Fresh Paneer", 
        seller: "Mother Dairy", 
        price: "₹300/kg", 
        rating: 4.7, 
        quantity: "800 kg",
        image: "https://images.unsplash.com/photo-1630086443087-ba126864a2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGZhcm0lMjBtaWxrJTIwY293c3xlbnwxfHx8fDE3NzQ0NTE5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
      { 
        name: "Curd (Dahi)", 
        seller: "Verka Dairy", 
        price: "₹60/kg", 
        rating: 4.6, 
        quantity: "2000 kg",
        image: "https://images.unsplash.com/photo-1630086443087-ba126864a2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMGZhcm0lMjBtaWxrJTIwY293c3xlbnwxfHx8fDE3NzQ0NTE5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      },
    ],
  };

  const ProductCard = ({ product }: { product: any }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="relative h-48 overflow-hidden rounded-t-lg">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-3 right-3 bg-green-600">
            <Star className="w-3 h-3 mr-1 fill-white" />
            {product.rating}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
        <p className="text-sm text-slate-600 mb-3">by {product.seller}</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Price:</span>
            <span className="font-semibold text-green-600">{product.price}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Available:</span>
            <span className="text-sm font-medium">{product.quantity}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button className="flex-1 bg-green-600 hover:bg-green-700">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Buy Now
        </Button>
        <Button variant="outline" className="flex-1">
          Contact Seller
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Products Marketplace</h1>
        <p className="text-slate-600">Browse and purchase quality agricultural products</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs for Categories */}
      <Tabs defaultValue="crops" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="crops">Crops & Grains</TabsTrigger>
          <TabsTrigger value="vegetables">Vegetables</TabsTrigger>
          <TabsTrigger value="fruits">Fruits</TabsTrigger>
          <TabsTrigger value="dairy">Dairy Products</TabsTrigger>
        </TabsList>

        <TabsContent value="crops" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.crops.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vegetables" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.vegetables.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fruits" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.fruits.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dairy" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.dairy.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
