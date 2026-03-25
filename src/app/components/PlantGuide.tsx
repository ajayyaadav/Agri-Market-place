import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Sprout, Thermometer, Droplets, Sun, Calendar } from "lucide-react";

export function PlantGuide() {
  const [searchTerm, setSearchTerm] = useState("");

  const plants = {
    kharif: [
      {
        name: "Rice",
        scientificName: "Oryza sativa",
        season: "Kharif (Monsoon)",
        sowingTime: "June - July",
        harvestTime: "October - November",
        temperature: "25-35°C",
        rainfall: "150-200 cm",
        soil: "Clay or Clay Loam",
        duration: "120-150 days",
        states: ["Punjab", "Haryana", "UP", "West Bengal"],
        tips: [
          "Requires standing water for proper growth",
          "Transplanting preferred over direct seeding",
          "Regular weeding in early stages",
        ],
      },
      {
        name: "Cotton",
        scientificName: "Gossypium",
        season: "Kharif (Monsoon)",
        sowingTime: "April - May",
        harvestTime: "September - December",
        temperature: "21-27°C",
        rainfall: "50-100 cm",
        soil: "Black Cotton Soil",
        duration: "180-200 days",
        states: ["Gujarat", "Maharashtra", "Punjab", "Haryana"],
        tips: [
          "Requires warm weather and bright sunshine",
          "Deep ploughing recommended",
          "Regular pest monitoring essential",
        ],
      },
      {
        name: "Sugarcane",
        scientificName: "Saccharum officinarum",
        season: "Kharif (Monsoon)",
        sowingTime: "February - March",
        harvestTime: "December - March",
        temperature: "20-35°C",
        rainfall: "75-150 cm",
        soil: "Loamy Soil",
        duration: "300-365 days",
        states: ["UP", "Maharashtra", "Karnataka", "Tamil Nadu"],
        tips: [
          "Requires heavy irrigation",
          "Apply farmyard manure before planting",
          "Earthing up improves yield",
        ],
      },
      {
        name: "Maize",
        scientificName: "Zea mays",
        season: "Kharif (Monsoon)",
        sowingTime: "June - July",
        harvestTime: "September - October",
        temperature: "21-27°C",
        rainfall: "50-75 cm",
        soil: "Well-drained Loamy",
        duration: "80-120 days",
        states: ["Karnataka", "MP", "Rajasthan", "UP"],
        tips: [
          "Deep tillage improves root development",
          "Sensitive to waterlogging",
          "Zinc application improves yield",
        ],
      },
    ],
    rabi: [
      {
        name: "Wheat",
        scientificName: "Triticum aestivum",
        season: "Rabi (Winter)",
        sowingTime: "October - November",
        harvestTime: "March - April",
        temperature: "10-25°C",
        rainfall: "25-75 cm",
        soil: "Well-drained Loamy",
        duration: "120-150 days",
        states: ["Punjab", "Haryana", "UP", "MP"],
        tips: [
          "Timely sowing is crucial for good yield",
          "Avoid waterlogging",
          "3-4 irrigations required",
        ],
      },
      {
        name: "Mustard",
        scientificName: "Brassica juncea",
        season: "Rabi (Winter)",
        sowingTime: "October - November",
        harvestTime: "February - March",
        temperature: "10-25°C",
        rainfall: "25-40 cm",
        soil: "Sandy Loam",
        duration: "120-150 days",
        states: ["Rajasthan", "Haryana", "MP", "UP"],
        tips: [
          "Responds well to sulfur application",
          "Light irrigation at flowering stage",
          "Harvest when 75% pods turn brown",
        ],
      },
      {
        name: "Gram (Chickpea)",
        scientificName: "Cicer arietinum",
        season: "Rabi (Winter)",
        sowingTime: "October - November",
        harvestTime: "March - April",
        temperature: "20-25°C",
        rainfall: "60-90 cm",
        soil: "Clay Loam",
        duration: "120-150 days",
        states: ["MP", "Rajasthan", "Maharashtra", "UP"],
        tips: [
          "Deep ploughing recommended",
          "Rhizobium culture improves nitrogen fixation",
          "One irrigation at flowering stage",
        ],
      },
      {
        name: "Barley",
        scientificName: "Hordeum vulgare",
        season: "Rabi (Winter)",
        sowingTime: "October - November",
        harvestTime: "March - April",
        temperature: "12-20°C",
        rainfall: "30-50 cm",
        soil: "Well-drained Loamy",
        duration: "120-140 days",
        states: ["Rajasthan", "UP", "Haryana", "Bihar"],
        tips: [
          "More tolerant to salinity than wheat",
          "Requires less water than wheat",
          "Can be grown on marginal lands",
        ],
      },
    ],
    zaid: [
      {
        name: "Watermelon",
        scientificName: "Citrullus lanatus",
        season: "Zaid (Summer)",
        sowingTime: "February - March",
        harvestTime: "May - June",
        temperature: "24-27°C",
        rainfall: "Low",
        soil: "Sandy Loam",
        duration: "70-100 days",
        states: ["Karnataka", "Tamil Nadu", "UP", "Punjab"],
        tips: [
          "Requires warm weather",
          "Regular irrigation essential",
          "Mulching helps moisture retention",
        ],
      },
      {
        name: "Muskmelon",
        scientificName: "Cucumis melo",
        season: "Zaid (Summer)",
        sowingTime: "January - March",
        harvestTime: "April - June",
        temperature: "25-30°C",
        rainfall: "Low",
        soil: "Well-drained Sandy Loam",
        duration: "90-110 days",
        states: ["UP", "Punjab", "Rajasthan", "MP"],
        tips: [
          "Sensitive to frost",
          "Requires adequate drainage",
          "Harvest when fruits slip easily from vine",
        ],
      },
      {
        name: "Cucumber",
        scientificName: "Cucumis sativus",
        season: "Zaid (Summer)",
        sowingTime: "February - March",
        harvestTime: "April - May",
        temperature: "18-24°C",
        rainfall: "Low to Moderate",
        soil: "Well-drained Loamy",
        duration: "55-70 days",
        states: ["Punjab", "Haryana", "UP", "Bihar"],
        tips: [
          "Frequent light irrigation needed",
          "Staking improves fruit quality",
          "Harvest regularly for continuous production",
        ],
      },
    ],
    perennial: [
      {
        name: "Mango",
        scientificName: "Mangifera indica",
        season: "Perennial (Fruiting: March-June)",
        sowingTime: "July - August",
        harvestTime: "March - June",
        temperature: "24-30°C",
        rainfall: "75-250 cm",
        soil: "Well-drained Deep Loamy",
        duration: "3-5 years to fruit",
        states: ["UP", "AP", "Maharashtra", "Karnataka"],
        tips: [
          "Requires well-distributed rainfall",
          "Regular pruning improves yield",
          "Grafted plants preferred",
        ],
      },
      {
        name: "Banana",
        scientificName: "Musa paradisiaca",
        season: "Perennial (Year-round)",
        sowingTime: "Throughout year",
        harvestTime: "12-15 months after planting",
        temperature: "15-35°C",
        rainfall: "100-250 cm",
        soil: "Deep Rich Loamy",
        duration: "12-15 months",
        states: ["Maharashtra", "Tamil Nadu", "Gujarat", "AP"],
        tips: [
          "Requires heavy irrigation",
          "Mulching is beneficial",
          "Remove suckers regularly except replacement",
        ],
      },
      {
        name: "Coconut",
        scientificName: "Cocos nucifera",
        season: "Perennial (Year-round)",
        sowingTime: "Beginning of monsoon",
        harvestTime: "5-7 years after planting",
        temperature: "20-32°C",
        rainfall: "150-250 cm",
        soil: "Well-drained Sandy Loam",
        duration: "5-7 years to fruit",
        states: ["Kerala", "Tamil Nadu", "Karnataka", "AP"],
        tips: [
          "Coastal areas ideal",
          "Regular manuring improves yield",
          "Basin irrigation recommended",
        ],
      },
    ],
  };

  const PlantCard = ({ plant }: { plant: any }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-1">{plant.name}</CardTitle>
            <p className="text-sm italic text-slate-600 mb-3">{plant.scientificName}</p>
            <Badge className="bg-green-600">{plant.season}</Badge>
          </div>
          <Sprout className="w-10 h-10 text-green-600" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Calendar className="w-4 h-4" />
                Sowing Time
              </div>
              <p className="font-medium">{plant.sowingTime}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Calendar className="w-4 h-4" />
                Harvest Time
              </div>
              <p className="font-medium">{plant.harvestTime}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Thermometer className="w-4 h-4" />
                Temperature
              </div>
              <p className="font-medium">{plant.temperature}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Droplets className="w-4 h-4" />
                Rainfall
              </div>
              <p className="font-medium">{plant.rainfall}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Sun className="w-4 h-4" />
                Duration
              </div>
              <p className="font-medium">{plant.duration}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Soil Type</p>
              <p className="font-medium">{plant.soil}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-500 mb-2">Best Growing States</p>
          <div className="flex flex-wrap gap-2">
            {plant.states.map((state: string, idx: number) => (
              <Badge key={idx} variant="outline">
                {state}
              </Badge>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="font-semibold text-sm text-blue-900 mb-2">Growing Tips:</p>
          <ul className="space-y-1">
            {plant.tips.map((tip: string, idx: number) => (
              <li key={idx} className="text-sm text-blue-800 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Plant Growing Guide</h1>
        <p className="text-slate-600">
          Comprehensive guide for seasonal crops with cultivation tips
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Search plants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Season Info */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h3 className="font-semibold text-green-900 mb-1">Kharif Season</h3>
              <p className="text-sm text-green-800">
                Monsoon crops (June - October). Requires good rainfall.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-900 mb-1">Rabi Season</h3>
              <p className="text-sm text-green-800">
                Winter crops (October - March). Requires moderate water.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-900 mb-1">Zaid Season</h3>
              <p className="text-sm text-green-800">
                Summer crops (March - June). Requires irrigation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Seasons */}
      <Tabs defaultValue="kharif" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="kharif">Kharif (Monsoon)</TabsTrigger>
          <TabsTrigger value="rabi">Rabi (Winter)</TabsTrigger>
          <TabsTrigger value="zaid">Zaid (Summer)</TabsTrigger>
          <TabsTrigger value="perennial">Perennial</TabsTrigger>
        </TabsList>

        <TabsContent value="kharif" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plants.kharif.map((plant, index) => (
              <PlantCard key={index} plant={plant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rabi" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plants.rabi.map((plant, index) => (
              <PlantCard key={index} plant={plant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="zaid" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plants.zaid.map((plant, index) => (
              <PlantCard key={index} plant={plant} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="perennial" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plants.perennial.map((plant, index) => (
              <PlantCard key={index} plant={plant} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
