// app/products/[productId]/AddToCartButton.tsx
"use client"; // แจ้งให้ Next.js ทราบว่าเป็น Client Component

import React from "react";

interface AddToCartButtonProps {
  productName: string;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ productName }) => {
  const handleAddToCart = () => {
    alert(`เพิ่ม ${productName} ลงตะกร้าแล้ว!`);
  };

  return (
    <button
      className="bg-indigo-600 text-white py-3 px-6 rounded-full hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 text-lg font-semibold"
      onClick={handleAddToCart}
    >
      หยิบใส่ตะกร้า
    </button>
  );
};

export default AddToCartButton;