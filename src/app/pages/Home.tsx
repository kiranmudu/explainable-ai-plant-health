import { Link } from 'react-router';
import { Leaf, Brain, Droplets, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Disease Detection',
      description: 'Advanced CNN model identifies plant diseases with high accuracy and explainable results',
    },
    {
      icon: Droplets,
      title: 'Water Stress Analysis',
      description: 'Detect over-watering and under-watering conditions with intelligent recommendations',
    },
    {
      icon: Leaf,
      title: 'Care Recommendations',
      description: 'Get personalized treatment plans, fertilizer suggestions, and maintenance tips',
    },
    {
      icon: MessageCircle,
      title: 'AI Chat Assistant',
      description: 'Ask questions about plant care, diseases, and agricultural practices anytime',
    },
  ];

  const benefits = [
    'Real-time disease classification',
    'Visual symptom highlighting',
    'Confidence scores for predictions',
    'Optimal watering guidelines',
    'Treatment do\'s and don\'ts',
    'Instant expert advice via chat',
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <div 
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.unsplash.com/photo-1656740840031-41cb3bc73c01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHBsYW50cyUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc3NjY3NTU1Mnww&ixlib=rb-4.1.0&q=80&w=1080)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <Leaf className="w-5 h-5 text-green-300" />
              <span className="text-white">Explainable AI for Agriculture</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Plant Health Assessment
              <br />
              <span className="text-green-300">Made Intelligent</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Advanced AI system for early disease detection, water stress analysis, 
              and smart care recommendations with transparent, explainable results
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/analysis"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
              >
                Start Analysis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold border-2 border-white/30 transition-all"
              >
                View Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Comprehensive Plant Health Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to maintain healthy crops and maximize yield
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all"
              >
                <div className="bg-green-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(22, 163, 74, 0.9), rgba(5, 150, 105, 0.9)), url(https://images.unsplash.com/photo-1662453661411-989a39f64734?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwY3JvcCUyMGxlYXZlc3xlbnwxfHx8fDE3NzY2NzU1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Why Choose PlantCare AI?
              </h2>
              <p className="text-xl text-green-100 mb-8">
                Our system combines cutting-edge AI technology with agricultural expertise 
                to provide accurate, actionable insights for better plant health management.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-white/20 backdrop-blur-sm p-1 rounded-full">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border-2 border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Start Guide</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-white text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Upload Leaf Image</h4>
                    <p className="text-green-100">Take a clear photo of the plant leaf</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">AI Analysis</h4>
                    <p className="text-green-100">Our model detects diseases and issues</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white text-green-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Get Recommendations</h4>
                    <p className="text-green-100">Receive treatment plans and care tips</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-br from-green-500 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Protect Your Crops?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Start using PlantCare AI today and ensure healthy, productive plants
          </p>
          <Link
            to="/analysis"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            Begin Your First Analysis
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
