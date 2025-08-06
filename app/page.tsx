import ProductCard from "@/component/cards/ProductCard";
import { products } from "@/data/product";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,114,182,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(244,114,182,0.1),transparent_50%)]"></div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(244,114,182,0.3)_25%,rgba(244,114,182,0.3)_26%,transparent_27%,transparent_74%,rgba(244,114,182,0.3)_75%,rgba(244,114,182,0.3)_76%,transparent_77%,transparent),linear-gradient(transparent_24%,rgba(244,114,182,0.3)_25%,rgba(244,114,182,0.3)_26%,transparent_27%,transparent_74%,rgba(244,114,182,0.3)_75%,rgba(244,114,182,0.3)_76%,transparent_77%,transparent)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      <main className="container mx-auto px-4 py-12 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 bg-clip-text text-transparent leading-tight">
            Gatsby Store
          </h1>

          <p className="text-xl text-pink-600 max-w-2xl mx-auto leading-relaxed">
            ร้านสัตว์เลี้ยงน่ารักพร้อมรอยยิ้มลูกค้า
          </p>
        </div>

        {/* Cuteness Score Banner */}
        <div className="bg-gradient-to-r from-pink-300/40 to-pink-400/40 backdrop-blur-sm rounded-3xl p-8 mb-12 border border-pink-400/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Smile Score */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-pink-700">รอยยิ้มละลายใจ</h3>
                <p className="text-sm text-pink-400">คะแนน: 10/10 💖</p>
              </div>
            </div>

            {/* Fluffy Score */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V7a2 2 0 00-2-2h-4V3H10v2H6a2 2 0 00-2 2v6a2 2 0 002 2h1v5a2 2 0 002 2h6a2 2 0 002-2v-5h1a2 2 0 002-2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-pink-700">ขนนุ่มนิ่มสุดๆ</h3>
                <p className="text-sm text-pink-400">คะแนน: 9.8/10 🐾</p>
              </div>
            </div>

            {/* Charm Score */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-pink-700">เสน่ห์เกินต้าน</h3>
                <p className="text-sm text-pink-400">คะแนน: 11/10 ✨</p>
              </div>
            </div>

          </div>
        </div>

        {/* Products Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-pink-700">
              สินค้าแนะนำ
            </h2>
            <button className="text-pink-600 hover:text-pink-500 transition-colors font-semibold">
              ดูทั้งหมด →
            </button>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-pink-300/20 to-pink-400/20 rounded-3xl p-12 border border-pink-300/40 backdrop-blur-sm">
          <h3 className="text-3xl font-bold text-pink-700 mb-4">
            {/* ว่างไว้ ถ้าต้องการใส่ข้อความ */}
          </h3>
          <p className="text-pink-500 mb-8 max-w-2xl mx-auto">
            {/* ว่างไว้ ถ้าต้องการใส่ข้อความ */}
          </p>
          <button className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-4 px-8 rounded-full font-semibold shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105">
            เริ่มช้อปปิ้ง
          </button>
        </div>
      </main>
    </div>
  );
}
