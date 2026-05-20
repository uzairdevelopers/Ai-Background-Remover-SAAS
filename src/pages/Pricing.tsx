import { Check, Zap, Sparkles, Building } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

const Pricing = () => {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for casual creators and testing.',
      features: [
        '5 removals per month',
        'Standard resolution',
        'Community support',
        'Basic AI model'
      ],
      cta: 'Get Started',
      icon: <Zap className="w-6 h-6" />,
      highlight: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/month',
      description: 'For professionals and serious creators.',
      features: [
        'Unlimited removals',
        'Full HD resolution',
        'Priority AI access',
        'Batch processing',
        'Priority email support'
      ],
      cta: 'Start Pro Trial',
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      highlight: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large teams and organizations.',
      features: [
        'Custom API limits',
        'SLA & dedicated support',
        'On-premise deployment',
        'Advanced security',
        'Team management'
      ],
      cta: 'Contact Sales',
      icon: <Building className="w-6 h-6" />,
      highlight: false
    }
  ];

  return (
    <div className="bg-black text-white pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Simple, Transparent <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Pricing</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Choose the plan that's right for you. No hidden fees, cancel anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={cn(
                "relative flex flex-col p-8 rounded-3xl border transition-all duration-300",
                tier.highlight 
                  ? "bg-gradient-to-b from-indigo-600/20 to-black border-indigo-500/50 shadow-[0_0_50px_rgba(79,70,229,0.15)] scale-105 z-10" 
                  : "bg-white/5 border-white/10 hover:border-white/20"
              )}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  {tier.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-sm">{tier.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-bold">{tier.price}</span>
                {tier.period && <span className="text-gray-500 ml-1 text-lg">{tier.period}</span>}
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-center space-x-3 text-sm">
                    <Check className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={cn(
                  "w-full py-4 rounded-xl font-bold transition-all",
                  tier.highlight
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
           <h3 className="text-2xl font-bold mb-10">Frequently Asked Questions</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
              {[
                { q: "How accurate is the background removal?", a: "Our AI is trained on millions of images and achieves 99%+ accuracy even with complex subjects like curly hair or transparent objects." },
                { q: "Can I use the images for commercial projects?", a: "Yes, images processed on the Pro and Enterprise plans include a full commercial usage license." },
                { q: "What file formats do you support?", a: "We support JPG, PNG, and WebP. All processed images are returned as high-quality PNGs with transparency." },
                { q: "Is there a limit on file size?", a: "Free users can upload images up to 10MB, while Pro users can upload up to 25MB per image." }
              ].map((faq, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                   <h4 className="font-bold mb-2 text-indigo-300">{faq.q}</h4>
                   <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
