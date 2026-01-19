import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-slate-900 text-white shadow-md border-b-4 border-blue-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-extrabold uppercase tracking-wider text-white">
                    IndusParts
                </Link>
                <nav className="hidden md:flex space-x-8">
                    <Link href="/" className="text-slate-300 hover:text-white font-bold uppercase text-sm tracking-wide transition-colors">
                        Home
                    </Link>
                    <Link href="/products" className="text-slate-300 hover:text-white font-bold uppercase text-sm tracking-wide transition-colors">
                        Products
                    </Link>
                    <Link href="/blog" className="text-slate-300 hover:text-white font-bold uppercase text-sm tracking-wide transition-colors">
                        Blog
                    </Link>
                    <Link href="/contact" className="text-slate-300 hover:text-white font-bold uppercase text-sm tracking-wide transition-colors">
                        Contact
                    </Link>
                </nav>
                <div className="md:hidden">
                    {/* Mobile menu button placeholder */}
                    <button className="text-white font-bold">MENU</button>
                </div>
            </div>
        </header>
    );
}

