'use client'

import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'

interface MolecularImageProps {
  imageUrl: string
  onDownload: () => void
  onExport: () => void
}

export function MolecularImage({ imageUrl, onDownload, onExport }: MolecularImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Molecular Structure</h3>
      
      <div className="flex justify-center mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 shadow-inner border border-blue-200">
          <div className="w-80 h-60 bg-white rounded-lg shadow-sm flex items-center justify-center border-2 border-dashed border-blue-300">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧬</span>
              </div>
              <p className="text-gray-500 font-medium">Molecule Visualization</p>
              <p className="text-sm text-gray-400 mt-1">Interactive 3D structure</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center space-x-4">
        <button
          onClick={onDownload}
          className="btn-secondary flex items-center space-x-2 hover:shadow-md transition-all duration-200"
        >
          <Download className="w-4 h-4" />
          <span>Download Image</span>
        </button>
        <button
          onClick={onExport}
          className="btn-secondary flex items-center space-x-2 hover:shadow-md transition-all duration-200"
        >
          <FileText className="w-4 h-4" />
          <span>Export JSON</span>
        </button>
      </div>
    </motion.div>
  )
}