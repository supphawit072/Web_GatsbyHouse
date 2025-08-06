// component/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { products } from "@/data/product";
import { useState } from "react";

const Sidebar = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // ดึงรายการแบรนด์ที่ไม่ซ้ำกันจากข้อมูลสินค้า
  const brands = Array.from(new Set(products.map((product) => product.brand)));
  
  // ดึงข้อมูลสำหรับตัวกรอง
  const genders = Array.from(new Set(products.map((product) => product.gender)));


  return (
    <aside className={`${isCollapsed ? 'w-16' : 'w-80'} bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 backdrop-blur-sm transition-all duration-300 relative overflow-hidden`}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(6,182,212,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_80%,rgba(168,85,247,0.1),transparent_50%)]"></div>
      
      {/* Collapse Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 z-10"
      >
        <svg
          className={`w-4 h-4 text-white transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="p-6 relative z-10">
        {/* Header */}
        <div className="mb-8">
          {!isCollapsed && (
            <>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
               
              </h2>
             
            </>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mx-auto">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
              </svg>
            </div>
          )}
        </div>

        {/* Brands Filter */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
          
          </div>
          
          {!isCollapsed && (
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className={`flex items-center py-3 px-4 rounded-xl transition-all duration-200 group ${
                    pathname === "/products"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                      : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                  }`}
                >
                  <div className="w-2 h-2 bg-current rounded-full mr-3 opacity-60"></div>
                  <span className="font-medium">ทั้งหมด</span>
                  <span className="ml-auto text-xs bg-slate-700/50 px-2 py-1 rounded-full">
                    {products.length}
                  </span>
                </Link>
              </li>
              {brands.map((brand) => {
                const brandCount = products.filter(p => p.brand === brand).length;
                return (
                  <li key={brand}>
                    <Link
                      href={`/products/${encodeURIComponent(brand)}`}
                      className={`flex items-center py-3 px-4 rounded-xl transition-all duration-200 group ${
                        pathname === `/products/${encodeURIComponent(brand)}`
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25"
                          : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                      }`}
                    >
                      <div className="w-2 h-2 bg-current rounded-full mr-3 opacity-60"></div>
                      <span className="font-medium">{brand}</span>
                      <span className="ml-auto text-xs bg-slate-700/50 px-2 py-1 rounded-full">
                        {brandCount}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </aside>
  );
};

export default Sidebar;