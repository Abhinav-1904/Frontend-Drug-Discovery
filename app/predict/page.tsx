'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FlaskConical, 
  Brain, 
  Database, 
  Upload, 
  Loader2,
  BarChart3,
  Atom
} from 'lucide-react'
import Link from 'next/link'
import { PredictionCard } from '@/components/PredictionCard'
import { MolecularImage } from '@/components/MolecularImage'
import { AnalysisPanel } from '@/components/AnalysisPanel'
import { LoadingCard } from '@/components/PredictionCard'
import { FileUpload } from '@/components/FileUpload'

interface PredictionResult {
  prediction: 'Yes' | 'No'
  confidence: number
  image: string
  analysis: {
    descriptors: Record<string, number>
    atomAttributions: number[]
    modelConfidence: number
  }
}

export default function PredictionPage() {
  const [smiles, setSmiles] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [activeTab, setActiveTab] = useState('predict')

  const handleSubmit = async () => {
    if (!smiles.trim() && !selectedFile) return
    
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setResult({
        prediction: Math.random() > 0.5 ? 'Yes' : 'No',
        confidence: Math.random() * 0.3 + 0.7,
        image: '/api/placeholder/400/300',
        analysis: {
          descriptors: {
            'Molecular Weight': Math.random() * 200 + 100,
            'LogP': Math.random() * 4 - 1,
            'HBD': Math.floor(Math.random() * 5),
            'HBA': Math.floor(Math.random() * 10),
            'TPSA': Math.random() * 100,
            'Rotatable Bonds': Math.floor(Math.random() * 10),
            'Aromatic Rings': Math.floor(Math.random() * 3) + 1
          },
          atomAttributions: Array.from({ length: 12 }, () => Math.random()),
          modelConfidence: Math.random() * 0.3 + 0.7
        }
      })
      setIsLoading(false)
    }, 2000)
  }

  const downloadImage = () => {
    // Implementation for downloading molecule image
    console.log('Downloading molecule image...')
  }

  const exportAnalysis = () => {
    // Implementation for exporting JSON analysis
    console.log('Exporting analysis...')
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Atom className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">DrugAI</span>
              </Link>
            </div>
            
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('predict')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'predict' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <FlaskConical className="w-4 h-4" />
                <span>Predict</span>
              </button>
              <button
                onClick={() => setActiveTab('explain')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'explain' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Brain className="w-4 h-4" />
                <span>Explainability</span>
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'architecture' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Model Architecture</span>
              </button>
              <button
                onClick={() => setActiveTab('cache')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'cache' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>Cached Embeddings</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'predict' && (
            <motion.div
              key="predict"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {/* Input Section */}
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Molecular Prediction</h2>
                
                <div className="space-y-6">
                  {/* SMILES Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SMILES String
                    </label>
                    <input
                      type="text"
                      value={smiles}
                      onChange={(e) => setSmiles(e.target.value)}
                      placeholder="e.g. C1=CC=CC=C1"
                      className="input-field"
                    />
                    <p className="mt-2 text-sm text-gray-500">
                      Enter a valid SMILES string representing your molecule
                    </p>
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Or Upload File
                    </label>
                    <FileUpload 
                      onFileSelect={setSelectedFile}
                      acceptedTypes={['.sdf', '.mol']}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    disabled={(!smiles.trim() && !selectedFile) || isLoading}
                    className="btn-primary w-full py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Analyzing Molecule...</span>
                      </div>
                    ) : (
                      'Submit for Prediction'
                    )}
                  </button>
                </div>
              </div>

              {/* Loading State */}
              <AnimatePresence>
                {isLoading && (
                  <LoadingCard message="Analyzing molecule structure and predicting properties..." />
                )}
              </AnimatePresence>

              {/* Results Section */}
              <AnimatePresence>
                {result && !isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <PredictionCard 
                      prediction={result.prediction} 
                      confidence={result.confidence} 
                    />

                    <MolecularImage 
                      imageUrl={result.image}
                      onDownload={downloadImage}
                      onExport={exportAnalysis}
                    />

                    <AnalysisPanel analysis={result.analysis} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Other tabs content */}
          {activeTab === 'explain' && (
            <motion.div
              key="explain"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Explainability Analysis</h2>
              <p className="text-gray-600">Detailed model explanations and feature attributions will be displayed here.</p>
            </motion.div>
          )}

          {activeTab === 'architecture' && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Model Architecture</h2>
              <p className="text-gray-600">GNN architecture diagram and model details will be displayed here.</p>
            </motion.div>
          )}

          {activeTab === 'cache' && (
            <motion.div
              key="cache"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cached Embeddings</h2>
              <p className="text-gray-600">Previous analysis results and cached molecular embeddings will be displayed here.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
