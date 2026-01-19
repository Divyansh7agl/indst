import { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        title: 'The Future of Industrial Automation',
        slug: 'future-of-industrial-automation',
        excerpt: 'Explore how AI and robotics are transforming the manufacturing landscape.',
        content: '<p>Industrial automation is rapidly evolving...</p>',
        author: 'John Doe',
        publishedAt: '2023-10-15',
        tags: ['Automation', 'Industry 4.0', 'AI'],
        imageUrl: 'https://placehold.co/800x400?text=Automation+Blog'
    },
    {
        id: '2',
        title: 'Maintenance Tips for Hydraulic Presses',
        slug: 'maintenance-tips-hydraulic-presses',
        excerpt: 'Essential maintenance routines to extend the life of your hydraulic machinery.',
        content: '<p>Regular maintenance is key to longevity...</p>',
        author: 'Jane Smith',
        publishedAt: '2023-11-02',
        tags: ['Maintenance', 'Hydraulics', 'Safety'],
        imageUrl: 'https://placehold.co/800x400?text=Maintenance+Blog'
    }
];
