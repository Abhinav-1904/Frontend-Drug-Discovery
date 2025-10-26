// Utility functions for molecular analysis

export const validateSMILES = (smiles: string): boolean => {
  // Basic SMILES validation - in a real app, you'd use RDKit or similar
  const smilesRegex = /^[A-Za-z0-9@+\-\[\]()=#\\\/]+$/
  return smilesRegex.test(smiles) && smiles.length > 0
}

export const formatConfidence = (confidence: number): string => {
  return `${(confidence * 100).toFixed(1)}%`
}

export const getPredictionColor = (prediction: 'Yes' | 'No'): string => {
  return prediction === 'Yes' ? 'text-green-600' : 'text-red-600'
}

export const getPredictionIcon = (prediction: 'Yes' | 'No') => {
  return prediction === 'Yes' ? 'CheckCircle' : 'XCircle'
}

export const generateMockAnalysis = () => {
  return {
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
}