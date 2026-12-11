export interface ProbResult {
  theoretical: number
  experimental: number
  percentageError: number
  successes: number
  trials: number
}

export function theoreticalProbability(favorable: number, total: number): number {
  if (total <= 0) return 0
  return (favorable / total) * 100
}

export function monteCarlo(
  successCondition: () => boolean,
  trials: number
): { successes: number; experimental: number } {
  let successes = 0
  for (let i = 0; i < trials; i++) {
    if (successCondition()) successes++
  }
  return { successes, experimental: (successes / trials) * 100 }
}

export function percentageError(theoretical: number, experimental: number): number {
  if (theoretical === 0) return experimental === 0 ? 0 : Infinity
  return Math.abs((theoretical - experimental) / theoretical) * 100
}

export function computeResult(favorable: number, total: number, trials: number): ProbResult {
  const theoretical = theoreticalProbability(favorable, total)
  const { successes, experimental } = monteCarlo(() => {
    const roll = Math.floor(Math.random() * total) + 1
    return roll <= favorable
  }, trials)
  return {
    theoretical,
    experimental,
    percentageError: percentageError(theoretical, experimental),
    successes,
    trials,
  }
}

export function formatPct(n: number): string {
  return n.toFixed(2)
}
