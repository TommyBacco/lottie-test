export interface LottieMarkers {
    introStart: number
    loopStart: number
    loopEnd: number
    transitionStart: number
    finaleEnd: number
    successStart: number
    successEnd: number
    warningStart: number
    warningEnd: number
    errorStart: number
    errorEnd: number
}

/**
 * Extracts marker times from Lottie animation data.
 * Markers define specific points in the animation timeline:
 * intro, loop boundaries, transition, finale, and per-state finales (success, warning, error).
 *
 * Markers are expected in the format: {cm: string, tm: number, dr: number}.
 * Missing markers default to 0.
 */
export function extract_markers(animationData: {
    markers?: Array<{ cm: string; tm: number; dr: number }>
}): LottieMarkers
{
    const map: Record<string, number> = {};
    for (const m of animationData.markers ?? [])
        map[m.cm] = m.tm;

    return {
        introStart:      map['introStart'] ?? 0,
        loopStart:       map['loopStart'] ?? 0,
        loopEnd:         map['loopEnd'] ?? 0,
        transitionStart: map['transitionStart'] ?? 0,
        finaleEnd:       map['finaleEnd'] ?? 0,
        successStart:    map['successStart'] ?? 0,
        successEnd:      map['successEnd'] ?? 0,
        warningStart:    map['warningStart'] ?? 0,
        warningEnd:      map['warningEnd'] ?? 0,
        errorStart:      map['errorStart'] ?? 0,
        errorEnd:        map['errorEnd'] ?? 0,
    };
}
