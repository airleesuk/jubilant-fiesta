
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "California",
    rating: 5,
    testimonial: "The AquaPure under-sink filter was easy to install and our water tastes amazing now. No more buying bottled water!"
  },
  {
    id: 2,
    name: "Michael Roberts",
    location: "New York",
    rating: 5,
    testimonial: "We installed the whole house filter system and the difference in water quality is incredible. My skin feels better and our appliances are lasting longer."
  },
  {
    id: 3,
    name: "Jennifer Martinez",
    location: "Texas",
    rating: 4,
    testimonial: "The pitcher filter is convenient and effective. My family loves the clean taste of our drinking water now."
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Colorado",
    rating: 5,
    testimonial: "Customer service was exceptional in helping me choose the right filter for my well water. Highly recommend!"
  }
];

const TestimonialsSection = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`h-5 w-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
    ));
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what people love about our water filters.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="tab1" className="w-full">
            <TabsList className="grid grid-cols-4 mb-8">
              <TabsTrigger value="tab1">1</TabsTrigger>
              <TabsTrigger value="tab2">2</TabsTrigger>
              <TabsTrigger value="tab3">3</TabsTrigger>
              <TabsTrigger value="tab4">4</TabsTrigger>
            </TabsList>
            
            {testimonials.map((testimonial, index) => (
              <TabsContent key={testimonial.id} value={`tab${index + 1}`}>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {renderStars(testimonial.rating)}
                    </div>
                    <blockquote className="text-xl italic text-gray-700 mb-4">
                      "{testimonial.testimonial}"
                    </blockquote>
                    <div className="font-medium">
                      <span className="text-aqua-700">{testimonial.name}</span>
                      <span className="text-gray-500"> — {testimonial.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
