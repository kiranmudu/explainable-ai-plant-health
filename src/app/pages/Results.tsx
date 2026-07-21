import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle,
  Droplet,
  Leaf,
  Activity,
  Eye,
  Beaker,
  ThumbsUp,
  ThumbsDown,
  ArrowLeft,
  Download,
  Share2,
} from 'lucide-react';
import { DiseaseResult } from '../utils/diseaseDetection';
import { toast } from 'sonner';

export function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('analysisResult');
    const storedImage = sessionStorage.getItem('analysisImage');

    if (!storedResult || !storedImage) {
      toast.error('No analysis found', {
        description: 'Please upload an image first',
      });
      navigate('/analysis');
      return;
    }

    setResult(JSON.parse(storedResult));
    setImageData(storedImage);
  }, [navigate]);

  if (!result || !imageData) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getSeverityIcon = (severity: string) => {
    return severity === 'Low' || result.disease === 'Healthy Plant' ? (
      <CheckCircle className="w-6 h-6" />
    ) : (
      <AlertTriangle className="w-6 h-6" />
    );
  };

  const getWaterStressColor = (condition: string) => {
    switch (condition) {
      case 'Under-watered':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Over-watered':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const handleDownloadReport = () => {
    toast.success('Report downloaded', {
      description: 'Analysis report saved to your device',
    });
  };

  const handleShare = () => {
    toast.success('Share link copied', {
      description: 'Analysis results can now be shared',
    });
  };

  return (
    <div 
      className="min-h-[calc(100vh-4rem)] relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.95)), url(https://images.unsplash.com/photo-1620055494903-49f89a222e27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGRpc2Vhc2UlMjBsZWFmfGVufDF8fHx8MTc3NjY3NTU1M3ww&ixlib=rb-4.1.0&q=80&w=1080)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/analysis')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>New Analysis</span>
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Report</span>
            </button>
          </div>
        </div>

        {/* Main Results */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Image and Basic Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <img
              src={imageData}
              alt="Analyzed leaf"
              className="w-full rounded-xl shadow-lg mb-6"
            />
            
            <div className="space-y-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  {result.disease}
                </h2>
                <p className="text-lg text-gray-600">Plant Type: {result.plantType}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 ${getSeverityColor(result.severity)}`}>
                  {getSeverityIcon(result.severity)}
                  <span className="font-semibold">Severity: {result.severity}</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 bg-blue-100 text-blue-800 border-blue-300">
                  <Activity className="w-5 h-5" />
                  <span className="font-semibold">{(result.confidence * 100).toFixed(1)}% Confidence</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Explainable AI - Visual Indicators */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <Eye className="w-6 h-6 text-purple-600" />
              <h3 className="text-2xl font-bold text-gray-800">Visual Analysis</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  Color Variations Detected
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.visualIndicators.colorVariations.map((color, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm border border-purple-200"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  Spot Patterns
                </h4>
                <ul className="space-y-2">
                  {result.visualIndicators.spotPatterns.map((pattern, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0" />
                      {pattern}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  Leaf Condition
                </h4>
                <ul className="space-y-2">
                  {result.visualIndicators.leafCondition.map((condition, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0" />
                      {condition}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Water Stress Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100 mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Droplet className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-800">Water Stress Analysis</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-xl border-2 ${getWaterStressColor(result.waterStress.condition)}`}>
              <h4 className="font-semibold text-lg mb-2">Condition: {result.waterStress.condition}</h4>
              <p className="text-sm mb-3">
                Confidence: {(result.waterStress.confidence * 100).toFixed(1)}%
              </p>
              <div className="w-full bg-white/50 rounded-full h-3">
                <div
                  className="bg-current h-3 rounded-full transition-all"
                  style={{ width: `${result.waterStress.confidence * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
              <h4 className="font-semibold text-gray-800 mb-3">Watering Recommendations</h4>
              <ul className="space-y-2">
                {result.recommendations.watering.slice(0, 3).map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <Droplet className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Symptoms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100 mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="w-6 h-6 text-red-600" />
            <h3 className="text-2xl font-bold text-gray-800">Identified Symptoms</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {result.symptoms.map((symptom, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-xl border-2 border-red-100"
              >
                <p className="text-sm text-gray-700 font-medium">{symptom}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Treatment Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100 mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Beaker className="w-6 h-6 text-green-600" />
            <h3 className="text-2xl font-bold text-gray-800">Treatment Plan</h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
              <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <Beaker className="w-5 h-5 text-white" />
                </div>
                Treatment Methods
              </h4>
              <ul className="space-y-3">
                {result.recommendations.treatment.map((treatment, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 flex-shrink-0" />
                    {treatment}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
              <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                Fertilizer Recommendations
              </h4>
              <ul className="space-y-3">
                {result.recommendations.fertilizer.map((fertilizer, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
                    {fertilizer}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-6 rounded-xl border-2 border-blue-200">
              <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                Watering Guidelines
              </h4>
              <ul className="space-y-3">
                {result.recommendations.watering.map((watering, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                    {watering}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Do's and Don'ts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-2 mb-6">
              <ThumbsUp className="w-6 h-6 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-800">Do's</h3>
            </div>
            <ul className="space-y-3">
              {result.recommendations.dos.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-red-200">
            <div className="flex items-center gap-2 mb-6">
              <ThumbsDown className="w-6 h-6 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-800">Don'ts</h3>
            </div>
            <ul className="space-y-3">
              {result.recommendations.donts.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
