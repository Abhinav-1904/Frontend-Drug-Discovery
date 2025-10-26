export interface PredictionResult {
  prediction: 'Yes' | 'No'
  confidence: number
  image: string
  analysis: {
    descriptors: Record<string, number>
    atomAttributions: number[]
    modelConfidence: number
  }
}

export interface MolecularDescriptor {
  name: string
  value: number
  unit?: string
  description?: string
}

export interface AtomAttribution {
  atomIndex: number
  attribution: number
  element: string
}

export interface ModelExplanation {
  featureImportance: Record<string, number>
  attentionWeights?: number[][]
  gradientAttributions?: number[]
}