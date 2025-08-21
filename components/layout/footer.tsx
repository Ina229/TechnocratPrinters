import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Facebook, Clock, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image
              src="/image0.jpeg"
              alt="Technocrat Printers Logo"
              width={192}
              height={64}
              className="h-16 w-auto object-contain"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional printing services in Jaipur with state-of-the-art equipment 
              and expert craftsmanship since 1990.
            </p>
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-sm">GST Registered • ISO Certified</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>F-24, Kartarpura Industrial Area</p>
                  <p>22 Godam, Jaipur – 302019</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <a href="tel:+919829011091" className="text-sm hover:text-white transition-colors">
                  +91 98290 11091
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <a href="mailto:info@technocratprinters.in" className="text-sm hover:text-white transition-colors">
                  info@technocratprinters.in
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                'Business Cards',
                'Brochures & Flyers',
                'Books & Catalogues',
                'Packaging & Boxes',
                'Labels & Stickers',
                'Corporate Stationery'
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-white transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Business Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary-400" />
                <span>Mon - Fri: 9:00 AM - 7:00 PM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary-400" />
                <span>Saturday: 9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-primary-400" />
                <span>Sunday: Closed</span>
              </div>
            </div>
            
            <div className="pt-4">
              <a 
                href="https://facebook.com/TechnocratPrinters" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span className="text-sm">Follow us on Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2025 Technocrat Printers Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}