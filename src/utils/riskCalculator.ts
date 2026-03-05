export interface RiskInput {
  filesChanged: number;
  linesAdded: number;
  hoursSinceLastDeploy: number;
  isFridayAfternoon: boolean;
}

export interface RiskResult {
  score: number;
  level: 'safe' | 'moderate' | 'high';
  color: string;
  message: string;
}

export function calculateRiskScore(input: RiskInput): RiskResult {
  // Special case: Friday after 3pm
  if (input.isFridayAfternoon) {
    return {
      score: 95,
      level: 'high',
      color: 'red',
      message: "It's Friday... but hey, YOLO! 🚀"
    };
  }

  // Normalize inputs to 0-1 range
  const filesScore = Math.min(input.filesChanged / 50, 1); // 50+ files = max risk
  const linesScore = Math.min(input.linesAdded / 1000, 1); // 1000+ lines = max risk
  const timeScore = Math.max(0, 1 - input.hoursSinceLastDeploy / 168); // 0 hours = max risk, 168+ hours (1 week) = min risk

  // Calculate weighted score (higher = more risky)
  const weightedScore = (
    filesScore * 0.2 +
    linesScore * 0.3 +
    timeScore * 0.5
  ) * 100;

  const score = Math.round(weightedScore);

  // Determine risk level and message
  let level: 'safe' | 'moderate' | 'high';
  let color: string;
  let message: string;

  if (score <= 30) {
    level = 'safe';
    color = 'green';
    message = '✅ Safe to deploy! Send it! 🚀';
  } else if (score <= 60) {
    level = 'moderate';
    color = 'yellow';
    message = '⚠️ Moderate risk. Proceed with caution... 🤔';
  } else {
    level = 'high';
    color = 'red';
    message = '🚨 High risk! Maybe wait until Monday? 😅';
  }

  return { score, level, color, message };
}
