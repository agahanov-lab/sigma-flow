import { DayProgress } from '@/types';
import { getRingColor, formatMinutes } from '@/lib/scoring';

interface ThreeRingsProps {
  progress: DayProgress;
}

export function ThreeRings({ progress }: ThreeRingsProps) {
  const rings = [progress.work, progress.study, progress.health];

  return (
    <div className="bg-card rounded-xl p-6 border ring-glow">
      <h3 className="text-lg font-semibold mb-6">Today's Progress</h3>
      
      <div className="grid grid-cols-3 gap-6">
        {rings.map((ring) => (
          <div key={ring.category} className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-3">
              {/* Background circle */}
              <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="hsl(var(--muted))"
                  strokeWidth="6"
                  fill="transparent"
                />
                {/* Progress circle */}
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke={getRingColor(ring.category)}
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - ring.percentage / 100)}`}
                  strokeLinecap="round"
                  className="transition-smooth"
                />
              </svg>
              
              {/* Center percentage */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold">
                  {Math.round(ring.percentage)}%
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <h4 className="font-medium capitalize" style={{ color: getRingColor(ring.category) }}>
                {ring.category}
              </h4>
              <p className="text-xs text-muted-foreground">
                {formatMinutes(ring.current)} / {formatMinutes(ring.target)}
              </p>
              <p className="text-xs font-medium">
                Score: {ring.score}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex justify-between items-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{progress.dps}</p>
            <p className="text-xs text-muted-foreground">Daily Score</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-info">{progress.momentum}</p>
            <p className="text-xs text-muted-foreground">Momentum</p>
          </div>
        </div>
      </div>
    </div>
  );
}