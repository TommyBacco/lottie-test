import { useCallback, useMemo, useRef } from 'react';
import defaultAnimationData from './Cubbit_animation_unified.json';
import { LottieAnimation } from '../LottieAnimation';
import { extract_markers } from '../LottieAnimation/extract-markers';

type Segment = 'intro' | 'loop' | 'transition' | 'success' | 'warning' | 'error';

export type SwarmCreateAnimationFinale = 'success' | 'warning' | 'error';

export interface SwarmCreateAnimationProps {
    animation_data?: object;
    finale?: SwarmCreateAnimationFinale;
    onComplete?: () => void;
    size?: number | string;
}

export function SwarmCreateAnimation({ animation_data, finale, onComplete, size }: SwarmCreateAnimationProps) {
    const finaleRef = useRef(finale);
    finaleRef.current = finale;

    const data = animation_data ?? defaultAnimationData;

    const segments = useMemo((): Record<Segment, [number, number]> => {
        const {
            introStart,
            loopStart, loopEnd,
            transitionStart,
            successStart, successEnd,
            warningStart, warningEnd,
            errorStart, errorEnd,
        } = extract_markers(data);

        return {
            intro: [introStart, loopStart],
            loop: [loopStart, loopEnd],
            transition: [transitionStart, successStart],
            success: [successStart, successEnd],
            warning: [warningStart, warningEnd],
            error: [errorStart, errorEnd],
        };
    }, [data]);

    const handleSegmentComplete = useCallback((completed: Segment): Segment | undefined => {
        if (completed === 'intro')
            return 'loop';

        if (completed === 'loop')
            return finaleRef.current ? 'transition' : 'loop';

        if (completed === 'transition')
            return finaleRef.current;

        return undefined;
    }, []);

    return (
        <LottieAnimation<Segment>
            animation_data={data}
            segments={segments}
            onSegmentComplete={handleSegmentComplete}
            onComplete={onComplete}
            size={size}
        />
    );
}
