import { useEffect, useRef } from 'react';
import { clsx } from 'clsx';

interface RangeSliderProps {
    min: number;
    max: number;
    value: [number, number];
    onChange: (value: [number, number]) => void;
    formatLabel?: (value: number) => string;
    step?: number;
}

export default function RangeSlider({ min, max, value, onChange, formatLabel = (v) => v.toString(), step = 1 }: RangeSliderProps) {
    const [minVal, maxVal] = value;
    const minValRef = useRef(min);
    const maxValRef = useRef(max);
    const range = useRef<HTMLDivElement>(null);

    // Convert to percentage
    const getPercent = (value: number) => Math.round(((value - min) / (max - min)) * 100);

    useEffect(() => {
        const minPercent = getPercent(minVal);
        const maxPercent = getPercent(maxValRef.current);

        if (range.current) {
            range.current.style.left = `${minPercent}%`;
            range.current.style.width = `${maxPercent - minPercent}%`;
        }
    }, [minVal, getPercent]);

    useEffect(() => {
        const minPercent = getPercent(minValRef.current);
        const maxPercent = getPercent(maxVal);

        if (range.current) {
            range.current.style.width = `${maxPercent - minPercent}%`;
        }
    }, [maxVal, getPercent]);

    return (
        <div className="py-4">
            <div className="relative w-full h-1 bg-neutral-200 rounded-full">
                <div
                    ref={range}
                    className="absolute h-full bg-primary-main rounded-full"
                />

                {/* Thumbs */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={minVal}
                    onChange={(event) => {
                        const value = Math.min(Number(event.target.value), maxVal - step);
                        onChange([value, maxVal]);
                        minValRef.current = value;
                    }}
                    className={clsx(
                        "absolute w-full h-1 pointer-events-none appearance-none bg-transparent z-30",
                        "thumb-input"
                    )}
                    style={{ zIndex: minVal > max - 100 ? 5 : 3 }}
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={maxVal}
                    onChange={(event) => {
                        const value = Math.max(Number(event.target.value), minVal + step);
                        onChange([minVal, value]);
                        maxValRef.current = value;
                    }}
                    className={clsx(
                        "absolute w-full h-1 pointer-events-none appearance-none bg-transparent z-40",
                        "thumb-input"
                    )}
                />
            </div>

            <div className="flex justify-between mt-4">
                <div className="flex flex-col">
                    <span className="text-xs text-neutral-500">Min</span>
                    <span className="text-sm font-medium text-neutral-900">{formatLabel(minVal)}</span>
                </div>
                <div className="flex flex-col text-right">
                    <span className="text-xs text-neutral-500">Max</span>
                    <span className="text-sm font-medium text-neutral-900">{formatLabel(maxVal)}</span>
                </div>
            </div>

            <style>{`
        .thumb-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          pointer-events: all;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: white;
          border: 2px solid #153F2D;
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .thumb-input::-moz-range-thumb {
          pointer-events: all;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: white;
          border: 2px solid #153F2D;
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
      `}</style>
        </div>
    );
}
