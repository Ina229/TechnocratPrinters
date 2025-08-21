'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calculator, Upload, MessageCircle, CheckCircle, Award, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateWhatsAppLink } from '@/lib/utils';

export function HeroSection() {
  const whatsappMessage = "Hi Technocrat Printers! I'm interested in your printing services. Can you help me with a quote?";
  
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                <Award className="w-4 h-4 text-accent-600" />
                <span className="font-medium">18+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="font-medium">GST Registered</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded-full shadow-sm">
                <MapPin className="w-4 h-4 text-primary-600" />
                <span className="font-medium">Jaipur Based</span>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Modern Printing 
                <span className="text-primary-600"> Technology</span>,
                <br />
                <span className="text-secondary-600">Precision</span> Results
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Professional printing services in Jaipur with state-of-the-art equipment 
                and expert craftsmanship. From business cards to large-format banners, 
                we deliver exceptional quality every time.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={generateWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="w-full sm:w-auto flex items-center space-x-2 group bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp Us</span>
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">10,000+</div>
                <div className="text-sm text-gray-600 font-medium">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-600">24-48hrs</div>
                <div className="text-sm text-gray-600 font-medium">Quick Turnaround</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-600">100%</div>
                <div className="text-sm text-gray-600 font-medium">Quality Assured</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <Image
                src="/image.png"
                alt="Modern printing press equipment"
                width={1920}
                height={1080}
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              
              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Quality Certified</div>
                    <div className="text-sm text-gray-600">ISO 9001:2015</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">18+ Years</div>
                    <div className="text-sm text-gray-600">Industry Experience</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Background Decorations */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary-100 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary-100 rounded-full opacity-20 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}