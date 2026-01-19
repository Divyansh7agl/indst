import { Product } from '@/types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="group bg-white border-2 border-slate-200 hover:border-blue-800 transition-all duration-300 flex flex-col h-full">
            <div className="relative h-48 w-full bg-slate-100 border-b-2 border-slate-100 group-hover:border-blue-800 transition-colors">
                {/* Use a placeholder compatible Image setup or standard img for now if config needed */}
                <img
                    src={product.imageUrl || '/placeholder.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
            </div>
            <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs font-bold text-blue-800 uppercase tracking-widest mb-2">
                    {product.category}
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3 group-hover:text-blue-900 transition-colors">
                    {product.name}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-2 font-medium leading-relaxed">
                    {product.description}
                </p>
                <div className="mt-auto pt-4 border-t-2 border-slate-100 flex justify-between items-center group-hover:border-blue-100 transition-colors">
                    <span className="text-sm font-bold text-slate-500">
                        {Object.keys(product.specifications).length} SPECS
                    </span>
                    <button className="text-blue-800 font-bold text-sm uppercase tracking-wide hover:underline decoration-2 underline-offset-4">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}

