import React from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { generateWhatsAppLink } from '@/lib/utils';

// Product categories data (same as parent page)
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

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = productCategories.find(cat => cat.slug === params.slug);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <Link href="/custom-stationery-stickers">
            <Button>Back to Categories</Button>
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = `Hi! I'm interested in ${category.title}. Can you help me with custom designs and pricing?`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/custom-stationery-stickers">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Categories</span>
              </Button>
            </Link>
          </div>

          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              <span className="text-pink-500">{category.title}</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {category.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {category.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <a 
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 text-lg">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Order Custom {category.title}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Images Gallery */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Sample <span className="text-purple-500">Designs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get inspired by these sample designs! We can create similar custom designs 
              with your child's name, favorite colors, and themes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.sampleImages.map((image, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img
                    src={image}
                    alt={`${category.title} sample ${index + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm font-medium">Sample Design {index + 1}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Custom Design CTA */}
          <div className="mt-16 text-center bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Love These Designs?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We can create custom versions with your child's name, favorite colors, 
              and any special themes they love. Each design is personalized just for them!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Request Custom Design
                </Button>
              </a>
              <Link href="/quote">
                <Button size="lg" variant="outline">
                  Get Pricing Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}