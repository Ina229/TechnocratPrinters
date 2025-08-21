import React from 'react';
import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Static services data to avoid Prisma compatibility issues in WebContainer
const staticServices = [
  {
    id: '1',
    title: 'Business Cards',
    description: 'Professional business cards with premium finishes. Make a lasting first impression with our high-quality printing and design options.',
    basePrice: 500,
    slug: 'business-cards',
    featured: true,
    active: true,
    images: ['https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '2',
    title: 'Brochures & Flyers',
    description: 'Eye-catching brochures and flyers for marketing campaigns. Full-color printing with various paper options and folding styles.',
    basePrice: 1000,
    slug: 'brochures-flyers',
    featured: true,
    active: true,
    images: ['https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '3',
    title: 'Banners & Signage',
    description: 'Large format printing for banners, posters, and outdoor signage. Weather-resistant materials for long-lasting displays.',
    basePrice: 2000,
    slug: 'banners-signage',
    featured: false,
    active: true,
    images: ['https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '4',
    title: 'Wedding Invitations',
    description: 'Elegant wedding invitations with custom designs. Premium paper stocks and finishing options for your special day.',
    basePrice: 1500,
    slug: 'wedding-invitations',
    featured: false,
    active: true,
    images: ['https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '5',
    title: 'Corporate Stationery',
    description: 'Complete corporate identity packages including letterheads, envelopes, and branded materials for professional businesses.',
    basePrice: 3000,
    slug: 'corporate-stationery',
    featured: false,
    active: true,
    images: ['https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '6',
    title: 'Packaging & Labels',
    description: 'Custom packaging solutions and product labels. High-quality printing for retail and commercial packaging needs.',
    basePrice: 2500,
    slug: 'packaging-labels',
    featured: false,
    active: true,
    images: ['https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    id: '7',
    title: 'Customized Kids\' Stickers & Labels',
    description: 'Fun and colorful custom stickers and labels designed specifically for kids. Perfect for school supplies, water bottles, lunch boxes, and more.',
    basePrice: 300,
    slug: 'kids-stickers',
    featured: true,
    active: true,
    images: ['https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
];

export default function ServicesPage() {
  const services = staticServices;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="text-primary-600">Printing</span> Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive printing solutions for all your business needs. 
            From design to delivery, we ensure exceptional quality every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg">Get Custom Quote</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Services will be loaded once the database is connected and seeded.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    {service.images.length > 0 && (
                      <img
                        src={service.images[0]}
                        alt={service.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    )}
                    {service.featured && (
                      <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </div>
                    )}
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <CalendarDays className="w-4 h-4" />
                        <span>Quick turnaround</span>
                      </div>
                    </div>

                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get a custom quote for your printing needs or speak with our experts 
            to find the perfect solution for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button size="lg" variant="secondary">
                Get Free Quote
              </Button>
            </Link>
            <Link href="tel:+919829011091">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-600">
                Call Now: +91 98290 11091
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}