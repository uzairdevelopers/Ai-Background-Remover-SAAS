import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Image as ImageIcon, 
  Download,
  Star,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>New: HD Background Removal v2.0</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
            >
              Remove backgrounds <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                instantly with AI.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
            >
              Transform your images in seconds. Professional, pixel-perfect 
              background removal for portraits, products, and more.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
              >
                Explore Features
              </a>
            </motion.div>
          </div>

          {/* Image Comparison Slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-4xl mx-auto relative group"
          >
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10">
              {/* Background Layer (Result) */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200)' }}
              >
                 <div className="absolute inset-0 bg-indigo-500/20 backdrop-blur-3xl"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200" 
                      alt="Result"
                      className="h-[80%] object-contain"
                    />
                 </div>
              </div>

              {/* Foreground Layer (Original) */}
              <div 
                className="absolute inset-0 bg-cover bg-center overflow-hidden"
                style={{ 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200)',
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                }}
              ></div>

              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="flex space-x-0.5">
                    <div className="w-0.5 h-3 bg-black/30 rounded-full"></div>
                    <div className="w-0.5 h-3 bg-black/30 rounded-full"></div>
                  </div>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
            
            {/* Tags */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col space-y-4">
              <div className="bg-black/50 backdrop-blur-md border border-white/10 p-3 rounded-xl animate-bounce">
                <ImageIcon className="text-indigo-400 w-5 h-5" />
              </div>
            </div>
            <div className="absolute -right-6 top-1/4 hidden lg:flex flex-col space-y-4">
              <div className="bg-black/50 backdrop-blur-md border border-white/10 p-3 rounded-xl animate-pulse">
                <Zap className="text-yellow-400 w-5 h-5" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white/5 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why choose ClearCut AI?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              The most advanced background removal technology at your fingertips.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: "Lightning Fast",
                description: "Remove backgrounds in under 5 seconds with our optimized edge network."
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
                title: "Precision Edge Detection",
                description: "Perfectly handle hair, fur, and complex edges with our deep learning model."
              },
              {
                icon: <Download className="w-6 h-6 text-indigo-400" />,
                title: "HD Export",
                description: "Download images in full resolution up to 25MP without losing quality."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-black border border-white/10 hover:border-indigo-500/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-[2.5rem] border border-white/10 p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full"></div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                   <div className="flex items-center space-x-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                   </div>
                   <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">
                     "ClearCut AI has completely transformed our product photography workflow. It's faster and more accurate than anything we've used before."
                   </h2>
                   <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gray-600"></div>
                      <div>
                        <p className="font-bold">Sarah Jenkins</p>
                        <p className="text-gray-400 text-sm">Lead Designer @ EcomFlow</p>
                      </div>
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Auto-correction", "Batch processing", "API Access", "Custom Backgrounds"
                   ].map((item, i) => (
                     <div key={i} className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                        <CheckCircle2 className="text-indigo-400 w-5 h-5" />
                        <span className="font-medium">{item}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full -z-10"></div>
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to transform your images?</h2>
            <p className="text-xl text-gray-400 mb-10">
              Join thousands of creators using ClearCut AI to save time and create professional content.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center space-x-3 px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
