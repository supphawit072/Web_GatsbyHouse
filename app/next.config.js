// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      domains: [
        'https://cdn.ennxo.com/', // เพิ่มโดเมนนี้
        // เพิ่มโดเมนอื่นๆ ที่คุณอาจใช้ในอนาคตที่นี่
        'https://www.google.com/',
        'https://www.petz.world/'
      ],
    },
  };
  
  module.exports = nextConfig;