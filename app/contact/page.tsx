import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { generateWhatsAppLink } from '@/lib/utils';

export default function ContactPage() {
  const whatsappMessage = "Hi Technocrat Printers! I'd like to discuss my printing requirements. Can you help me?";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-primary-600">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your printing project? We're here to help you every step of the way. 
            Contact us for quotes, questions, or to discuss your requirements.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We're conveniently located in Jaipur and ready to serve all your printing needs. 
                  Reach out to us through any of the channels below.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Our Location</h3>
                        <p className="text-gray-600">
                          F-24, Kartarpura Industrial Area<br />
                          22 Godam, Jaipur – 302019<br />
                          Rajasthan, India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Phone */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-secondary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                        <a 
                          href="tel:+919829011091" 
                          className="text-secondary-600 hover:text-secondary-700 font-medium"
                        >
                          +91 98290 11091
                        </a>
                        <p className="text-gray-600 text-sm mt-1">
                          Monday to Saturday, 9:00 AM - 7:00 PM
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-accent-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                        <a 
                          href="mailto:info@technocratprinters.in" 
                          className="text-accent-600 hover:text-accent-700 font-medium"
                        >
                          info@technocratprinters.in
                        </a>
                        <p className="text-gray-600 text-sm mt-1">
                          We'll respond within 24 hours
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* WhatsApp */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">WhatsApp</h3>
                        <p className="text-gray-600 text-sm mb-3">
                          Get instant responses to your queries
                        </p>
                        <a 
                          href={generateWhatsAppLink(whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                            Chat on WhatsApp
                          </Button>
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Business Hours & Social */}
            <div className="space-y-8">
              {/* Business Hours */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-primary-600" />
                    <span>Business Hours</span>
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { day: 'Monday - Friday', time: '9:00 AM - 7:00 PM' },
                    { day: 'Saturday', time: '9:00 AM - 6:00 PM' },
                    { day: 'Sunday', time: 'Closed' }
                  ].map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-medium text-gray-700">{schedule.day}</span>
                      <span className="text-gray-600">{schedule.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-semibold text-gray-900">Follow Us</h3>
                </CardHeader>
                <CardContent>
                  <a 
                    href="https://facebook.com/TechnocratPrinters" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-3 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <Facebook className="w-6 h-6" />
                    <span>Facebook.com/TechnocratPrinters</span>
                  </a>
                  <p className="text-gray-600 text-sm mt-2">
                    Follow us for updates, printing tips, and special offers
                  </p>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-semibold text-gray-900">Find Us</h3>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Interactive map coming soon</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Search "Technocrat Printers Jaipur" on Google Maps
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get a custom quote today or visit our facility to see our state-of-the-art equipment in action.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={generateWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white flex items-center space-x-2">
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </Button>
            </a>
            <a href="tel:+919829011091">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-600">
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}