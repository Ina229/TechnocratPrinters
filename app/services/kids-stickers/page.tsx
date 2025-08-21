'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Heart, Palette, MessageCircle, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { generateWhatsAppLink } from '@/lib/utils';

const designCategories = [
  {
    title: 'Animals & Pets',
    description: 'Cute animals, pets, and wildlife designs',
    image: 'https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Puppies & Kittens', 'Farm Animals', 'Safari Animals', 'Ocean Creatures']
  },
  {
    title: 'Superheroes & Characters',
    description: 'Popular characters and superhero themes',
    image: 'https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Custom Superheroes', 'Cartoon Characters', 'Fantasy Creatures', 'Space Heroes']
  },
  {
    title: 'Educational & Learning',
    description: 'Numbers, letters, and educational themes',
    image: 'https://images.pexels.com/photos/1337380/pexels-photo-1337380.jpeg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Alphabet Letters', 'Numbers & Math', 'Science & Nature', 'Geography']
  },
  {
    title: 'Sports & Activities',
    description: 'Sports, games, and activity themes',
    image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Football & Cricket', 'Basketball & Tennis', 'Swimming & Cycling', 'Dance & Music']
  },
  {
    title: 'Princess & Fairy Tales',
    description: 'Magical princesses and fairy tale themes',
    image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Princess Castles', 'Fairy Gardens', 'Unicorns & Magic', 'Royal Crowns']
  },
  {
    title: 'Vehicles & Transport',
    description: 'Cars, trucks, planes, and transportation',
    image: 'https://images.pexels.com/photos/35619/capri-ford-oldtimer-automotive.jpg?auto=compress&cs=tinysrgb&w=400',
    designs: ['Race Cars', 'Fire Trucks', 'Airplanes', 'Trains & Boats']
  }
];

const features = [
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Personalized with your child\'s name and favorite colors'
  },
  {
    icon: CheckCircle,
    title: 'Safe Materials',
    description: 'Non-toxic, child-safe adhesive and materials'
  },
  {
    icon: Star,
    title: 'Waterproof',
    description: 'Durable and waterproof for lunch boxes and water bottles'
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Each design crafted with care for your little ones'
  }
];

export default function KidsStickersPage() {
  const whatsappMessage = "Hi! I'm interested in customized kids' stickers and labels. Can you help me with designs and pricing?";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-16 lg:py-24 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-200 rounded-full opacity-20 animate-bounce-gentle" />
        <div className="absolute top-20 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-blue-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '2s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
              <span className="text-pink-500">Fun</span> & <span className="text-purple-500">Colorful</span>
              <br />
              Kids' <span className="text-blue-500">Stickers</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Make your child's belongings extra special with our custom-designed stickers and labels. 
              Perfect for school supplies, water bottles, lunch boxes, and more!
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Waterproof</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Child-Safe</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="font-medium">Custom Names</span>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 text-lg">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Order Custom Stickers
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Categories */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Choose Your <span className="text-pink-500">Favorite</span> Designs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our popular design categories or tell us about your child's interests 
              for completely custom creations!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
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
                      <h4 className="font-medium text-gray-800 text-sm">Popular Designs:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.designs.map((design, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {design}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Why Kids <span className="text-purple-500">Love</span> Our Stickers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quality materials and fun designs that make every day more colorful!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              How to <span className="text-pink-500">Order</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Getting your custom stickers is easy! Just follow these simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                step: '1',
                title: 'Choose Design',
                description: 'Pick from our categories or describe your custom idea'
              },
              {
                step: '2',
                title: 'Share Details',
                description: 'Tell us your child\'s name, favorite colors, and quantity needed'
              },
              {
                step: '3',
                title: 'Get Your Stickers',
                description: 'We\'ll create and deliver your custom stickers within 3-5 days'
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <a 
              href={generateWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 text-lg mr-4">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Your Order
              </Button>
            </a>
            <Link href="/quote">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                Get Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}