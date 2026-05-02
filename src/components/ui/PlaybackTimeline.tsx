import React from 'react';
import { Pause, Play } from 'lucide-react';
import { useTwinStore } from '../../store/useTwinStore';

export const PlaybackTimeline: React.FC = () => {
  const { timeIndex, frames, isPlaying, setPlaying, setTimeIndex, advanceTime } = useTwinStore();
  const currentFrame = frames[timeIndex];

  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      advanceTime();
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, advanceTime]);

  if (!currentFrame) return null;

  const day = Math.floor(currentFrame.hourIndex / 24) + 1;
  const hour = currentFrame.hourIndex % 24;
  const statusColor = currentFrame.isFailureRegime ? 'var(--eng-critical)' : 'var(--eng-success)';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
        zIndex: 10,
        width: '100%',
        maxWidth: 760,
        padding: '0 16px',
      }}
    >
      <div
        style={{
          background: 'rgba(17, 23, 30, 0.92)',
          border: '1px solid rgba(92,104,119,0.58)',
          backdropFilter: 'blur(12px)',
          borderRadius: 8,
          padding: '12px 16px',
          boxShadow: '0 10px 34px rgba(0,0,0,0.34)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          pointerEvents: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={() => setPlaying(!isPlaying)}
              title={isPlaying ? 'Pause playback' : 'Start playback'}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                background: 'rgba(37,99,235,0.18)',
                border: '1px solid rgba(96,165,250,0.5)',
                color: '#bfdbfe',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
              <span style={{ color: 'var(--eng-text-muted)', fontSize: 10, textTransform: 'uppercase', marginRight: 8 }}>
                Sim Time
              </span>
              Day {day} / {hour.toString().padStart(2, '0')}:00
            </div>
          </div>

          <div
            style={{
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              color: statusColor,
              border: `1px solid ${statusColor}66`,
              background: `${statusColor}18`,
              padding: '3px 10px',
              borderRadius: 4,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            {currentFrame.isFailureRegime ? 'FAILURE REGIME' : 'NORMAL OPERATION'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 10, color: 'var(--eng-text-muted)', minWidth: 20 }}>0h</span>
          <input
            type="range"
            min="0"
            max={frames.length - 1}
            value={timeIndex}
            onChange={(event) => {
              setPlaying(false);
              setTimeIndex(parseInt(event.target.value, 10));
            }}
            style={{ flex: 1, accentColor: '#60a5fa', cursor: 'pointer' }}
          />
          <span style={{ fontSize: 10, color: 'var(--eng-text-muted)', minWidth: 32 }}>{frames.length}h</span>
        </div>
      </div>
    </div>
  );
};
