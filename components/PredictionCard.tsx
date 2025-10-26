'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface PredictionCardProps {
  prediction: 'Yes' | 'No'
  confidence: number
}

export function PredictionCard({ prediction, confidence }: PredictionCardProps) {
  const isPositive = prediction === 'Yes'
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">Prediction Result</h3>
        <div className="flex items-center space-x-2">
          {isPositive ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <XCircle className="w-6 h-6 text-red-500" />
          )}
          <span className={`font-semibold ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            {isPositive ? 'Likely Drug Candidate' : 'Unlikely Candidate'}
          </span>
        </div>
      </div>
      
      {/* Confidence Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Confidence</span>
          <span>{(confidence * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div 
            className="bg-primary-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${confidence * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  )
}

interface LoadingCardProps {
  message: string
}

export function LoadingCard({ message }: LoadingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card text-center py-12"
    >
      <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
      <p className="text-lg text-gray-600">{message}</p>
    </motion.div>
  )
}