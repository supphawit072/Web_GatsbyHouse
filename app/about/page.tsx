// app/about/page.tsx
import Image from "next/image";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-pink-200/30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-red-400 bg-clip-text text-transparent">
              เกี่ยวกับเรา
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              เราคือศูนย์รวมความรักและความห่วงใยสำหรับสัตว์เลี้ยงทุกชนิด
              ที่ให้บริการอย่างอบอุ่นเหมือนครอบครัว
            </p>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-300 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-red-300 rounded-full opacity-20 animate-pulse delay-1000"></div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-3xl p-8 border border-pink-200 shadow-md">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-red-400 rounded-xl flex items-center justify-center mr-4">
                  🐶
                </div>
                <h2 className="text-3xl font-bold text-pink-600">พันธกิจของเรา</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                เรามุ่งมั่นที่จะดูแลสัตว์เลี้ยงของคุณราวกับเป็นสมาชิกในครอบครัว
                ให้ความรัก ความใส่ใจ และบริการที่ดีที่สุดในทุกขั้นตอน
              </p>
              <div className="flex items-center text-pink-500 font-semibold">
                ❤️ ความสุขของสัตว์คือความภูมิใจของเรา
              </div>
            </div>

            <div className="relative">
              <div className="bg-pink-100 rounded-3xl p-8 border border-pink-300">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-pink-500 mb-2">10K+</div>
                    <div className="text-gray-700">สัตว์เลี้ยงที่เราดูแล</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-400 mb-2">500+</div>
                    <div className="text-gray-700">ลูกค้าที่พึงพอใจ</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-400 mb-2">7</div>
                    <div className="text-gray-700">ปีแห่งความไว้วางใจ</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
                    <div className="text-gray-700">เปิดให้บริการ</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
              ค่านิยมของเรา
            </h2>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">
              สิ่งสำคัญที่เรายึดมั่นในการดูแลสัตว์เลี้ยงอย่างมีความรับผิดชอบและใส่ใจ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-pink-50 p-8 rounded-3xl border hover:shadow-xl transition-all duration-300">
              <div className="text-5xl mb-4">🧠</div>
              <h3 className="text-2xl font-bold text-pink-600 mb-2">ความรู้</h3>
              <p className="text-gray-600">
                ทีมงานเรามีความเชี่ยวชาญในการดูแลสัตว์และให้คำแนะนำอย่างมืออาชีพ
              </p>
            </div>
            <div className="bg-pink-50 p-8 rounded-3xl border hover:shadow-xl transition-all duration-300">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold text-pink-600 mb-2">คุณภาพ</h3>
              <p className="text-gray-600">
                ผลิตภัณฑ์และบริการของเราคัดสรรมาอย่างดีที่สุดเพื่อสัตว์เลี้ยงของคุณ
              </p>
            </div>
            <div className="bg-pink-50 p-8 rounded-3xl border hover:shadow-xl transition-all duration-300">
              <div className="text-5xl mb-4">🫶</div>
              <h3 className="text-2xl font-bold text-pink-600 mb-2">หัวใจบริการ</h3>
              <p className="text-gray-600">
                ให้บริการด้วยใจ ใส่ใจสัตว์เลี้ยงทุกตัวราวกับเป็นของเราเอง
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-pink-100 via-pink-200 to-red-100 rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-6 text-pink-600">
              พร้อมดูแลเพื่อนรักของคุณแล้วหรือยัง?
            </h2>
            <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
              มาร่วมเป็นครอบครัวเดียวกันกับเรา และมอบสิ่งที่ดีที่สุดให้สัตว์เลี้ยงของคุณ
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                ดูบริการของเรา
              </button>
              <button className="border border-pink-500 text-pink-500 px-8 py-4 rounded-xl font-semibold hover:bg-pink-100 transition-all duration-300">
                ติดต่อเรา
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
