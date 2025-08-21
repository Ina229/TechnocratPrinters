import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create sample services
  const services = [
    {
      slug: 'business-cards',
      title: 'Business Cards',
      description: 'Professional business cards in various finishes and paper stocks',
      basePrice: 500,
      options: {
        sizes: ['3.5" x 2"', '3.5" x 2.25"'],
        papers: [
          { name: '300 GSM Art Card', priceMultiplier: 1.0 },
          { name: '350 GSM Premium Art', priceMultiplier: 1.2 }
        ],
        finishes: [
          { name: 'Matte Lamination', price: 100 },
          { name: 'Gloss Lamination', price: 100 },
          { name: 'Spot UV', price: 200 },
          { name: 'Foil Stamping', price: 300 }
        ],
        quantities: [
          { min: 100, max: 499, pricePerUnit: 5.0 },
          { min: 500, max: 999, pricePerUnit: 4.0 },
          { min: 1000, max: 4999, pricePerUnit: 3.0 },
          { min: 5000, max: 9999, pricePerUnit: 2.5 }
        ]
      },
      images: ['https://images.pexels.com/photos/6469/red-hands-woman-creative.jpg?auto=compress&cs=tinysrgb&w=800'],
      featured: true
    },
    {
      slug: 'brochures-flyers',
      title: 'Brochures & Flyers',
      description: 'Eye-catching brochures and flyers for marketing campaigns',
      basePrice: 800,
      options: {
        sizes: ['A4', 'A5', 'DL', 'Custom'],
        papers: [
          { name: '170 GSM Art Paper', priceMultiplier: 1.0 },
          { name: '250 GSM Art Card', priceMultiplier: 1.3 }
        ],
        finishes: [
          { name: 'No Finish', price: 0 },
          { name: 'Matte Lamination', price: 150 },
          { name: 'Gloss Lamination', price: 150 }
        ],
        folds: ['No Fold', 'Half Fold', 'Tri-fold', 'Z-fold'],
        quantities: [
          { min: 100, max: 499, pricePerUnit: 8.0 },
          { min: 500, max: 999, pricePerUnit: 6.0 },
          { min: 1000, max: 4999, pricePerUnit: 4.5 }
        ]
      },
      images: ['https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg?auto=compress&cs=tinysrgb&w=800'],
      featured: true
    },
    {
      slug: 'books-catalogues',
      title: 'Books & Catalogues',
      description: 'Perfect bound books, catalogues, and multi-page publications',
      basePrice: 1500,
      options: {
        sizes: ['A4', 'A5', '8.5" x 11"'],
        papers: [
          { name: '80 GSM Book Paper', priceMultiplier: 1.0 },
          { name: '100 GSM Art Paper', priceMultiplier: 1.2 }
        ],
        binding: [
          { name: 'Saddle Stitch', price: 0 },
          { name: 'Perfect Binding', price: 200 },
          { name: 'Spiral Binding', price: 150 }
        ],
        cover: [
          { name: '250 GSM Art Card', price: 100 },
          { name: '300 GSM Art Card', price: 150 }
        ]
      },
      images: ['https://images.pexels.com/photos/159621/open-book-library-education-read-159621.jpeg?auto=compress&cs=tinysrgb&w=800'],
      featured: true
    },
    {
      slug: 'packaging-boxes',
      title: 'Packaging & Boxes',
      description: 'Custom packaging solutions for products and gifts',
      basePrice: 2000,
      options: {
        types: ['Corrugated Box', 'Rigid Box', 'Folding Carton'],
        papers: [
          { name: '3 Ply Corrugated', priceMultiplier: 1.0 },
          { name: '5 Ply Corrugated', priceMultiplier: 1.5 }
        ],
        finishes: [
          { name: 'Plain', price: 0 },
          { name: 'Digital Print', price: 300 },
          { name: 'Offset Print + Lamination', price: 500 }
        ]
      },
      images: ['https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&w=800']
    },
    {
      slug: 'labels-stickers',
      title: 'Labels & Stickers',
      description: 'High-quality labels and stickers for branding and packaging',
      basePrice: 300,
      options: {
        materials: [
          { name: 'Paper Label', priceMultiplier: 1.0 },
          { name: 'Vinyl Sticker', priceMultiplier: 1.5 },
          { name: 'Transparent Film', priceMultiplier: 2.0 }
        ],
        finishes: [
          { name: 'Matte', price: 0 },
          { name: 'Gloss', price: 50 },
          { name: 'Waterproof', price: 100 }
        ]
      },
      images: ['https://images.pexels.com/photos/4792506/pexels-photo-4792506.jpeg?auto=compress&cs=tinysrgb&w=800']
    },
    {
      slug: 'stationery',
      title: 'Stationery',
      description: 'Letterheads, envelopes, and corporate stationery',
      basePrice: 600,
      options: {
        types: ['Letterhead', 'Envelope', 'Notepad'],
        papers: [
          { name: '80 GSM Bond Paper', priceMultiplier: 1.0 },
          { name: '100 GSM Art Paper', priceMultiplier: 1.2 }
        ]
      },
      images: ['https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&w=800']
    }
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service
    });
  }

  // Create sample testimonials
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'Kumar Enterprises',
      quote: 'Exceptional quality and timely delivery. Technocrat Printers has been our go-to printing partner for 3 years.',
      rating: 5,
      featured: true
    },
    {
      name: 'Priya Sharma',
      company: 'Sharma & Associates',
      quote: 'Professional service and competitive pricing. Highly recommend for business printing needs.',
      rating: 5,
      featured: true
    },
    {
      name: 'Amit Gupta',
      company: 'Digital Solutions Pvt Ltd',
      quote: 'Great quality printing with fast turnaround. The team is very responsive and helpful.',
      rating: 5,
      featured: false
    }
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial
    });
  }

  // Create settings
  const settings = [
    {
      key: 'company_info',
      value: {
        name: 'Technocrat Printers Pvt. Ltd.',
        address: 'F-24, Kartarpura Industrial Area, 22 Godam, Jaipur – 302019',
        phone: '+91 98290 11091',
        email: 'info@technocratprinters.in',
        website: 'https://technocratprinters.in',
        facebook: 'https://facebook.com/TechnocratPrinters',
        gst: 'Available',
        established: '1990'
      }
    },
    {
      key: 'business_hours',
      value: {
        monday: '9:00 AM - 7:00 PM',
        tuesday: '9:00 AM - 7:00 PM',
        wednesday: '9:00 AM - 7:00 PM',
        thursday: '9:00 AM - 7:00 PM',
        friday: '9:00 AM - 7:00 PM',
        saturday: '9:00 AM - 6:00 PM',
        sunday: 'Closed'
      }
    },
    {
      key: 'hero_content',
      value: {
        title: 'Modern Printing Technology, Precision Results',
        subtitle: 'Professional printing services in Jaipur with state-of-the-art equipment and expert craftsmanship',
        cta_primary: 'Get Instant Quote',
        cta_secondary: 'Upload Files'
      }
    }
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });