export const categories = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Cutting-edge gadgets and audio gear designed for modern life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Elevate your daily carry with high-quality, minimalist essentials.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
  },
  {
    id: 'apparel',
    name: 'Apparel',
    description: 'Premium organic clothing blending absolute comfort and style.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #f1a7a1 0%, #f4c2c2 100%)'
  },
  {
    id: 'home-decor',
    name: 'Home Decor',
    description: 'Thoughtfully crafted objects to transform your living spaces.',
    image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
  }
];

export const products = [
  {
    id: 'p1',
    name: 'Aura Sound Pro ANC Headphones',
    category: 'electronics',
    description: 'Experience absolute acoustic clarity with active noise-cancelling technology, high-fidelity dynamic drivers, and memory-foam ear cushions. Perfect for long travel or focus sessions.',
    price: 299,
    originalPrice: 399,
    discountBadge: '25% OFF',
    rating: 4.8,
    reviewsCount: 124,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Hybrid Active Noise Cancellation (ANC)',
      '40-hour battery life with fast charge',
      'Custom EQ adjustment via mobile companion app',
      'Premium metal headband wrapped in vegan leather'
    ],
    reviews: [
      { id: 'r1', user: 'Sophia Miller', rating: 5, comment: 'The sound quality is outstanding and the noise cancellation blocks out almost all office chatter!', date: '2026-05-12' },
      { id: 'r2', user: 'Liam Peterson', rating: 4, comment: 'Very comfortable for all-day use. Battery life easily lasts me a full week.', date: '2026-05-28' }
    ]
  },
  {
    id: 'p2',
    name: 'Chronos Minimalist Watch',
    category: 'accessories',
    description: 'An elegant timepiece showcasing a minimalist dial, sapphire crystal glass cover, and a premium Italian tanned leather strap. Crafted for versatility and clean aesthetics.',
    price: 189,
    originalPrice: 189,
    discountBadge: null,
    rating: 4.6,
    reviewsCount: 89,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Genuine Italian calfskin leather quick-release strap',
      'Japanese Quartz Movement with 3-year battery',
      '5 ATM Water Resistance (50 meters)',
      'Scratch-resistant synthetic sapphire crystal face'
    ],
    reviews: [
      { id: 'r3', user: 'Evelyn Hayes', rating: 5, comment: 'Stunning watch, looks way more expensive than it is. Complements both casual and formal wear.', date: '2026-04-10' }
    ]
  },
  {
    id: 'p3',
    name: 'Nebula Smart Ultra-Short Projector',
    category: 'electronics',
    description: 'Bring the cinema home. This smart laser projector delivers a breathtaking 120-inch 4K screen projection just inches from your wall, complete with Dolby Atmos built-in sound.',
    price: 1299,
    originalPrice: 1599,
    discountBadge: 'Save $300',
    rating: 4.9,
    reviewsCount: 42,
    stock: 4,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'True 4K UHD resolution with HDR10+ support',
      'Ultra-Short Throw ratio (0.23:1)',
      'Built-in Android TV with Netflix and YouTube streaming',
      'Integrated 40W Harman Kardon speakers'
    ],
    reviews: [
      { id: 'r4', user: 'Marcus Vance', rating: 5, comment: 'Absolute game changer for family movie nights. The brightness is impressive even in daylight!', date: '2026-06-01' }
    ]
  },
  {
    id: 'p4',
    name: 'Luxe Organic Knit Sweater',
    category: 'apparel',
    description: 'Knitted from 100% certified organic cotton, this sweater features a relaxed fit, textured ribbed hems, and a cozy weight. Environmentally friendly and super comfortable.',
    price: 85,
    originalPrice: 110,
    discountBadge: '22% OFF',
    rating: 4.5,
    reviewsCount: 73,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      '100% GOTS certified organic cotton',
      'Mid-weight honeycomb knit pattern',
      'Pre-shrunk for consistent fit over time',
      'Naturally dyed without harmful chemicals'
    ],
    reviews: [
      { id: 'r5', user: 'Chloe Thorne', rating: 4, comment: 'Super soft material and fits nicely. Just follow the washing instructions carefully.', date: '2026-05-15' }
    ]
  },
  {
    id: 'p5',
    name: 'Luna Ceramic Sculpted Vase',
    category: 'home-decor',
    description: 'Individually hand-spun and sculpted, the Luna vase adds architectural interest to any mantel or table. Features a matte sandy texture with modern curves.',
    price: 65,
    originalPrice: 65,
    discountBadge: null,
    rating: 4.7,
    reviewsCount: 36,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Handcrafted ceramic, unique variations',
      'Matte exterior finish, glazed interior (water safe)',
      'Dimensions: 9" Height x 5" Diameter',
      'Wipes clean easily with a damp cloth'
    ],
    reviews: [
      { id: 'r6', user: 'Diana Prince', rating: 5, comment: 'Looks gorgeous with dried pampas grass! Highly recommend for a Japandi aesthetic.', date: '2026-04-22' }
    ]
  },
  {
    id: 'p6',
    name: 'Vanguard Leather Daily Backpack',
    category: 'accessories',
    description: 'Crafted from water-resistant full-grain leather, this daily carry is structured to protect your laptop, tablet, and everyday gear. Features hidden anti-theft pockets.',
    price: 220,
    originalPrice: 260,
    discountBadge: 'Save $40',
    rating: 4.8,
    reviewsCount: 156,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Dedicated padded sleeve fits up to 16" MacBook Pro',
      'Ergonomic air-mesh back panel and shoulder straps',
      'Luggage pass-through strap for seamless travel',
      'Heavy-duty YKK zippers'
    ],
    reviews: [
      { id: 'r7', user: 'Arthur Pendragon', rating: 5, comment: 'Excellent quality leather and plenty of compartments. Extremely satisfied with this purchase.', date: '2026-06-03' }
    ]
  },
  {
    id: 'p7',
    name: 'Solstice Aviator Sunglasses',
    category: 'accessories',
    description: 'Iconic aviator silhouette featuring lightweight titanium frames and high-performance polarized lenses. Provides complete glare reduction and UV protection.',
    price: 135,
    originalPrice: 135,
    discountBadge: null,
    rating: 4.4,
    reviewsCount: 51,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Handcrafted aerospace-grade titanium frame',
      'Polarized scratch-resistant polycarbonate lenses',
      '100% UVA/UVB optical protection',
      'Includes premium leather case and cleaning cloth'
    ],
    reviews: [
      { id: 'r8', user: 'Bruce Wayne', rating: 4, comment: 'Lightweight and the optical clarity is fantastic. Fits my face perfectly.', date: '2026-05-18' }
    ]
  },
  {
    id: 'p8',
    name: 'Zenith Custom Hot-Swap Keyboard',
    category: 'electronics',
    description: 'A 75% layout mechanical keyboard featuring pre-lubed tactile switches, sound-dampening silicone foam, and custom doubleshot PBT keycaps. Built for enthusiasts.',
    price: 165,
    originalPrice: 195,
    discountBadge: 'Sale',
    rating: 4.9,
    reviewsCount: 65,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80'
    ],
    features: [
      'Hot-swappable socket support (3-pin and 5-pin)',
      'Vibrant customizable per-key RGB backlighting',
      'Triple-mode connectivity (Wired, Bluetooth 5.1, 2.4Ghz)',
      'Pre-lubed linear red switches for buttery smooth typing'
    ],
    reviews: [
      { id: 'r9', user: 'Elena Rostova', rating: 5, comment: 'The typing feel and sound are absolutely incredible! Best prebuilt keyboard I have ever bought.', date: '2026-06-08' }
    ]
  }
];

export const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes between 3-5 business days. Express shipping options are available at checkout and deliver within 1-2 business days.'
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day hassle-free return policy. Items must be returned in their original condition and packaging. Pre-paid shipping labels are provided for all qualified returns.'
  },
  {
    question: 'Can I modify or cancel my order after placing it?',
    answer: 'Orders are processed quickly. You can cancel or modify your order within 1 hour of placing it by going to your Order History page or contacting support.'
  },
  {
    question: 'Do your products come with a warranty?',
    answer: 'Yes! All Aura electronic items include a 1-year limited warranty covering manufacturer defects. Accessories and apparel are covered under our satisfaction guarantee.'
  }
];
