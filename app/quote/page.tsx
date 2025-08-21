'use client';

import React, { useState } from 'react';
import { Calculator, MessageCircle, CheckCircle, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { generateWhatsAppLink } from '@/lib/utils';

const services = [
  { value: '', label: 'Select a service...' },
  { value: 'business-cards', label: 'Business Cards' },
  { value: 'brochures-flyers', label: 'Brochures & Flyers' },
  { value: 'books-catalogues', label: 'Books & Catalogues' },
  { value: 'packaging-boxes', label: 'Packaging & Boxes' },
  { value: 'labels-stickers', label: 'Labels & Stickers' },
  { value: 'stationery', label: 'Corporate Stationery' },
  { value: 'banners-signage', label: 'Banners & Signage' },
  { value: 'wedding-invitations', label: 'Wedding Invitations' },
  { value: 'kids-stickers', label: 'Customized Kids\' Stickers & Labels' },
  { value: 'other', label: 'Other (Please specify in description)' }
];

const quantities = [
  { value: '', label: 'Select quantity...' },
  { value: '1-100', label: '1 - 100 pieces' },
  { value: '101-500', label: '101 - 500 pieces' },
  { value: '501-1000', label: '501 - 1,000 pieces' },
  { value: '1001-5000', label: '1,001 - 5,000 pieces' },
  { value: '5000+', label: '5,000+ pieces' },
  { value: 'not-sure', label: 'Not sure yet' }
];

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    quantity: '',
    description: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct WhatsApp message
    const serviceName = services.find(s => s.value === formData.service)?.label || 'Not specified';
    const quantityRange = quantities.find(q => q.value === formData.quantity)?.label || 'Not specified';

    const message = `
🖨️ *QUOTE REQUEST - Technocrat Printers*

👤 *Customer Details:*
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone}
${formData.company ? `• Company: ${formData.company}` : ''}

📋 *Project Details:*
• Service: ${serviceName}
• Quantity: ${quantityRange}

📝 *Description:*
${formData.description || 'No additional details provided'}

---
Please provide a detailed quote for the above requirements. Thank you!
    `.trim();

    // Generate WhatsApp link and open it
    const whatsappLink = generateWhatsAppLink(message);
    window.open(whatsappLink, '_blank');

    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        quantity: '',
        description: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const isFormValid = formData.name && formData.email && formData.phone && formData.service;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <Calculator className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Get Your <span className="text-primary-600">Custom Quote</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Tell us about your printing requirements and we'll provide you with a detailed quote. 
            Our team will respond quickly with competitive pricing and expert recommendations.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <Clock className="w-4 h-4 text-green-600" />
              <span className="font-medium">Quick Response</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <Award className="w-4 h-4 text-primary-600" />
              <span className="font-medium">Expert Advice</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <CheckCircle className="w-4 h-4 text-accent-600" />
              <span className="font-medium">Competitive Pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Quote Request Form</h2>
              <p className="text-gray-600">
                Fill out the form below and we'll send your quote request directly via WhatsApp
              </p>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Full Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                    />
                    <Input
                      label="Email Address *"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number *"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      required
                    />
                    <Input
                      label="Company Name (Optional)"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Project Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Service Required *"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      options={services}
                      required
                    />
                    <Select
                      label="Approximate Quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      options={quantities}
                    />
                  </div>
                  <Textarea
                    label="Project Description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Please describe your printing requirements in detail. Include information about size, paper type, colors, finishing options, timeline, or any special requirements..."
                    rows={6}
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t border-gray-200">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={!isFormValid || isSubmitting}
                    className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>
                      {isSubmitting ? 'Sending to WhatsApp...' : 'Send Quote Request via WhatsApp'}
                    </span>
                  </Button>
                  <p className="text-sm text-gray-500 text-center mt-3">
                    * Required fields. Your request will be sent directly to our WhatsApp for quick response.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Technocrat Printers?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We make getting quotes simple and provide exceptional service every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Response</h3>
              <p className="text-gray-600">
                Get your quote within 24 hours. We understand that time is crucial for your projects.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Guidance</h3>
              <p className="text-gray-600">
                Our experienced team provides recommendations to optimize quality and cost-effectiveness.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-600">
                No hidden costs or surprises. We provide detailed quotes with clear pricing breakdowns.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}