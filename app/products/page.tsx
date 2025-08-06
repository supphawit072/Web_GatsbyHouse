import ProductCard from "@/component/cards/ProductCard";
import { products } from "@/data/product";

export default function ProductsPage() {
  // คำนวณค่าต่าง ๆ จาก products
  const totalProducts = products.length;
  const brands = Array.from(new Set(products.map((p) => p.brand || "ไม่ระบุ"))).length;
  const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / (totalProducts || 1);
  const categories = new Set(products.map((p) => p.gender || "unknown")).size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-white relative overflow-hidden">
      {/* พื้นหลัง */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(244,114,182,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(244,114,182,0.1),transparent_50%)]"></div>

      <div className="container mx-auto p-6 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-pink-400 mb-8">
          <a href="/" className="hover:text-pink-600 transition-colors">หน้าแรก</a>
          <span className="text-pink-300">›</span>
          <span className="text-pink-700 font-semibold">แนะนำหนูแกสบี้</span>
        </nav>

        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-gradient-to-r from-pink-300/30 to-pink-400/30 rounded-full border border-pink-300 mb-6">
            <span className="text-pink-600 text-sm font-semibold px-4 py-2">
              🐹 Gatsby Guinea Pig Collection
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-pink-600 to-pink-700 bg-clip-text text-transparent">
            หนูแกสบี้
            <br />
            <span className="text-3xl md:text-4xl font-light text-pink-800">แนะนำสัตว์เลี้ยงสุดน่ารัก</span>
          </h1>

          <p className="text-xl text-pink-600 max-w-2xl mx-auto mb-8">
            รวมหนูแกสบี้พันธุ์ยอดนิยม ขนนุ่ม น่ารัก เลี้ยงง่าย เหมาะกับทุกเพศทุกวัย
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-pink-200/80 to-pink-100/80 backdrop-blur-sm rounded-xl p-6 border border-pink-300/50">
              <div className="text-3xl font-bold text-pink-600 mb-2">{totalProducts}</div>
              <div className="text-sm text-pink-400">สายพันธุ์ทั้งหมด</div>
            </div>
            <div className="bg-gradient-to-br from-pink-200/80 to-pink-100/80 backdrop-blur-sm rounded-xl p-6 border border-pink-300/50">
              <div className="text-3xl font-bold text-pink-600 mb-2">{brands}</div>
              <div className="text-sm text-pink-400">แบรนด์</div>
            </div>
            <div className="bg-gradient-to-br from-pink-200/80 to-pink-100/80 backdrop-blur-sm rounded-xl p-6 border border-pink-300/50">
              <div className="text-3xl font-bold text-pink-600 mb-2">฿{avgPrice.toFixed(0)}</div>
              <div className="text-sm text-pink-400">ราคาเฉลี่ย</div>
            </div>
            <div className="bg-gradient-to-br from-pink-200/80 to-pink-100/80 backdrop-blur-sm rounded-xl p-6 border border-pink-300/50">
              <div className="text-3xl font-bold text-pink-600 mb-2">{categories}</div>
              <div className="text-sm text-pink-400">หมวดหมู่</div>
            </div>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
