'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface AnalysisPanelProps {
  analysis: {
    descriptors: Record<string, number>
    atomAttributions: number[]
    modelConfidence: number
  }
}

export function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('descriptors')

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="card"
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Analysis & Explanations</h3>
      
      <div className="space-y-4">
        {/* Descriptors Section */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('descriptors')}
            className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors bg-gray-50"
          >
            <span className="font-medium text-gray-900">Molecular Descriptors</span>
            {expandedSection === 'descriptors' ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>
          
          <motion.div
            initial={false}
            animate={{ 
              height: expandedSection === 'descriptors' ? 'auto' : 0,
              opacity: expandedSection === 'descriptors' ? 1 : 0
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {Object.entries(analysis.descriptors).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 font-medium">{key}:</span>
                    <span className="font-semibold text-gray-900">
                      {typeof value === 'number' ? value.toFixed(2) : value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Atom Attributions Section */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('attributions')}
            className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors bg-gray-50"
          >
            <span className="font-medium text-gray-900">Per-Atom Attributions</span>
            {expandedSection === 'attributions' ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>
          
          <motion.div
            initial={false}
            animate={{ 
              height: expandedSection === 'attributions' ? 'auto' : 0,
              opacity: expandedSection === 'attributions' ? 1 : 0
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 bg-white">
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-4">
                  Color intensity represents the importance of each atom in the prediction:
                </p>
                <div className="grid grid-cols-6 gap-3">
                  {analysis.atomAttributions.map((attribution, index) => (
                    <motion.div 
                      key={index} 
                      className="text-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div 
                        className="h-12 rounded-lg border-2 border-gray-200 flex items-center justify-center text-white font-bold text-sm"
                        style={{ 
                          backgroundColor: `rgba(14, 165, 233, ${attribution})`,
                        }}
                      >
                        {index + 1}
                      </div>
                      <div className="text-xs text-gray-600 mt-2">
                        {(attribution * 100).toFixed(0)}%
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Legend */}
                <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-primary-200 rounded"></div>
                    <span>Low importance</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-primary-600 rounded"></div>
                    <span>High importance</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Model Confidence */}
        <div className="border border-gray-200 rounded-lg p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900">Model Confidence</span>
            <span className="text-lg font-bold text-blue-600">
              {(analysis.modelConfidence * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${analysis.modelConfidence * 100}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}