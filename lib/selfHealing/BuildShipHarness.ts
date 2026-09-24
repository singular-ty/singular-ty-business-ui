/**
 * Emulates multi-AI voting without using real API keys
 * @param prompt The prompt to process
 * @returns Array of mock model responses with confidence scores
 */
export async function getMultiModelResponses(prompt: string) {
  // Define mock models with response patterns and confidence ranges
  const mockModels = [
    {
      name: "mockGPT",
      responseStyle: "detailed and cautious",
      confidenceRange: [0.75, 0.92],
      biasTowards: ["Fix A", "Analyze further"],
    },
    {
      name: "echoAI",
      responseStyle: "concise and decisive",
      confidenceRange: [0.82, 0.97],
      biasTowards: ["Fix B", "Immediate action"],
    },
    {
      name: "ghostLM",
      responseStyle: "balanced and methodical",
      confidenceRange: [0.78, 0.94],
      biasTowards: ["Fix A", "Systematic approach"],
    },
  ]

  // Generate deterministic but variable responses based on the prompt
  const promptHash = hashString(prompt)

  // Determine which fix type will be the "consensus" based on the prompt
  const consensusFix = promptHash % 2 === 0 ? "Fix A" : "Fix B"

  // Generate responses from each model
  const responses = mockModels.map((model) => {
    // Determine if this model will agree with consensus (70% chance)
    const agreesWithConsensus = Math.random() < 0.7

    // Select response based on model bias and consensus
    let response
    if (agreesWithConsensus) {
      response = consensusFix
    } else {
      // Pick from model's biases, excluding the consensus if possible
      const nonConsensusBiases = model.biasTowards.filter((bias) => bias !== consensusFix)
      response =
        nonConsensusBiases.length > 0
          ? nonConsensusBiases[Math.floor(Math.random() * nonConsensusBiases.length)]
          : model.biasTowards[Math.floor(Math.random() * model.biasTowards.length)]
    }

    // Generate confidence score within model's range
    const [min, max] = model.confidenceRange
    const confidence = min + Math.random() * (max - min)

    // Add response details based on model style
    let detailedResponse
    if (model.responseStyle.includes("detailed")) {
      detailedResponse = `${response}: I recommend this approach because ${generateReason(response, prompt)}. The analysis indicates ${generateAnalysis(response)}.`
    } else if (model.responseStyle.includes("concise")) {
      detailedResponse = `${response}: ${generateReason(response, prompt)}.`
    } else {
      detailedResponse = `${response}: Based on ${generateAnalysis(response)}, I recommend ${generateReason(response, prompt)}.`
    }

    return {
      model: model.name,
      response: detailedResponse,
      confidence: Number.parseFloat(confidence.toFixed(2)),
      timestamp: new Date().toISOString(),
      metadata: {
        responseTime: 100 + Math.floor(Math.random() * 900), // 100-1000ms
        promptTokens: prompt.length / 4,
        completionTokens: detailedResponse.length / 4,
      },
    }
  })

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 700))

  return responses
}

/**
 * Generate a reason for a given fix
 */
function generateReason(fix: string, prompt: string) {
  const reasons = {
    "Fix A": [
      "the pattern indicates a configuration issue",
      "this addresses the root cause without side effects",
      "historical data shows this approach has higher success rate",
      "it maintains system stability while resolving the issue",
    ],
    "Fix B": [
      "this provides immediate resolution with minimal downtime",
      "the error signature matches known patterns best resolved this way",
      "it prevents cascading failures in dependent systems",
      "this approach has the lowest risk profile for the current state",
    ],
    "Analyze further": [
      "more data is needed before taking action",
      "the pattern is inconclusive and requires deeper investigation",
      "there are multiple potential causes that need to be isolated",
      "the risk of incorrect action outweighs the benefit of immediate response",
    ],
    "Immediate action": [
      "the system is in a critical state requiring intervention",
      "delay would result in data loss or service disruption",
      "the signature matches a known critical issue",
      "automated recovery is the safest approach",
    ],
    "Systematic approach": [
      "a methodical resolution ensures complete recovery",
      "this addresses both symptoms and underlying causes",
      "this balances immediate needs with long-term stability",
      "the pattern suggests a systemic issue requiring comprehensive treatment",
    ],
  }

  // Select a reason based on the fix type and prompt
  const availableReasons = reasons[fix as keyof typeof reasons] || reasons["Analyze further"]
  const reasonIndex = Math.abs(hashString(prompt + fix)) % availableReasons.length

  return availableReasons[reasonIndex]
}

/**
 * Generate analysis details
 */
function generateAnalysis(fix: string) {
  const analyses = {
    "Fix A": [
      "configuration parameters are outside expected ranges",
      "log patterns show timing inconsistencies",
      "resource allocation is suboptimal",
      "dependency chain has weak links",
    ],
    "Fix B": [
      "critical path execution is blocked",
      "resource contention is causing deadlocks",
      "buffer overflow conditions exist",
      "race condition in parallel processes",
    ],
    default: [
      "multiple factors contributing to system instability",
      "intermittent failures suggest timing-related issues",
      "resource utilization patterns indicate potential bottlenecks",
      "error propagation suggests cascading failure modes",
    ],
  }

  // Select analysis based on fix type
  const availableAnalyses = analyses[fix as keyof typeof analyses] || analyses["default"]
  const analysisIndex = Math.floor(Math.random() * availableAnalyses.length)

  return availableAnalyses[analysisIndex]
}

/**
 * Simple string hashing function for deterministic but variable results
 * @param str String to hash
 * @returns Numeric hash value
 */
function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash)
}
