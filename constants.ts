import { Product, Category } from './types';

export const CATEGORIES: Category[] = ['Lighting', 'Fans', 'Wiring', 'Switches', 'Tools', 'Smart Home'];

export const INITIAL_PRODUCTS: Product[] = [
  // --- Original Products ---
  {
    id: 'SKU-001',
    title: 'Syska Smart LED Bulb 9W',
    category: 'Lighting',
    price: 399.00,
    description: 'Wi-Fi enabled smart LED bulb with 16 million colors. Works with Amazon Alexa and Google Assistant. Made for Indian homes.',
    specs: { 'Wattage': '9W', 'Base': 'B22', 'Voltage': '220-240V', 'Lifespan': '25,000 hrs' },
    images: [
      'https://m.media-amazon.com/images/I/61kM56N-zBL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/6115K8K7qZL.jpg'
    ],
    stock: 150,
    featured: true,
  },
  {
    id: 'SKU-002',
    title: 'Crompton HighSpeed Ceiling Fan',
    category: 'Fans',
    price: 2499.00,
    description: 'High-speed anti-dust ceiling fan (1200mm) with aerodynamic blades for superior air delivery in Indian summers.',
    specs: { 'Sweep': '1200mm', 'Speed': '380 RPM', 'Power': '75W', 'Rating': '5 Star' },
    images: [
      'https://www.crompton.co.in/wp-content/uploads/2021/08/Crompton-DuraSpeed-Plus-Antidust-Ceiling-Fan-Brown.webp',
      'https://www.crompton.co.in/wp-content/uploads/2023/11/DuraSpeed-Plus-Antidust-PDP-Image-1.webp'
    ],
    stock: 45,
    featured: true,
  },
  {
    id: 'SKU-003',
    title: 'Havells Finolex Copper Wire',
    category: 'Wiring',
    price: 1850.00,
    description: 'Industrial grade fire-retardant (FR) PVC insulated copper wiring. ISI marked for safety.',
    specs: { 'Length': '90m', 'Gauge': '2.5mm', 'Insulation': 'FR PVC', 'Voltage': '1100V' },
    images: [
      'https://finolex.com/wp-content/uploads/2023/12/finoled_frlsh-banner.jpg',
      'https://m.media-amazon.com/images/I/41Jt24vB5UL.jpg'
    ],
    stock: 200,
    featured: false,
  },
  {
    id: 'SKU-004',
    title: 'Anchor Roma Modular Plate',
    category: 'Switches',
    price: 850.00,
    description: 'Elegant white modular switch board layout with 4 switches and 1 socket. Durable polycarbonate.',
    specs: { 'Modules': '6M', 'Rating': '16A', 'Color': 'White', 'Material': 'Polycarbonate' },
    images: [
      'https://m.media-amazon.com/images/I/61J6p0u115L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/619y7xH3RHL.jpg'
    ],
    stock: 80,
    featured: false,
  },
  {
    id: 'SKU-005',
    title: 'Bosch Professional Drill',
    category: 'Tools',
    price: 4200.00,
    description: 'Variable speed impact drill for concrete, masonry, and wood. Essential kit for every electrician.',
    specs: { 'Power': '600W', 'Chuck': '13mm', 'RPM': '0-2800', 'Warranty': '1 Year' },
    images: [
      'https://m.media-amazon.com/images/I/71R2o5nK6gL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/71XG83L6fUL.jpg'
    ],
    stock: 12,
    featured: true,
  },
  {
    id: 'SKU-006',
    title: 'Philips Indu 10W Batten',
    category: 'Lighting',
    price: 250.00,
    description: 'Energy efficient LED tube light for bright illumination. Glare-free light distribution.',
    specs: { 'Wattage': '10W', 'Length': '1ft', 'CCT': '6500K (Cool Day Light)' },
    images: [
      'https://www.philips.co.in/c-dam/b2c/category-pages/lighting/consumer-lamps/indu-line/indu-line-family/InduLine_Family_Gallery_1.png',
      'https://www.philips.co.in/c-dam/b2c/category-pages/lighting/consumer-lamps/indu-line/indu-line-family/InduLine_Family_Gallery_2.png'
    ],
    stock: 300,
    featured: false,
  },

  // --- Lighting ---
  {
    id: 'LGT-001',
    title: 'LED Ceiling Light 18W',
    category: 'Lighting',
    price: 899.00,
    description: 'Slim round ceiling light for home/office use. Provides bright, uniform lighting for any room.',
    specs: { 'Wattage': '18W', 'Voltage': '220-240V', 'Life Hours': '25000' },
    images: [
      'https://m.media-amazon.com/images/I/61Sj3B474dL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61m019F02cL._AC_UF1000,1000_QL80_.jpg'
    ],
    stock: 50,
    featured: false,
  },
  {
    id: 'LGT-002',
    title: 'LED Tube Light 20W',
    category: 'Lighting',
    price: 350.00,
    description: 'Bright, energy-efficient tube light for rooms and shops. Easy to install.',
    specs: { 'Wattage': '20W', 'Length': '4ft', 'Color': 'Cool Daylight' },
    images: [
      'https://m.media-amazon.com/images/I/61Q6y4V5EaL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61uYgT9K8yL._AC_UF1000,1000_QL80_.jpg'
    ],
    stock: 200,
    featured: false,
  },
  {
    id: 'LGT-003',
    title: 'LED Bulb 9W',
    category: 'Lighting',
    price: 100.00,
    description: 'Standard warm/cool LED bulb with long life. Fits standard B22 sockets.',
    specs: { 'Wattage': '9W', 'Base': 'B22', 'Life': '25000 hrs' },
    images: [
      'https://m.media-amazon.com/images/I/61X-2y207SL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61zL53tJ66L.jpg'
    ],
    stock: 500,
    featured: false,
  },
  {
    id: 'LGT-004',
    title: 'LED Panel Light 24W',
    category: 'Lighting',
    price: 950.00,
    description: 'Square panel light ideal for offices and halls. Sleek recessed design.',
    specs: { 'Wattage': '24W', 'Shape': 'Square', 'Type': 'Recessed' },
    images: [
      'https://m.media-amazon.com/images/I/61sO3tLw7gL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61o7R2p-rQL.jpg'
    ],
    stock: 80,
    featured: false,
  },
  {
    id: 'LGT-005',
    title: 'RGB LED Strip Light (5m)',
    category: 'Lighting',
    price: 1250.00,
    description: 'Decorative multicolor strip for ambience lighting. Includes remote control.',
    specs: { 'Length': '5m', 'Color': 'RGB', 'Control': 'Remote' },
    images: [
      'https://m.media-amazon.com/images/I/71D0g9y+hKL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/717uCj82EWL.jpg'
    ],
    stock: 60,
    featured: true,
  },
  {
    id: 'LGT-006',
    title: 'Flood Light 50W',
    category: 'Lighting',
    price: 1600.00,
    description: 'Outdoor flood light for security and wide-area illumination. IP65 Waterproof.',
    specs: { 'Wattage': '50W', 'IP Rating': 'IP65', 'Application': 'Outdoor' },
    images: [
      'https://m.media-amazon.com/images/I/71Yv0hN77DL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61Xb0N0iEwL.jpg'
    ],
    stock: 40,
    featured: false,
  },

  // --- Fans ---
  {
    id: 'FAN-001',
    title: '56" Ceiling Fan',
    category: 'Fans',
    price: 2499.00,
    description: 'Silent 56-inch ceiling fan with copper motor. Designed for maximum air delivery.',
    specs: { 'Blade Span': '56"', 'RPM': '280', 'Power': '65W' },
    images: [
      'https://m.media-amazon.com/images/I/61iVqg7Gq7L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/718y98tL1ZL.jpg'
    ],
    stock: 20,
    featured: false,
  },
  {
    id: 'FAN-002',
    title: 'Wall Fan 16"',
    category: 'Fans',
    price: 1850.00,
    description: 'Adjustable oscillating wall fan for home and shops. High speed air flow.',
    specs: { 'Sweep': '16"', 'Type': 'Wall Mount', 'Oscillation': 'Yes' },
    images: [
      'https://m.media-amazon.com/images/I/61M6K-f+b3L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/610C350-fAL.jpg'
    ],
    stock: 30,
    featured: false,
  },
  {
    id: 'FAN-003',
    title: 'Exhaust Fan 9"',
    category: 'Fans',
    price: 850.00,
    description: 'Kitchen/bathroom exhaust fan for ventilation. Removes odors effectively.',
    specs: { 'Sweep': '9"', 'Material': 'Plastic/Metal', 'Speed': 'High' },
    images: [
      'https://m.media-amazon.com/images/I/61-9p8-P0zL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61C-S54-e9L.jpg'
    ],
    stock: 100,
    featured: false,
  },
  {
    id: 'FAN-004',
    title: 'Table Fan 12"',
    category: 'Fans',
    price: 1600.00,
    description: 'Compact multi-speed table fan for personal use. Portable and quiet.',
    specs: { 'Sweep': '12"', 'Type': 'Table', 'Speeds': '3' },
    images: [
      'https://m.media-amazon.com/images/I/615a4F1XmHL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/71V2x2iW-kL.jpg'
    ],
    stock: 40,
    featured: false,
  },

  // --- Wiring & Cables ---
  {
    id: 'WR-001',
    title: '2.5mm House Wire (FR PVC)',
    category: 'Wiring',
    price: 3499.00, // Price for 90m roll usually
    description: 'FR PVC insulated copper wire for house wiring. Durable, safe, and flame retardant.',
    specs: { 'Gauge': '2.5mm', 'Material': 'Copper', 'Length': '90m' },
    images: [
      'https://m.media-amazon.com/images/I/61d1eD5cTXL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61F1d+U-NXL.jpg'
    ],
    stock: 100,
    featured: false,
  },
  {
    id: 'WR-002',
    title: '1.5mm Flexible Copper Wire',
    category: 'Wiring',
    price: 950.00,
    description: 'For lights, switches, and low-load wiring. Flexible and durable.',
    specs: { 'Gauge': '1.5mm', 'Type': 'Flexible', 'Length': '90m' },
    images: [
      'https://m.media-amazon.com/images/I/51wXkM0sR0L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/51n2E8-d0OL.jpg'
    ],
    stock: 150,
    featured: false,
  },
  {
    id: 'WR-003',
    title: 'CAT6 Ethernet Cable (20m)',
    category: 'Wiring',
    price: 600.00,
    description: 'High-speed network cable for routers and PCs.',
    specs: { 'Type': 'CAT6', 'Length': '20m', 'Speed': 'Gigabit' },
    images: [
      'https://m.media-amazon.com/images/I/61k9s-1S5LL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61tJ0fC5d7L.jpg'
    ],
    stock: 50,
    featured: false,
  },
  {
    id: 'WR-004',
    title: 'Coaxial Cable 90m',
    category: 'Wiring',
    price: 1100.00,
    description: 'TV/DTH-compatible coaxial cable roll. High signal quality.',
    specs: { 'Length': '90m', 'Type': 'RG6' },
    images: [
      'https://m.media-amazon.com/images/I/51x8G-L2o-L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/516a-rS2bOL.jpg'
    ],
    stock: 40,
    featured: false,
  },
  {
    id: 'WR-005',
    title: 'HDMI Cable 1.5m',
    category: 'Wiring',
    price: 250.00,
    description: 'High-definition HDMI cable for TV and monitor setups. Supports 4K.',
    specs: { 'Length': '1.5m', 'Version': '2.0', 'Support': '4K' },
    images: [
      'https://m.media-amazon.com/images/I/619tQG+t0HL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61z4l-0F7wL.jpg'
    ],
    stock: 100,
    featured: false,
  },

  // --- Switches ---
  {
    id: 'SW-001',
    title: '1-Gang Modular Switch',
    category: 'Switches',
    price: 79.00,
    description: 'Standard 1-gang modular switch, white. Sleek design fitting standard modular plates.',
    specs: { 'Type': 'Modular', 'Color': 'White', 'Rating': '6A' },
    images: [
      'https://m.media-amazon.com/images/I/515R8+V0vJL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/51zX0Y1D1zL.jpg'
    ],
    stock: 500,
    featured: false,
  },
  {
    id: 'SW-002',
    title: '2-Gang Socket Outlet',
    category: 'Switches',
    price: 280.00,
    description: 'Dual-socket power outlet with safety shutters.',
    specs: { 'Modules': '3M', 'Rating': '6A/16A' },
    images: [
      'https://m.media-amazon.com/images/I/612W2e+d3CL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61V+h0q8pGL.jpg'
    ],
    stock: 200,
    featured: false,
  },
  {
    id: 'SW-003',
    title: 'Fan Regulator (Modular)',
    category: 'Switches',
    price: 350.00,
    description: 'Single-module fan speed regulator. Hum-free operation.',
    specs: { 'Modules': '1M', 'Steps': '4/5' },
    images: [
      'https://m.media-amazon.com/images/I/61vBwG8y4dL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61L2iN6YhGL.jpg'
    ],
    stock: 150,
    featured: false,
  },
  {
    id: 'SW-004',
    title: 'Bell Push Switch',
    category: 'Switches',
    price: 180.00,
    description: 'Doorbell switch (white modular design) with indicator symbol.',
    specs: { 'Modules': '1M', 'Type': 'Push' },
    images: [
      'https://m.media-amazon.com/images/I/51N-Yh3t8QL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/51eC5uN5tQL.jpg'
    ],
    stock: 100,
    featured: false,
  },
  {
    id: 'SW-005',
    title: 'USB Power Socket',
    category: 'Switches',
    price: 850.00,
    description: 'Wall socket with dual USB charging ports.',
    specs: { 'USB Output': '5V 2.1A', 'Modules': '2M' },
    images: [
      'https://m.media-amazon.com/images/I/611D328-94L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61o3Bq-tE7L.jpg'
    ],
    stock: 60,
    featured: true,
  },

  // --- Accessories (Mixed Categories) ---
  {
    id: 'ACC-001',
    title: 'Extension Cord 3m (3 Sockets)',
    category: 'Wiring',
    price: 399.00,
    description: 'Heavy-duty 3m extension cord with built-in surge protection and 3 universal sockets.',
    specs: { 'Length': '3m', 'Sockets': '3', 'Surge Protect': 'Yes' },
    images: [
      'https://m.media-amazon.com/images/I/61hXjR0h0XL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61R1s3-8YwL.jpg'
    ],
    stock: 50,
    featured: false,
  },
  {
    id: 'ACC-002',
    title: 'Junction Box 4x4',
    category: 'Wiring',
    price: 60.00,
    description: 'PVC junction box for concealed wiring connections.',
    specs: { 'Size': '4x4 inch', 'Material': 'PVC' },
    images: [
      'https://m.media-amazon.com/images/I/41DqV-fQ4mL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/41K-mG0S2pL.jpg'
    ],
    stock: 300,
    featured: false,
  },
  {
    id: 'ACC-003',
    title: 'Bulb Holder (B22)',
    category: 'Lighting',
    price: 45.00,
    description: 'Standard plastic bulb holder for home use.',
    specs: { 'Type': 'Angle/Batten', 'Base': 'B22' },
    images: [
      'https://m.media-amazon.com/images/I/51w7gYvE6+L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/51y1yYq3c-L.jpg'
    ],
    stock: 400,
    featured: false,
  },
  {
    id: 'ACC-004',
    title: 'Cable Clips (100 pcs)',
    category: 'Tools',
    price: 120.00,
    description: 'Wire management clips for installation. Box of 100.',
    specs: { 'Size': '6mm/8mm', 'Quantity': '100' },
    images: [
      'https://m.media-amazon.com/images/I/51f9M+bK5gL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/51r2X7zL-jL.jpg'
    ],
    stock: 200,
    featured: false,
  },
  {
    id: 'ACC-005',
    title: 'Conduit Pipe 1-Inch',
    category: 'Wiring',
    price: 90.00,
    description: 'Heavy-duty PVC pipe for concealed wiring. Price per 3m length.',
    specs: { 'Diameter': '1 Inch', 'Length': '3m', 'Material': 'PVC' },
    images: [
      'https://m.media-amazon.com/images/I/41B2mE0-Y8L._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/418f71B3v9L.jpg'
    ],
    stock: 500,
    featured: false,
  },

  // --- Security & Smart Home ---
  {
    id: 'SEC-101',
    title: '5MP IP Bullet Camera',
    category: 'Smart Home',
    price: 3499.00,
    description: '5MP outdoor IP bullet camera with night vision. Keep your premises secure 24/7.',
    specs: { 'Resolution': '5MP', 'Night Vision': '30m', 'PoE': 'No' },
    images: [
      'https://m.media-amazon.com/images/I/61U4b2zTfGL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61f-6G3p-7L.jpg'
    ],
    stock: 5,
    featured: true,
  },
  {
    id: 'SEC-102',
    title: '8-Channel DVR',
    category: 'Smart Home',
    price: 5500.00,
    description: 'DVR system supporting up to 8 CCTV cameras. Remote viewing supported.',
    specs: { 'Channels': '8', 'Storage': 'SATA Supported', 'Res': '1080p' },
    images: [
      'https://m.media-amazon.com/images/I/71u-sE0F3WL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/71Yy8-C40bL.jpg'
    ],
    stock: 15,
    featured: false,
  },
  {
    id: 'SEC-103',
    title: 'CCTV Power Adapter 12V',
    category: 'Smart Home',
    price: 450.00,
    description: 'Standard power supply for CCTV setups.',
    specs: { 'Output': '12V 2A', 'Type': 'SMPS' },
    images: [
      'https://m.media-amazon.com/images/I/61z9p9YxKLL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61-mJ8uE7gL.jpg'
    ],
    stock: 80,
    featured: false,
  },
  {
    id: 'PWR-001',
    title: 'Voltage Stabilizer',
    category: 'Smart Home',
    price: 2200.00,
    description: 'Automatic stabilizer for voltage protection (TV/AC).',
    specs: { 'Capacity': '4KVA', 'Type': 'Wall Mount' },
    images: [
      'https://m.media-amazon.com/images/I/614P8E72nQL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/61K5Q-F-2mL.jpg'
    ],
    stock: 30,
    featured: false,
  },
  {
    id: 'PWR-002',
    title: 'UPS 600VA',
    category: 'Smart Home',
    price: 2800.00,
    description: 'Basic UPS for computers and home electronics. 15 min backup.',
    specs: { 'Capacity': '600VA', 'Battery': '12V 7Ah' },
    images: [
      'https://m.media-amazon.com/images/I/71B9KzL98PL._AC_UF1000,1000_QL80_.jpg',
      'https://m.media-amazon.com/images/I/716T-iG3JqL.jpg'
    ],
    stock: 20,
    featured: false,
  }
];