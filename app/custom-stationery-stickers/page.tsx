import React from 'react';
import Link from 'next/link';
import { Sparkles, Star, Heart, Palette, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { generateWhatsAppLink } from '@/lib/utils';

const productCategories = [
  {
   slug: 'custom-name-labels',
    title: 'Custom Name Labels',
    description: 'Personalized labels for school supplies, water bottles, and lunch boxes',
    image: 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=400',
   features: ['Waterproof', 'Dishwasher Safe', 'Custom Colors', 'Various Sizes'],
   sampleImages: [
     'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/4792506/pexels-photo-4792506.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/1337380/pexels-photo-1337380.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=600'
   ]
  },
  {
   slug: 'fun-sticker-sheets',
    title: 'Fun Sticker Sheets',
    description: 'Colorful sticker collections with themes kids love',
    image: 'https://images.pexels.com/photos/4792506/pexels-photo-4792506.jpeg?auto=compress&cs=tinysrgb&w=400',
   features: ['Animal Themes', 'Educational', 'Reward Stickers', 'Scratch & Sniff'],
   sampleImages: [
     'https://images.pexels.com/photos/4792506/pexels-photo-4792506.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=600',
     'https://images.pexels.com/photos/1337380/pexels-photo-1337380.jpeg?auto=compress&cs=tinysrgb&w=600'
   ]
  }
];

const features = [
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Personalized with your child\'s name, favorite colors, and themes'
  },
  {
    icon: CheckCircle,
    title: 'Premium Quality',
    description: 'High-quality materials that are safe, durable, and long-lasting'
  },
  {
    icon: Star,
    title: 'Quick Turnaround',
    description: 'Fast production and delivery to get your items when you need them'
  },
  {
    icon: Heart,
    title: 'Made with Care',
    description: 'Each item is crafted with attention to detail and love'
  }
];

export default function CustomStationeryStickersPage() {
  const whatsappMessage = "Hi! I'm interested in your new customized stationery and stickers service. Can you help me with options and pricing?";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-16 lg:py-24 relative overflow-hidden">
        {/* New Badge */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-red-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg animate-bounce-gentle">
            🎉 NEW SERVICE LAUNCH!
          </div>
        </div>

        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-200 rounded-full opacity-20 animate-bounce-gentle" />
        <div className="absolute top-32 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-blue-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '2s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative pt-12">
          <div className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
              <span className="text-pink-500">Customized</span> Stationery
              <br />
              & <span className="text-purple-500">Stickers</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Make school time more fun with our brand new collection of personalized stationery and stickers! 
              From custom name labels to fun sticker sheets, we create items that kids absolutely love.
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Child-Safe Materials</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Waterproof Options</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Custom Designs</span>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 text-lg">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Get Started Now
                </Button>
              </a>
              <Link href="/services/kids-stickers">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                  View Kids Stickers
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-pink-500">Product</span> Range
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our exciting new collection of customized stationery and stickers, 
              designed to make every school day special and organized.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {productCategories.map((category, index) => (
              <Link key={category.title} href={`/custom-stationery-stickers/${category.slug}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer">
                <div className="relative">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {category.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-800 text-sm">Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {category.features.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our <span className="text-purple-500">Custom</span> Products?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine quality materials with creative designs to create products that kids love and parents trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-500 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Create Something Special?
          </h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your custom stationery and sticker needs. 
            We'll help bring your ideas to life with our new personalized products!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={generateWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Your Order
              </Button>
            </a>
            <Link href="/quote">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600 px-8 py-4 text-lg">
                Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}