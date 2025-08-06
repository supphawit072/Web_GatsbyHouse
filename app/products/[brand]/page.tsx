import ProductCard from "@/component/cards/ProductCard";
import { products } from "@/data/product";

interface BrandPageProps {
  params: {
    brand: string;
  };
}

export default function BrandProductsPage({ params }: BrandPageProps) {
  const decodedBrand = decodeURIComponent(params.brand);
  const filteredProducts = products.filter(
    (product) => product.brand === decodedBrand
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,114,182,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.1),transparent_50%)]"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(244,114,182,0.3)_25%,rgba(244,114,182,0.3)_26%,transparent_27%,transparent_74%,rgba(244,114,182,0.3)_75%,rgba(244,114,182,0.3)_76%,transparent_77%,transparent),linear-gradient(transparent_24%,rgba(244,114,182,0.3)_25%,rgba(244,114,182,0.3)_26%,transparent_27%,transparent_74%,rgba(244,114,182,0.3)_75%,rgba(244,114,182,0.3)_76%,transparent_77%,transparent)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      <div className="container mx-auto p-6 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-pink-400 mb-8">
          <a href="/" className="hover:text-pink-600 transition-colors">หน้าแรก</a>
          <span className="text-pink-300">›</span>
          <a href="/products" className="hover:text-pink-600 transition-colors">สัตว์เลี้ยง</a>
          <span className="text-pink-300">›</span>
          <span className="text-pink-700 font-semibold">{decodedBrand}</span>
        </nav>

        {/* Brand Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-r from-pink-300/30 to-pink-400/30 rounded-full border border-pink-300 mb-6">
            <span className="text-pink-600 text-sm font-semibold px-4 py-2">
              🐹 {decodedBrand} Collection
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 bg-clip-text text-transparent">
            หนูแกสบี้จาก {decodedBrand}
          </h1>

          <p className="text-xl text-pink-600 max-w-2xl mx-auto mb-8">
            แบรนด์ {decodedBrand} คัดสรรหนูแกสบี้ที่น่ารัก แข็งแรง และขี้เล่น เหมาะสำหรับทุกครอบครัว
          </p>

          {/* Stats */}
          <div className="flex justify-center items-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
              <span className="text-pink-400">{filteredProducts.length} สายพันธุ์</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
              <span className="text-pink-400">สุขภาพดี</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse"></div>
              <span className="text-pink-400">รับประกัน 7 วัน</span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-pink-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-pink-700 mb-4">
              ไม่พบสินค้า
            </h3>
            <p className="text-pink-400 text-lg mb-8">
              ไม่พบสินค้าสำหรับแบรนด์ "{decodedBrand}"
            </p>
            <a
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              กลับไปดูสินค้าทั้งหมด
            </a>
          </div>
        )}

        {/* Brand Features */}
        {filteredProducts.length > 0 && (
          <div className="mt-16 bg-gradient-to-r from-pink-200/60 to-pink-100/60 backdrop-blur-sm rounded-3xl p-8 border border-pink-300/50">
            <h3 className="text-2xl font-bold text-pink-700 mb-6 text-center">
              ทำไมต้องเลือก {decodedBrand}?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="font-semibold text-pink-700 mb-2">สุขภาพแข็งแรง</h4>
                <p className="text-sm text-pink-400">สายพันธุ์ที่ได้รับการดูแลอย่างดี</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h4 className="font-semibold text-pink-700 mb-2">นิสัยน่ารัก ขี้เล่น</h4>
                <p className="text-sm text-pink-400">เหมาะสำหรับเด็กและคนรักสัตว์เลี้ยง</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h4 className="font-semibold text-pink-700 mb-2">บริการหลังการขาย</h4>
                <p className="text-sm text-pink-400">คำแนะนำและดูแลสัตว์เลี้ยงอย่างต่อเนื่อง</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
