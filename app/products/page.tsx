import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export const metadata = {
    title: 'Products - IndusParts',
    description: 'Explore our range of industrial machinery and parts.',
};

export default function ProductsPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Our Products</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    World-class industrial machinery engineered for performance and reliability.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
