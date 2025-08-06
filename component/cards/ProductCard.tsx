// component/cards/ProductCard.tsx
"use client";

import Link from "next/link";
import { Product } from "@/data/product";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      href={`/products/${encodeURIComponent(product.brand || "unknown")}/${product.id}`}
      className="group relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 cursor-pointer block border border-slate-700/50 backdrop-blur-sm"
    >
      {/* Glowing border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-sm"></div>

      {/* Product image */}
      <div className="relative w-full h-56 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
      </div>

      {/* Product content */}
      <div className="p-6 relative z-10">
        <h3 className="font-bold text-xl mb-3 text-white group-hover:text-cyan-300 transition-colors duration-300">
          {product.name}
        </h3>

        <div className="space-y-2 mb-4">
          <p className="text-slate-300 text-sm flex items-center">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
            <span className="font-semibold text-cyan-400">ร้าน:</span>
            <span className="ml-1 text-white">{product.brand || "ไม่ระบุ"}</span>
          </p>

          <p className="text-slate-300 text-sm flex items-center">
            <span className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"></span>
            <span className="font-semibold text-purple-400">เพศ:</span>
            <span className="ml-1 text-white">
              {product.gender === "men"
                ? "ผู้"
                : product.gender === "women"
                ? "เมีย"
                : ""}
            </span>
          </p>
        </div>

        <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description || "ไม่มีคำอธิบายสินค้า"}
        </p>

        <div className="flex justify-between items-center">
          <div className="text-right">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ฿{product.price.toLocaleString()}
            </div>
          </div>

          <button
            className="relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-6 rounded-full font-semibold shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 group/btn"
            onClick={(e) => {
              e.preventDefault();
              alert(`เพิ่ม ${product.name} ลงตะกร้า!`);
            }}
          >
            <span className="relative z-10 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M13 13v6a2 2 0 002 2h2a2 2 0 002-2v-6M9 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6" />
              </svg>
              เพิ่มลงตะกร้า
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Circuit pattern overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-30"></div>
    </Link>
  );
};

export default ProductCard;
