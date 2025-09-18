export interface RiskQuestions {
  q1: number; // Investment time horizon (1-5)
  q2: number; // Risk tolerance (1-5)
  q3: number; // Investment experience (1-5)
  q4: number; // Market volatility comfort (1-5)
  q5: number; // Financial goals (1-5)
}

export interface RiskResult {
  score: number;
  band: string;
  description: string;
}

export const riskQuestions = [
  {
    id: "q1",
    question: "What is your investment time horizon?",
    options: [
      { value: 1, label: "Less than 1 year" },
      { value: 2, label: "1-2 years" },
      { value: 3, label: "3-5 years" },
      { value: 4, label: "6-10 years" },
      { value: 5, label: "More than 10 years" },
    ],
  },
  {
    id: "q2",
    question: "How would you describe your tolerance for investment risk?",
    options: [
      { value: 1, label: "Very low - I prefer guaranteed returns" },
      { value: 2, label: "Low - I prefer stable, predictable returns" },
      { value: 3, label: "Moderate - I accept some risk for potentially higher returns" },
      { value: 4, label: "High - I'm comfortable with significant risk for growth potential" },
      { value: 5, label: "Very high - I seek maximum growth despite high volatility" },
    ],
  },
  {
    id: "q3",
    question: "How would you rate your investment experience?",
    options: [
      { value: 1, label: "No experience - I'm new to investing" },
      { value: 2, label: "Limited - I have basic knowledge" },
      { value: 3, label: "Moderate - I understand most investment concepts" },
      { value: 4, label: "Experienced - I actively manage investments" },
      { value: 5, label: "Expert - I have extensive investment knowledge" },
    ],
  },
  {
    id: "q4",
    question: "If your investment lost 20% of its value in a month, what would you do?",
    options: [
      { value: 1, label: "Sell immediately to prevent further losses" },
      { value: 2, label: "Consider selling if losses continue" },
      { value: 3, label: "Hold and wait for recovery" },
      { value: 4, label: "Hold and consider buying more" },
      { value: 5, label: "Definitely buy more at the lower price" },
    ],
  },
  {
    id: "q5",
    question: "What is your primary investment goal?",
    options: [
      { value: 1, label: "Preserve capital with minimal risk" },
      { value: 2, label: "Generate steady income with low risk" },
      { value: 3, label: "Balance growth and income with moderate risk" },
      { value: 4, label: "Achieve growth with higher risk tolerance" },
      { value: 5, label: "Maximize growth potential regardless of risk" },
    ],
  },
];

export function calculateRiskScore(answers: RiskQuestions): RiskResult {
  const score = answers.q1 + answers.q2 + answers.q3 + answers.q4 + answers.q5;

  let band: string;
  let description: string;

  if (score >= 5 && score <= 9) {
    band = "Conservative";
    description = "Low risk tolerance with focus on capital preservation and stable returns.";
  } else if (score >= 10 && score <= 14) {
    band = "Moderate";
    description = "Moderate risk tolerance balancing growth potential with downside protection.";
  } else if (score >= 15 && score <= 19) {
    band = "Balanced";
    description = "Balanced approach seeking growth opportunities while managing risk exposure.";
  } else if (score >= 20 && score <= 22) {
    band = "Growth";
    description = "Higher risk tolerance focused on long-term growth potential.";
  } else if (score >= 23 && score <= 25) {
    band = "Aggressive";
    description = "High risk tolerance seeking maximum growth potential with acceptance of volatility.";
  } else {
    // Fallback for invalid scores
    band = "Unknown";
    description = "Invalid risk assessment score.";
  }

  return {
    score,
    band,
    description,
  };
}

export function getRiskBandColor(band: string): string {
  switch (band) {
    case "Conservative":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "Moderate":
      return "text-green-600 bg-green-50 border-green-200";
    case "Balanced":
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    case "Growth":
      return "text-orange-600 bg-orange-50 border-orange-200";
    case "Aggressive":
      return "text-red-600 bg-red-50 border-red-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
}