import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, Camera, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { validatePlantImage, detectPlantDisease } from '../utils/diseaseDetection';
import { motion } from 'motion/react';

export function Analysis() {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processImage = async (file: File) => {
    setUploading(true);
    setError(null);
    setPreview(null);

    // Show a temporary preview first
    const tempReader = new FileReader();
    tempReader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    tempReader.readAsDataURL(file);

    // Validate image
    const validation = await validatePlantImage(file);
    
    if (!validation.isValid) {
      setError(validation.message);
      toast.error('Invalid Image', {
        description: validation.message,
        duration: 6000,
      });
      setUploading(false);
      // Keep preview to show what was rejected
      setTimeout(() => {
        setPreview(null);
        setError(null);
      }, 5000);
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      setPreview(imageData);

      // Simulate processing time
      setTimeout(() => {
        // Detect disease
        const result = detectPlantDisease(imageData, file.name);
        
        // Store result in sessionStorage
        sessionStorage.setItem('analysisResult', JSON.stringify(result));
        sessionStorage.setItem('analysisImage', imageData);

        toast.success('Analysis Complete!', {
          description: `Detected: ${result.disease} (${(result.confidence * 100).toFixed(1)}% confidence)`,
        });

        // Navigate to results
        setTimeout(() => {
          navigate('/results');
        }, 1000);
      }, 2000);
    };

    reader.readAsDataURL(file);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      await processImage(files[0]);
    }
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      await processImage(files[0]);
    }
  };

  return (
    <div 
      className="min-h-[calc(100vh-4rem)] relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)), url(https://images.unsplash.com/photo-1580982338091-2e635b5759a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwdGVjaG5vbG9neSUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc2Njc1NTUyfDA&ixlib=rb-4.1.0&q=80&w=1080)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Plant Health Analysis
          </h1>
          <p className="text-xl text-gray-600">
            Upload a clear image of a plant leaf for AI-powered disease detection
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-gray-100"
        >
          {!uploading && !preview && (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-4 border-dashed rounded-xl p-12 transition-all ${
                dragActive
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-300 bg-gray-50 hover:border-green-400 hover:bg-green-50'
              }`}
            >
              <div className="text-center">
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <Upload className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Drop your leaf image here
                </h3>
                <p className="text-gray-600 mb-6">
                  or click to browse from your device
                </p>

                <label className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold cursor-pointer transition-all shadow-lg hover:shadow-xl">
                  <Camera className="w-5 h-5" />
                  Choose Image
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </label>

                <div className="mt-8 grid sm:grid-cols-3 gap-4 text-left">
                  <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm">Clear Image</h4>
                      <p className="text-xs text-gray-600">Take a well-lit, focused photo</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-purple-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm">Close-up</h4>
                      <p className="text-xs text-gray-600">Capture leaf details clearly</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-orange-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm">Single Leaf</h4>
                      <p className="text-xs text-gray-600">Focus on one leaf at a time</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {uploading && (
            <div className="text-center py-16">
              {preview && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-8"
                >
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-w-md mx-auto rounded-xl shadow-lg"
                  />
                </motion.div>
              )}

              {error ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-12 h-12 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-red-600 mb-2">
                      Invalid Input Detected
                    </h3>
                    <p className="text-gray-700 max-w-md mx-auto">
                      {error}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setError(null);
                      setPreview(null);
                      setUploading(false);
                    }}
                    className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                  >
                    Try Another Image
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="w-16 h-16 text-green-500 animate-spin" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Analyzing Your Plant...
                    </h3>
                    <p className="text-gray-600">
                      Our AI is examining the leaf for diseases and health conditions
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 mt-4">
                    {['Preprocessing image...', 'Extracting features...', 'Running CNN model...', 'Detecting patterns...'].map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.5 }}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        {step}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Important Notes</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Only upload images of plant leaves - other images will be rejected</li>
                <li>• Ensure good lighting and focus for accurate results</li>
                <li>• Supported formats: JPG, PNG, WEBP (max 10MB)</li>
                <li>• The AI model is trained on multiple plant species and diseases</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}