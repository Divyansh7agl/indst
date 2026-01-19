import { blogPosts } from '@/data/blogs';
import BlogCard from '@/components/BlogCard';

export const metadata = {
    title: 'Blog - IndusParts',
    description: 'Latest insights and news from the industrial manufacturing world.',
};

export default function BlogPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Industrial Insights</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    News, trends, and technical articles from our engineering team.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}
