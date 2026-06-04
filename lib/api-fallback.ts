// Shared API fallback utility for OpenRouter calls
// Automatically tries backup models when rate limited (429) or model unavailable

// ============ TEXT-ONLY MODELS (for code gen, theme customizer, design enhancer) ============
const PRIMARY_MODEL = 'google/gemini-2.5-flash-lite'

const BACKUP_MODELS = [
    'google/gemini-2.5-flash',
    'google/gemini-2.5-pro',
    'google/gemini-3.1-pro-preview',
    'google/gemini-2.5-pro-exp-03-25',
    'google/gemini-3.1-flash-lite-preview',
    'google/gemini-2.5-flash-lite-preview-09-2025',
    'google/gemini-2.5-flash-preview-09-2025',
    'google/gemini-3-flash-preview',
    'google/gemma-7b-it',
    'google/gemma-3-27b-it:free',
    'google/gemma-3-12b-it:free',
    'google/gemma-3-4b-it:free',
    'meta-llama/llama-3.2-11b-vision-instruct:free',
    'qwen/qwen2.5-vl-32b-instruct:free',
    'nvidia/nemotron-nano-12b-2-vl:free',
]

const ALL_MODELS = [PRIMARY_MODEL, ...BACKUP_MODELS]

// ============ VISION-CAPABLE MODELS (for sketch analysis with images) ============
const PRIMARY_VISION_MODEL = 'google/gemini-2.5-flash-lite'

const BACKUP_VISION_MODELS = [
    'google/gemini-2.5-flash',
    'google/gemini-2.5-pro',
    'google/gemini-3.1-pro-preview',
    'google/gemini-2.5-pro-exp-03-25',
    'google/gemini-3.1-flash-lite-preview',
    'google/gemini-2.5-flash-lite-preview-09-2025',
    'google/gemini-2.5-flash-preview-09-2025',
    'google/gemini-3-flash-preview',
    'google/gemma-7b-it',
    'google/gemma-3-27b-it:free',
    'google/gemma-3-12b-it:free',
    'google/gemma-3-4b-it:free',
    'meta-llama/llama-3.2-11b-vision-instruct:free',
    'meta-llama/llama-3.2-90b-vision-instruct:free',
]

const ALL_VISION_MODELS = [PRIMARY_VISION_MODEL, ...BACKUP_VISION_MODELS]

// ============ SHARED TYPES ============
interface FallbackOptions {
    messages: Array<{ role: string; content: string }>
    maxTokens?: number
    temperature?: number
    apiKey: string
    preferredModel?: string // New: allow specifying a model to try first
}

interface FallbackVisionOptions {
    messages: Array<{ role: string; content: any }>  // content can be string or array with image_url
    maxTokens?: number
    temperature?: number
    apiKey: string
}

// ============ TEXT-ONLY FALLBACK (code gen, theme, design enhancer) ============
export async function callWithFallback(options: FallbackOptions): Promise<{
    content: string
    model: string
}> {
    const { messages, maxTokens = 8000, temperature = 0.3, apiKey, preferredModel } = options

    // Create the final list of models to try
    let modelsToTry = [...ALL_MODELS]
    if (preferredModel && !modelsToTry.includes(preferredModel)) {
        modelsToTry = [preferredModel, ...modelsToTry]
    } else if (preferredModel) {
        // Move preferred model to front
        modelsToTry = [preferredModel, ...modelsToTry.filter(m => m !== preferredModel)]
    }

    for (let i = 0; i < modelsToTry.length; i++) {
        const model = modelsToTry[i]
        console.log(`[API Fallback] Trying model ${i + 1}/${modelsToTry.length}: ${model}`)

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'Sketch2Code'
                },
                body: JSON.stringify({
                    model,
                    messages,
                    max_tokens: maxTokens,
                    temperature
                })
            })

            // If rate limited (429) or model unavailable (404), try next model
            if (response.status === 429 || response.status === 404) {
                const errorText = await response.text()
                console.warn(`[API Fallback] Model ${model} returned ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            // For other errors, try next model too
            if (!response.ok) {
                const errorText = await response.text()
                console.error(`[API Fallback] Model ${model} error ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            const data = await response.json()
            const content = data.choices?.[0]?.message?.content || ''

            if (!content) {
                console.warn(`[API Fallback] Model ${model} returned empty content, trying next...`)
                continue
            }

            console.log(`[API Fallback] ✅ Success with model: ${model}`)
            return { content, model }
        } catch (error) {
            console.error(`[API Fallback] Model ${model} network error:`, error)
            continue
        }
    }

    throw new Error('All AI models are rate limited or unavailable. Please try again in a few minutes.')
}

// ============ VISION FALLBACK (sketch analysis with image input) ============
export async function callWithFallbackVision(options: FallbackVisionOptions): Promise<{
    content: string
    model: string
}> {
    const { messages, maxTokens = 4000, temperature = 0.3, apiKey } = options

    for (let i = 0; i < ALL_VISION_MODELS.length; i++) {
        const model = ALL_VISION_MODELS[i]
        console.log(`[API Fallback Vision] Trying model ${i + 1}/${ALL_VISION_MODELS.length}: ${model}`)

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
                    'X-Title': 'Sketch2Code'
                },
                body: JSON.stringify({
                    model,
                    messages,
                    max_tokens: maxTokens,
                    temperature
                })
            })

            // If rate limited (429) or model unavailable (404), try next model
            if (response.status === 429 || response.status === 404) {
                const errorText = await response.text()
                console.warn(`[API Fallback Vision] Model ${model} returned ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            // For other errors, try next model too
            if (!response.ok) {
                const errorText = await response.text()
                console.error(`[API Fallback Vision] Model ${model} error ${response.status}: ${errorText.substring(0, 200)}`)
                continue
            }

            const data = await response.json()
            const content = data.choices?.[0]?.message?.content || ''

            if (!content) {
                console.warn(`[API Fallback Vision] Model ${model} returned empty content, trying next...`)
                continue
            }

            console.log(`[API Fallback Vision] ✅ Success with model: ${model}`)
            return { content, model }
        } catch (error) {
            console.error(`[API Fallback Vision] Model ${model} network error:`, error)
            continue
        }
    }

    throw new Error('All vision AI models are rate limited or unavailable. Please try again in a few minutes.')
}

export { PRIMARY_MODEL, BACKUP_MODELS, ALL_MODELS, PRIMARY_VISION_MODEL, BACKUP_VISION_MODELS, ALL_VISION_MODELS }
