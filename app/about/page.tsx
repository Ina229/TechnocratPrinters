import React from 'react';
import { Award, Users, Clock, Shield, CheckCircle, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const stats = [
    { icon: Users, label: 'Happy Clients', value: '10,000+', color: 'primary' },
    { icon: Clock, label: 'Years Experience', value: '18+', color: 'secondary' },
    { icon: Award, label: 'Projects Completed', value: '50,000+', color: 'accent' },
    { icon: Shield, label: 'Quality Rating', value: '99.9%', color: 'green' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Every project receives meticulous attention to detail, ensuring perfect results that exceed expectations.'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'We understand deadlines matter. Our efficient processes ensure your projects are completed on time, every time.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous quality control at every stage guarantees consistent, professional results you can trust.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your success is our priority. We work closely with you to bring your vision to life perfectly.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900">
                About <span className="text-primary-600">Technocrat</span>
                <br />
                <span className="text-secondary-600">Printers</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                For over 18 years, we've been Jaipur's trusted printing partner, 
                delivering exceptional quality and service that businesses rely on. 
                From humble beginnings to becoming a leading printing press, 
                our commitment to excellence remains unwavering.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">GST Registered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">ISO Certified</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/image.png"
                alt="Modern printing facility"
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">1990</div>
                  <div className="text-sm text-gray-600">Established</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      stat.color === 'primary' ? 'bg-primary-100' :
                      stat.color === 'secondary' ? 'bg-secondary-100' :
                      stat.color === 'accent' ? 'bg-accent-100' :
                      'bg-green-100'
                    }`}>
                      <Icon className={`w-8 h-8 ${
                        stat.color === 'primary' ? 'text-primary-600' :
                        stat.color === 'secondary' ? 'text-secondary-600' :
                        stat.color === 'accent' ? 'text-accent-600' :
                        'text-green-600'
                      }`} />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Our <span className="text-primary-600">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Established in 1990 by visionary directors <strong>Nisha Mathur</strong> and 
                  <strong> Anil Roop Mathur</strong>, Technocrat Printers began with a simple mission: 
                  to provide exceptional printing services that businesses could depend on.
                </p>
                <p>
                  From our modern facility in Kartarpura Industrial Area, we've grown from a 
                  small printing shop to a comprehensive printing solution provider, serving 
                  thousands of satisfied customers across Jaipur and beyond.
                </p>
                <p>
                  Our investment in state-of-the-art technology, combined with traditional 
                  craftsmanship and a customer-first approach, has made us the trusted choice 
                  for businesses of all sizes.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Printing equipment"
                className="w-full h-48 object-cover rounded-lg"
              />
              <img
                src="https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Quality prints"
                className="w-full h-48 object-cover rounded-lg mt-8"
              />
              <img
                src="https://images.pexels.com/photos/6469/red-hands-woman-creative.jpg?auto=compress&cs=tinysrgb&w=400"
                alt="Business cards"
                className="w-full h-48 object-cover rounded-lg -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/159621/open-book-library-education-read-159621.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Book printing"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-primary-600">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and ensure we deliver 
              the exceptional service our clients expect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Company Information</h2>
              <div className="space-y-4">
                <div>
                  <span className="font-semibold text-gray-700">Company Name:</span>
                  <span className="ml-2 text-gray-600">Technocrat Printers Pvt. Ltd.</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Established:</span>
                  <span className="ml-2 text-gray-600">1990</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Directors:</span>
                  <span className="ml-2 text-gray-600">Nisha Mathur, Anil Roop Mathur</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Registration:</span>
                  <span className="ml-2 text-gray-600">Jaipur, Rajasthan</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Address:</span>
                  <span className="ml-2 text-gray-600">F-24, Kartarpura Industrial Area, 22 Godam, Jaipur – 302019</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
              <ul className="space-y-3">
                {[
                  'State-of-the-art printing equipment',
                  'Experienced and skilled team',
                  'Competitive pricing with no hidden costs',
                  'Fast turnaround times without compromising quality',
                  'Comprehensive quality control processes',
                  'Excellent customer service and support',
                  'Wide range of printing services under one roof',
                  'GST registered and fully compliant business'
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}