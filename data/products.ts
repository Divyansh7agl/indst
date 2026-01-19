import { Product } from '@/types';

export const products: Product[] = [
    {
        id: '1',
        name: 'Industrial Abrasive Blaster',
        description: 'High-performance abrasive blaster for heavy-duty industrial cleaning.',
        category: 'Cleaning Machinery',
        imageUrl: 'https://placehold.co/600x400?text=Abrasive+Blaster', // Placeholder
        features: ['High pressure', 'Durable nozzle', 'Portable design'],
        specifications: {
            'Pressure': '150 PSI',
            'Tank Capacity': '50 Liters',
            'Weight': '45 kg'
        }
    },
    {
        id: '2',
        name: 'Hydraulic Press 50T',
        description: 'Precision hydraulic press for metal forming and assembly.',
        category: 'Hydraulic Machinery',
        imageUrl: 'https://placehold.co/600x400?text=Hydraulic+Press',
        features: ['50 Ton compliance', 'Digital control panel', 'Safety guards'],
        specifications: {
            'Force': '50 Tons',
            'Stroke': '200 mm',
            'Power': '5 kW'
        }
    },
    {
        id: '3',
        name: 'CNC Milling Machine',
        description: 'Automated CNC milling machine for complex parts manufacturing.',
        category: 'CNC Machinery',
        imageUrl: 'https://placehold.co/600x400?text=CNC+Milling',
        features: ['3-axis control', 'High speed spindle', 'Coolant system'],
        specifications: {
            'Spindle Speed': '10,000 RPM',
            'Table Size': '800x400 mm',
            'Accuracy': '0.01 mm'
        }
    }
];
