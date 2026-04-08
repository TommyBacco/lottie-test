import { useLottie } from 'lottie-react';
import {
    useEffect,
    useRef,
    useState
} from 'react';

export interface LottieAnimationProps<T extends string> {
    /**
     * The Lottie animation data, typically imported from a JSON file.
     */
    animation_data: object;
    /**
     * Segments is a map of segment names to [from, to] frame numbers as strings or numbers.
     */
    segments: Record<T, [number, number]>;
    /**
     * Callback fired when a segment completes. Return the next segment name to play, or undefined to stop.
     * Receives the segment name that just finished.
     */
    onSegmentComplete: (completed_segment: T) => T | undefined;
    /**
     * Size (width and height) of the animation viewport. Can be a number (pixels) or a string (any valid CSS size).
     */
    size?: number | string;
    /**
     * Optional callback fired when the animation reaches the 'done' state, i.e. the finaleEnd marker.
     */
    onComplete?: () => void;
}

export function LottieAnimation<T extends string>({
    animation_data,
    size = 400,
    onComplete,
    segments,
    onSegmentComplete,
}: LottieAnimationProps<T>) {
    const mountedRef = useRef(true);
    const currentSegmentRef = useRef<T>(Object.keys(segments)[0] as T);
    const hasStartedRef = useRef(false);
    const [activeSegment, setActiveSegment] = useState<T>(Object.keys(segments)[0] as T);

    const { View, animationItem } = useLottie(
        { animationData: animation_data, loop: false, autoplay: false },
        { width: size, height: size, display: 'inline-block' },
    );

    useEffect(() => {
        mountedRef.current = true;

        return () => { mountedRef.current = false; };
    }, []);

    useEffect(() => {
        if (!animationItem)
            return;

        const playSegment = (segment: T) => {
            const seg = segments[segment];

            currentSegmentRef.current = segment;
            setActiveSegment(segment);
            animationItem.playSegments(seg, true);
        };

        const handleSegmentComplete = () => {
            if (!mountedRef.current)
                return;

            const currentSegment = currentSegmentRef.current;
            const nextSegment = onSegmentComplete(currentSegment);

            if (nextSegment && segments[nextSegment])
                playSegment(nextSegment);
            else
                onComplete?.();
        };

        animationItem.addEventListener('complete', handleSegmentComplete);

        if (!hasStartedRef.current) {
            hasStartedRef.current = true;
            playSegment(Object.keys(segments)[0] as T);
        }

        return () => {
            if (animationItem && typeof animationItem.removeEventListener === 'function') {
                try {
                    animationItem.removeEventListener('complete', handleSegmentComplete);
                }
                catch {
                    // Instance already destroyed by useLottie — safe to ignore
                }
            }
        };
    }, [animationItem, onComplete, onSegmentComplete, segments]);

    return (
        <div>
            {View}
            <p style={{ fontSize: 12 }}>{"segment: start frame -> end frame"}</p>
            <ul style={{ margin: 0, padding: '8px 0 0', listStyle: 'none', fontFamily: 'monospace', fontSize: 12 }}>
                {(Object.entries(segments) as [T, [number, number]][]).map(([name, [from, to]]) => (
                    <li key={name} style={{ color: name === activeSegment ? '#f90' : 'inherit', fontWeight: name === activeSegment ? 'bold' : 'normal' }}>
                        {name === activeSegment ? '▶ ' : ''}
                        <strong>{name}</strong>: {from} → {to}
                    </li>
                ))}
            </ul>
        </div>
    );
}
