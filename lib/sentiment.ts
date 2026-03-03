export function classifySentiment(
    positiveScore: number,
    negativeScore: number
  ): "positive" | "negative" | "mixed" {
    if (positiveScore > 0.7) return "positive";
    if (negativeScore > 0.7) return "negative";
    return "mixed";
  }