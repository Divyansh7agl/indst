import { blogPosts } from '@/data/blogs';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
    params: {
        slug: string;
    };
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default function BlogDetailPage({ params }: Props) {
    const post = blogPosts.find((p) => p.slug === params.slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto">
                <div className="mb-6 text-sm text-gray-500">
                    <Link href="/blog" className="hover:text-blue-600">← Back to Blog</Link>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                    {post.title}
                </h1>

                <div className="flex items-center text-gray-600 mb-8 border-b pb-8">
                    <span>By {post.author}</span>
                    <span className="mx-4">•</span>
                    <span>{post.publishedAt}</span>
                </div>

                {post.imageUrl && (
                    <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden bg-gray-100">
                        <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div
                    className="prose prose-lg max-w-none text-gray-700"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                <div className="mt-12 pt-8 border-t">
                    <h3 className="text-lg font-bold mb-4">Related Tags</h3>
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}
