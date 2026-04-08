import type { Story, StoryDefault } from '@ladle/react';
import { useState } from 'react';
import { SwarmCreateAnimationFinale, SwarmCreateAnimation } from '.';

export default {
    title: 'Composer / Ui / SwarmCreateAnimation',
} satisfies StoryDefault;

export const Default: Story = () => {
    const [finale, set_finale] = useState<SwarmCreateAnimationFinale | undefined>();
    const [key, set_key] = useState(0);
    const [animation_data, set_animation_data] = useState<object | undefined>();

    const handle_reset = () => {
        set_finale(undefined);
        set_key(k => k + 1);
    };

    const handle_file = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                set_animation_data(JSON.parse(reader.result as string));
                set_key(k => k + 1);
            } catch {
                alert('Invalid JSON file');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'center', gap: '2rem' }}>
            <SwarmCreateAnimation
                key={key}
                finale={finale}
                animation_data={animation_data}
                size={300}
            />
            <div style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>
                {(['success', 'warning', 'error'] as const).map(f => (
                    <button
                        key={f}
                        onClick={() => set_finale(f)}
                        disabled={finale !== undefined}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
                <button onClick={handle_reset}>Reset</button>
            </div>
            <label>
                Upload animation JSON&nbsp;
                <input type='file' accept='.json,application/json' onChange={handle_file} />
            </label>
        </div>
    );
};
Default.storyName = 'SwarmCreateAnimation';
