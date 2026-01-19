import { BlogPost } from '@/types';
import Link from 'next/link';

interface BlogCardProps {
    post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
    return (
        <div className="group bg-white border-2 border-slate-200 hover:border-blue-800 transition-all duration-300 flex flex-col h-full">
            <div className="h-48 w-full bg-slate-100 border-b-2 border-slate-100 relative overflow-hidden">
                <img
                    src={post.imageUrl || '/placeholder.jpg'}
                    alt={post.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                />
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">
                    <span>{post.publishedAt}</span>
                    <span className="mx-2 text-blue-400">|</span>
                    <span>{post.author}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3 leading-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-blue-800 transition-colors">
                        {post.title}
                    </Link>
                </h3>
                <p className="text-slate-600 mb-6 flex-1 line-clamp-3 font-medium leading-relaxed">
                    {post.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t-2 border-slate-100 group-hover:border-blue-100 transition-colors">
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="inline-block bg-slate-100 text-slate-700 font-bold px-3 py-1 text-xs uppercase tracking-wide">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

