// API service for communicating with the backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface PredictionRequest {
  smiles: string
  file?: File
}

export interface PredictionResponse {
  prediction: 'Yes' | 'No'
  confidence: number
  image: string
  analysis: {
    descriptors: Record<string, number>
    atomAttributions: number[]
    modelConfidence: number
  }
}

export const predictMolecule = async (request: PredictionRequest): Promise<PredictionResponse> => {
  const formData = new FormData()
  formData.append('smiles', request.smiles)
  
  if (request.file) {
    formData.append('file', request.file)
  }

  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`Prediction failed: ${response.statusText}`)
  }

  return response.json()
}

export const getCachedEmbeddings = async (): Promise<any[]> => {
  const response = await fetch(`${API_BASE_URL}/cache`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch cached embeddings: ${response.statusText}`)
  }

  return response.json()
}

export const downloadMoleculeImage = async (imageUrl: string): Promise<Blob> => {
  const response = await fetch(imageUrl)
  
  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.statusText}`)
  }

  return response.blob()
}