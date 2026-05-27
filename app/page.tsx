'use client';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white font-sans">
      <nav className="fixed w-full p-6 flex justify-between items-center z-50 bg-black/50 backdrop-blur-md">
        <h1 className="text-xl font-bold">九江时分秒</h1>
        <div className="space-x-6 text-sm text-gray-300">
          <span>AI技术</span> <span>数据分析</span> <span>软件开发</span>
        </div>
      </nav>

      <section className="h-screen flex flex-col justify-center items-center text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          捕捉每一秒的科技价值
        </motion.h1>
        <p className="text-gray-400 text-lg max-w-lg">
          九江时分秒，以人工智能与大数据驱动企业高效增长。
        </p>
      </section>
    </div>
  );
}
