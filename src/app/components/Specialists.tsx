import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Phone, Mail, Star, Award, Clock } from "lucide-react";

export function Specialists() {
  const specialists = [
    {
      name: "Dr. Rajesh Kumar",
      specialty: "Crop Science & Soil Health",
      experience: "15 years",
      rating: 4.9,
      consultations: 2500,
      languages: ["Hindi", "English", "Punjabi"],
      availability: "Available Now",
      phone: "+91 98765 11111",
      email: "rajesh.kumar@agriexpert.com",
      expertise: ["Wheat", "Rice", "Soil Testing", "Pest Management"],
    },
    {
      name: "Dr. Priya Sharma",
      specialty: "Organic Farming & Vegetables",
      experience: "12 years",
      rating: 4.8,
      consultations: 1800,
      languages: ["Hindi", "English", "Marathi"],
      availability: "Available in 2 hours",
      phone: "+91 98765 22222",
      email: "priya.sharma@agriexpert.com",
      expertise: ["Organic Methods", "Tomatoes", "Peppers", "Natural Pesticides"],
    },
    {
      name: "Dr. Amit Patel",
      specialty: "Fruit Cultivation",
      experience: "18 years",
      rating: 5.0,
      consultations: 3200,
      languages: ["Hindi", "English", "Gujarati"],
      availability: "Busy - Next available in 4 hours",
      phone: "+91 98765 33333",
      email: "amit.patel@agriexpert.com",
      expertise: ["Mangoes", "Pomegranates", "Citrus", "Orchard Management"],
    },
    {
      name: "Dr. Sunita Singh",
      specialty: "Dairy & Animal Husbandry",
      experience: "10 years",
      rating: 4.7,
      consultations: 1500,
      languages: ["Hindi", "English"],
      availability: "Available Now",
      phone: "+91 98765 44444",
      email: "sunita.singh@agriexpert.com",
      expertise: ["Cattle Care", "Milk Production", "Feed Management", "Disease Control"],
    },
    {
      name: "Dr. Kiran Reddy",
      specialty: "Irrigation & Water Management",
      experience: "14 years",
      rating: 4.8,
      consultations: 2100,
      languages: ["Hindi", "English", "Telugu", "Tamil"],
      availability: "Available Now",
      phone: "+91 98765 55555",
      email: "kiran.reddy@agriexpert.com",
      expertise: ["Drip Irrigation", "Water Conservation", "Sprinkler Systems"],
    },
    {
      name: "Dr. Mohammed Khan",
      specialty: "Pest & Disease Management",
      experience: "16 years",
      rating: 4.9,
      consultations: 2800,
      languages: ["Hindi", "English", "Urdu"],
      availability: "Available in 1 hour",
      phone: "+91 98765 66666",
      email: "mohammed.khan@agriexpert.com",
      expertise: ["Integrated Pest Management", "Disease Prevention", "Bio-pesticides"],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Agricultural Specialists</h1>
        <p className="text-slate-600">Get expert advice from certified agricultural specialists</p>
      </div>

      {/* Info Banner */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Award className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-green-900 mb-1">Expert Support Available 24/7</h3>
              <p className="text-sm text-green-800">
                Connect with certified agricultural experts for personalized guidance on crops, soil health, 
                pest management, and more. First consultation is free!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Specialists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {specialists.map((specialist, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-1">{specialist.name}</CardTitle>
                  <p className="text-sm text-slate-600 mb-2">{specialist.specialty}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-semibold">{specialist.rating}</span>
                    </div>
                    <Badge variant="secondary">
                      {specialist.consultations}+ consultations
                    </Badge>
                  </div>
                </div>
                <Badge 
                  className={
                    specialist.availability === "Available Now" 
                      ? "bg-green-600" 
                      : specialist.availability.includes("Busy") 
                      ? "bg-red-600" 
                      : "bg-yellow-600"
                  }
                >
                  <Clock className="w-3 h-3 mr-1" />
                  {specialist.availability.includes("Busy") ? "Busy" : "Available"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Experience</p>
                  <p className="font-medium">{specialist.experience}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Languages</p>
                  <p className="text-sm">{specialist.languages.join(", ")}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">Areas of Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {specialist.expertise.map((area, idx) => (
                    <Badge key={idx} variant="outline">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4" />
                  {specialist.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4" />
                  {specialist.email}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                disabled={specialist.availability.includes("Busy")}
              >
                Book Consultation
              </Button>
              <Button variant="outline" className="flex-1">
                Send Message
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">1. Choose Your Specialist</h3>
            <p className="text-sm text-slate-600">
              Browse through our list of certified agricultural experts and select one based on your needs.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">2. Book a Consultation</h3>
            <p className="text-sm text-slate-600">
              Schedule a video call, phone call, or in-person visit at your convenience.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">3. Get Expert Advice</h3>
            <p className="text-sm text-slate-600">
              Discuss your concerns and receive personalized recommendations for your farm.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">4. Follow-Up Support</h3>
            <p className="text-sm text-slate-600">
              Get continued support and follow-up consultations to ensure successful implementation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
