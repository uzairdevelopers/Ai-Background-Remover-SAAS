import { motion } from 'framer-motion';
import { 
  Zap, 
  ShieldCheck, 
  Download, 
  Layers, 
  Maximize, 
  Smartphone,
  Cpu,
  Cloud,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Features = () => {
  const featureList = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Instant Processing",
      description: "Our proprietary AI models process images in milliseconds, not minutes. Get your results faster than ever."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
      title: "Precision Edge Detection",
      description: "Advanced neural networks that understand the difference between hair strands and complex backgrounds."
    },
    {
      icon: <Download className="w-8 h-8 text-indigo-400" />,
      title: "High-Resolution Export",
      description: "Support for images up to 25 megapixels. Perfect for print, advertising, and high-end digital use."
    },
    {
      icon: <Layers className="w-8 h-8 text-purple-400" />,
      title: "Batch Processing",
      description: "Upload dozens of images at once and let our cloud handle the heavy lifting while you focus on creativity."
    },
    {
      icon: <Maximize className="w-8 h-8 text-pink-400" />,
      title: "Subject Recognition",
      description: "Intelligently identifies people, animals, products, and vehicles to provide specialized removal logic."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-400" />,
      title: "Mobile Optimized",
      description: "A seamless experience across all devices. Remove backgrounds on the go with our responsive web app."
    }
  ];

  return (
    <div className="bg-black text-white pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            Capabilities
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Powered by Next-Gen <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">AI Technology</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            We've spent years training our models on diverse datasets to ensure the highest quality background removal in the industry.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/5 shadow-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tech Specs */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-[3rem] border border-white/10 p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] rounded-full"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Technical Infrastructure</h2>
              <div className="space-y-6">
                {[
                  { icon: <Cpu className="w-5 h-5" />, title: "NVIDIA H100 GPU Clusters", desc: "Powered by the world's fastest AI chips for near-instant inference." },
                  { icon: <Cloud className="w-5 h-5" />, title: "Global Edge Network", desc: "Low-latency processing via nodes located in 20+ regions worldwide." },
                  { icon: <CheckCircle2 className="w-5 h-5" />, title: "99.9% API Uptime", desc: "Enterprise-grade reliability for your most critical workflows." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="mt-1 bg-white/10 p-2 rounded-lg text-indigo-400">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-white/5 rounded-full border border-white/10 flex items-center justify-center p-8 animate-pulse">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-2xl"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-white rounded-3xl rotate-12 flex items-center justify-center shadow-2xl">
                   <Zap className="w-16 h-16 text-indigo-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <Link
            to="/dashboard"
            className="px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform"
          >
            Start Removing Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Features;
