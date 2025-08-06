// app/products/[productId]/page.tsx
import Image from "next/image";
import { products } from "@/data/product";
import { notFound } from "next/navigation";
import AddToCartButton from "@/component/AddToCartButton"; 

interface ProductDetailPageProps {
  params: {
    productId: string;
  };
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ params }) => {
  const { productId } = params;

  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white py-8">
      {/* ปุ่มกลับไปหน้าสินค้าทั้งหมด */}
      <div className="mb-6">
        <a
          href="/products"
          className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-pink-500 rounded-lg hover:bg-pink-600 transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          กลับไปสินค้าทั้งหมด
        </a>
      </div>
      <div className="container mx-auto p-4 md:p-8">
        
        {/* Product Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-pink-300 md:flex">
          {/* Product Image */}
          <div className="md:flex-shrink-0 relative w-full h-80 md:w-1/2 md:h-auto bg-gradient-to-br from-pink-100 to-pink-200">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-300/20 to-pink-400/20 rounded-3xl"></div>
            <img
              src={product.imageUrl}
              alt={product.name}
              className="rounded-3xl md:rounded-r-none p-8 w-full h-full object-cover"
            />
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-3xl"></div>
          </div>

          {/* Product Info */}
          <div className="p-6 md:p-8 flex flex-col justify-between md:w-1/2 text-pink-900">
            <div>
              {/* Product Name */}
              <h1 className="font-bold text-3xl md:text-4xl mb-6 bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                {product.name}
              </h1>

              {/* Product Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center p-3 bg-white/40 rounded-lg border border-pink-300">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-pink-600 font-semibold">แบรนด์:</span>
                    <span className="ml-2">{product.brand}</span>
                  </div>
                </div>

                <div className="flex items-center p-3 bg-white/40 rounded-lg border border-pink-300">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-pink-600 font-semibold">เพช:</span>
                    <span className="ml-2">
                      {product.gender === "men"
                        ? "ผู้"
                        : product.gender === "women"
                        ? "เมีย"
                        : ""}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-4 bg-white/40 rounded-lg border border-pink-300 mb-6">
                <h3 className="text-pink-600 font-semibold mb-2 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  รายละเอียดสินค้า
                </h3>
                <p className="text-pink-900 text-base md:text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center p-3 bg-gradient-to-r from-pink-300/20 to-pink-400/20 rounded-lg border border-pink-300">
                  <svg className="w-5 h-5 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span className="text-sm text-pink-700">Smart Features</span>
                </div>
                <div className="flex items-center p-3 bg-gradient-to-r from-pink-400/20 to-pink-500/20 rounded-lg border border-pink-400/30">
                  <svg className="w-5 h-5 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-sm text-pink-700">Secure Payment</span>
                </div>
                <div className="flex items-center p-3 bg-gradient-to-r from-green-300/20 to-pink-400/20 rounded-lg border border-green-300/30">
                  <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-pink-700">1 Year Warranty</span>
                </div>
                <div className="flex items-center p-3 bg-gradient-to-r from-pink-300/20 to-pink-400/20 rounded-lg border border-pink-300/30">
                  <svg className="w-5 h-5 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-sm text-pink-700">Fast Delivery</span>
                </div>
              </div>
            </div>

            {/* Price and Add to Cart */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-6 p-4 bg-white/40 rounded-lg border border-pink-300">
              <div className="mb-4 md:mb-0">
                <p className="text-pink-700 text-sm mb-1">ราคา</p>
                <span className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
                  ฿{product.price.toLocaleString()}
                </span>
              </div>

              <div className="w-full md:w-auto">
                <AddToCartButton productName={product.name} />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/40 backdrop-blur-lg rounded-xl p-6 border border-pink-300">
            <div className="flex items-center mb-3">
              <svg className="w-6 h-6 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <h3 className="text-pink-600 font-semibold">การชำระเงิน</h3>
            </div>
            <p className="text-pink-900 text-sm">รับประกันการคืนเงิน 30 วัน</p>
          </div>

          <div className="bg-white/40 backdrop-blur-lg rounded-xl p-6 border border-pink-300">
            <div className="flex items-center mb-3">
              <svg className="w-6 h-6 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h3 className="text-pink-600 font-semibold">การจัดส่ง</h3>
            </div>
            <p className="text-pink-900 text-sm">จัดส่งฟรีทั่วประเทศ</p>
          </div>

          <div className="bg-white/40 backdrop-blur-lg rounded-xl p-6 border border-pink-300">
            <div className="flex items-center mb-3">
              <svg className="w-6 h-6 text-pink-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <h3 className="text-pink-600 font-semibold">การสนับสนุน</h3>
            </div>
            <p className="text-pink-900 text-sm">ศูนย์บริการ 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
