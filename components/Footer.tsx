import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t-4 border-blue-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-xl font-extrabold text-white uppercase tracking-wider mb-6">IndusParts</h3>
                        <p className="text-slate-400 leading-relaxed font-medium">
                            Premium quality industrial machine parts for manufacturing excellence. Engineered for durability and precision.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-6">Quick Links</h3>
                        <ul className="space-y-3 font-medium">
                            <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Products</Link></li>
                            <li><Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-6">Contact Us</h3>
                        <address className="not-italic text-slate-400 space-y-2 font-medium">
                            <p>123 Industrial Area, Phase II</p>
                            <p>Jodhpur, Rajasthan, India</p>
                            <p className="text-white mt-4">Email: <span className="text-blue-400">info@indusparts.com</span></p>
                            <p className="text-white">Phone: <span className="text-blue-400">+91 98765 43210</span></p>
                        </address>
                    </div>
                </div>
                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm font-semibold">
                    &copy; {new Date().getFullYear()} IndusParts. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

