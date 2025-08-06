import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    return (
        <nav className="bg-gradient-to-r from-pink-700 via-pink-900 to-pink-700 p-4 text-white shadow-2xl border-b border-pink-500/30 relative">
            <div className="container mx-auto flex justify-between items-center">
                {/* โลโก้ */}
                <div className="flex items-center">
                    <Link href="/" className="text-2xl font-bold hover:text-pink-300 transition-all duration-300 flex items-center group">
                        <span className=" text-white bg-clip-text text-transparent">
                            Gatsby House
                        </span>
                    </Link>
                </div>

                {/* Navigation Menu */}
                <ul className="flex space-x-8">
                    <li>
                        <Link href="/" className="relative group px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center">
                            <svg className="w-4 h-4 mr-2 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            หน้าหลัก
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-pink-600 group-hover:w-full transition-all duration-300"></div>
                        </Link>
                    </li>
                    <li>
                        <Link href="/products" className="relative group px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center">
                            <svg className="w-4 h-4 mr-2 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            สินค้า
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-pink-600 group-hover:w-full transition-all duration-300"></div>
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className="relative group px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center">
                            <svg className="w-4 h-4 mr-2 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            เกี่ยวกับเรา
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-pink-600 group-hover:w-full transition-all duration-300"></div>
                        </Link>
                    </li>
                    <li>
                        <Link href="/cart" className="relative group px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center">
                            <div className="relative">
                                <svg className="w-4 h-4 mr-2 text-pink-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m8.5-5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m8.5 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                                </svg>
                                {/* Cart Badge */}
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-pink-700 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                                    0
                                </span>
                            </div>
                            ตะกร้าสินค้า
                            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-pink-600 group-hover:w-full transition-all duration-300"></div>
                        </Link>
                    </li>
                </ul>
            </div>
            
            {/* Digital Glow Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-pink-500/10 to-transparent pointer-events-none"></div>
        </nav>
    );
}

export default Navbar;
