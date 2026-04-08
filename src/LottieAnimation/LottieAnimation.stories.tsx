import type { Story, StoryDefault } from '@ladle/react';
import { useMemo, useState } from 'react';
import { LottieAnimation } from '.';
import { extract_markers } from './extract-markers';
import animationData from './test_animation.json';

export default {
    title: 'LottieAnimation',
} satisfies StoryDefault;

export const Default: Story = () => {
    const [finale, set_finale] = useState<'finaleA' | undefined>();

    const segments: Record<string, [number, number]> = useMemo(() => {
        const markers = extract_markers(animationData);
        return {
            intro: [markers.introStart, markers.loopStart],
            loop: [markers.loopStart, markers.loopEnd],
            finaleA: [markers.transitionStart, markers.finaleEnd],
        };
    }, []);

    const handleSegmentComplete = (completed_segment: string) => {
        if (completed_segment === 'intro') return 'loop';
        if (completed_segment === 'loop') return finale ?? 'loop';
        return undefined;
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'center', gap: '2rem' }}>
            <LottieAnimation<'intro' | 'loop' | 'finaleA'>
                animation_data={animationData}
                segments={segments}
                onSegmentComplete={handleSegmentComplete}
                size={300}
            />
            <button onClick={() => set_finale('finaleA')} disabled={finale === 'finaleA'}>
                Finale A
            </button>
        </div>
    );
};
Default.storyName = 'LottieAnimation';
