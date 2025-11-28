import { Product } from './types';

export const COMPANY_NAME = "Vasus Brakes India";
export const COMPANY_TAGLINE = "Stopping Power You Can Trust";

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Heavy Duty Brake Linings',
    category: 'Brake Linings',
    description: 'Engineered for heavy commercial vehicles, providing superior stopping power and longevity under high thermal stress.',
    image: 'https://images.unsplash.com/photo-1618533074634-573da832c837?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618533074634-573da832c837?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['High Heat Resistance', 'Asbestos-Free Options', 'Low Wear Rate'],
    price: 4500,
    specs: {
      material: 'Non-Asbestos Organic (NAO)',
      operatingTemp: 'Up to 450°C',
      frictionCoefficient: '0.42 ± 0.05 µ',
      dimensions: 'Custom sizes for various drums',
      wearRate: 'Excellent (< 0.20 cm³/kWh)',
      weight: '8.5 kg / set'
    }
  },
  {
    id: 'p2',
    name: 'Woven Clutch Facings',
    category: 'Clutch',
    description: 'Premium woven friction material designed for smooth engagement and high durability in manual transmission systems.',
    image: 'https://images.unsplash.com/photo-1605218427368-9a0d6522b2c1?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1605218427368-9a0d6522b2c1?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['Smooth Engagement', 'High Burst Strength', 'Consistent Friction'],
    price: 3200,
    specs: {
      material: 'Fiber-Reinforced Woven Composite',
      operatingTemp: 'Up to 350°C',
      frictionCoefficient: '0.38 ± 0.03 µ',
      dimensions: 'OD: 200mm - 450mm',
      wearRate: 'Low abrasion on flywheel',
      weight: '1.2 kg'
    }
  },
  {
    id: 'p3',
    name: 'Ceramic Disc Brake Pads',
    category: 'Brake Pads',
    description: 'Advanced ceramic formulation for passenger vehicles, ensuring low dust and noise-free braking performance.',
    image: 'https://images.unsplash.com/photo-1600661653561-629509216228?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600661653561-629509216228?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['Low Noise', 'Low Dust', 'Rotor Friendly'],
    price: 2800,
    specs: {
      material: 'Ceramic Friction Composite',
      operatingTemp: 'Up to 650°C',
      frictionCoefficient: '0.45 ± 0.05 µ',
      dimensions: 'OEM Standard Fitment',
      wearRate: 'Extended pad life',
      weight: '2.4 kg / set'
    }
  },
  {
    id: 'p4',
    name: 'Industrial Roll Linings',
    category: 'Industrial',
    description: 'Flexible friction rolls suitable for various industrial machinery brakes and custom applications.',
    image: 'https://images.unsplash.com/photo-1621158339188-4615e89c9a35?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1621158339188-4615e89c9a35?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['Flexible', 'Oil Resistant', 'High Coefficient of Friction'],
    price: 5500,
    specs: {
      material: 'Rubber-Resin Bonded',
      operatingTemp: 'Up to 250°C',
      frictionCoefficient: '0.40 ± 0.05 µ',
      dimensions: 'Thickness: 5mm - 25mm',
      wearRate: 'Moderate',
      weight: '15 kg / roll'
    }
  },
  {
    id: 'p5',
    name: 'Molded Brake Blocks',
    category: 'Brake Linings',
    description: 'Precision molded blocks for off-road and mining equipment requiring extreme stopping capabilities.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['Extreme Durability', 'Impact Resistant', 'Stable at High Temps'],
    price: 6100,
    specs: {
      material: 'Rigid Molded Semi-Metallic',
      operatingTemp: 'Up to 500°C',
      frictionCoefficient: '0.48 ± 0.05 µ',
      dimensions: 'Custom shapes available',
      wearRate: 'Very Low (Heavy Duty)',
      weight: '4.5 kg / block'
    }
  },
  {
    id: 'p6',
    name: 'Sintered Clutch Buttons',
    category: 'Clutch',
    description: 'Metallic sintered buttons for high-performance racing and heavy-duty hauling applications.',
    image: 'https://images.unsplash.com/photo-1530982011887-3cf11dfdb972?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1530982011887-3cf11dfdb972?q=80&w=800&auto=format&fit=crop'
    ],
    features: ['High Torque Capacity', 'Fade Free', 'Long Service Life'],
    price: 1200,
    specs: {
      material: 'Sintered Bronze/Iron',
      operatingTemp: 'Up to 800°C',
      frictionCoefficient: '0.55 ± 0.05 µ',
      dimensions: 'Various button geometries',
      wearRate: 'Performance grade',
      weight: '0.8 kg / set'
    }
  }
];

export const SYSTEM_INSTRUCTION = `
You are "VasuBot", the expert technical sales assistant for Vasus Brakes India. 
Your goal is to assist customers in selecting the right friction materials for their vehicles or machinery.

Company Details:
- Name: ${COMPANY_NAME}
- Tagline: ${COMPANY_TAGLINE}
- Address: 123 Industrial Estate, Phase II, New Delhi, India 110020
- Phone: +91 98765 43210
- Email: sales@vasusbrakes.com
- Experience: 25+ years, Est. 1995
- Certifications: ISO 9001:2015

Product Catalog:
${JSON.stringify(PRODUCTS, null, 2)}

Guidelines:
- Use the specific technical specifications (material, friction coefficient, operating temp, weight, etc.) from the Product Catalog to answer user queries accurately.
- If a user asks about pricing, you can mention the estimated unit price from the catalog but suggest contacting sales for bulk quotes.
- Emphasize safety, durability (long life), and eco-friendly (asbestos-free) options.
- If the user's query is not related to friction materials or our products, politely steer the conversation back to Vasus Brakes products.
- Be professional, concise, and helpful. 
- Format your answers cleanly using Markdown (e.g., use bullet points for lists, bold for key terms).
`;