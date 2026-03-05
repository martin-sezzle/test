import { useState, useEffect } from 'react';
import { calculateRiskScore } from '../utils/riskCalculator';
import type { RiskResult } from '../utils/riskCalculator';

export default function RiskCalculator() {
  const [filesChanged, setFilesChanged] = useState(0);
  const [linesAdded, setLinesAdded] = useState(0);
  const [hoursSinceLastDeploy, setHoursSinceLastDeploy] = useState(0);
  const [isFridayAfternoon, setIsFridayAfternoon] = useState(false);
  const [result, setResult] = useState<RiskResult | null>(null);

  useEffect(() => {
    const riskResult = calculateRiskScore({
      filesChanged,
      linesAdded,
      hoursSinceLastDeploy,
      isFridayAfternoon
    });
    setResult(riskResult);
  }, [filesChanged, linesAdded, hoursSinceLastDeploy, isFridayAfternoon]);

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getBackgroundGradient = (color: string) => {
    switch (color) {
      case 'green':
        return 'from-green-500/20 to-green-600/20';
      case 'yellow':
        return 'from-yellow-500/20 to-yellow-600/20';
      case 'red':
        return 'from-red-500/20 to-red-600/20';
      default:
        return 'from-gray-500/20 to-gray-600/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className={`bg-gradient-to-br ${result ? getBackgroundGradient(result.color) : 'from-gray-800/20 to-gray-900/20'} backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/10 transition-all duration-500 hover:scale-[1.02]`}>
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-2">
            Should I Deploy?
          </h1>
          <p className="text-gray-300 text-center mb-8">Calculate your deployment risk score</p>

          <div className="space-y-6">
            {/* Files Changed Input */}
            <div>
              <label className="block text-white font-medium mb-2">
                Files Changed
              </label>
              <input
                type="number"
                min="0"
                value={filesChanged}
                onChange={(e) => setFilesChanged(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="Enter number of files changed"
              />
            </div>

            {/* Lines Added Input */}
            <div>
              <label className="block text-white font-medium mb-2">
                Lines Added
              </label>
              <input
                type="number"
                min="0"
                value={linesAdded}
                onChange={(e) => setLinesAdded(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="Enter number of lines added"
              />
            </div>

            {/* Hours Since Last Deploy Input */}
            <div>
              <label className="block text-white font-medium mb-2">
                Hours Since Last Deploy
              </label>
              <input
                type="number"
                min="0"
                value={hoursSinceLastDeploy}
                onChange={(e) => setHoursSinceLastDeploy(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                placeholder="Enter hours since last deploy"
              />
            </div>

            {/* Friday Checkbox */}
            <div className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10">
              <input
                type="checkbox"
                id="friday"
                checked={isFridayAfternoon}
                onChange={(e) => setIsFridayAfternoon(e.target.checked)}
                className="w-5 h-5 rounded cursor-pointer accent-purple-500"
              />
              <label htmlFor="friday" className="text-white font-medium cursor-pointer">
                Is it Friday after 3pm? 🤔
              </label>
            </div>

            {/* Risk Score Display */}
            {result && (
              <div className="mt-8 space-y-4 animate-fade-in">
                <div className="text-center">
                  <div className="text-6xl font-bold text-white mb-2">
                    {result.score}
                  </div>
                  <div className="text-gray-300 text-lg">Risk Score</div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-8 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getColorClasses(result.color)} transition-all duration-500 ease-out flex items-center justify-end pr-3`}
                    style={{ width: `${result.score}%` }}
                  >
                    <span className="text-white text-sm font-bold">
                      {result.score}%
                    </span>
                  </div>
                </div>

                {/* Result Message */}
                <div className={`text-center text-xl md:text-2xl font-semibold text-white p-6 bg-gradient-to-r ${getBackgroundGradient(result.color)} rounded-2xl border border-white/20`}>
                  {result.message}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>Made with ❤️ for the hackathon</p>
        </div>
      </div>
    </div>
  );
}
