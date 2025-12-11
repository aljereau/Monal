import { differenceInDays, addDays, parseISO, isAfter } from 'date-fns';

export const PHASES = {
    MENSTRUAL: {
        id: 'menstrual',
        label: 'Menstrual',
        color: 'text-warm-clay',
        bg: 'bg-warm-clay',
        border: 'border-warm-clay',
        vibe: 'Rest & Recharge'
    },
    FOLLICULAR: {
        id: 'follicular',
        label: 'Follicular',
        color: 'text-sage-sprout',
        bg: 'bg-sage-sprout',
        border: 'border-sage-sprout',
        vibe: 'Rising Energy'
    },
    OVULATORY: {
        id: 'ovulatory',
        label: 'Ovulatory',
        color: 'text-radiant-coral',
        bg: 'bg-radiant-coral',
        border: 'border-radiant-coral',
        vibe: 'Magnetic & Social'
    },
    LUTEAL: {
        id: 'luteal',
        label: 'Luteal',
        color: 'text-dusty-slate',
        bg: 'bg-dusty-slate',
        border: 'border-dusty-slate',
        vibe: 'Winding Down'
    }
};

export function calculateCycleState(startDateStr, cycleLength = 28) {
    if (!startDateStr) return null;

    const start = parseISO(startDateStr);
    const today = new Date();

    // Calculate days passed since the *very first* start date logged
    const totalDays = differenceInDays(today, start);

    // Current day in the cycle (1-indexed)
    // Modulo arithmetic to find position in current cycle
    // If totalDays is negative (future date), handle gracefully
    const currentDayIndex = totalDays >= 0
        ? (totalDays % cycleLength) + 1
        : 1;

    // Determine Phase
    // Standard approximation:
    // Menstrual: 1-5
    // Follicular: 6-13
    // Ovulation: 14-17
    // Luteal: 18-End

    let phase = PHASES.LUTEAL; // Default fallback

    if (currentDayIndex <= 5) phase = PHASES.MENSTRUAL;
    else if (currentDayIndex <= 13) phase = PHASES.FOLLICULAR;
    else if (currentDayIndex <= 17) phase = PHASES.OVULATORY;
    else phase = PHASES.LUTEAL;

    return {
        day: currentDayIndex,
        phase,
        totalLength: cycleLength,
        startDate: start // The original start date
    };
}
