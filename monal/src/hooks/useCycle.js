import { useState, useEffect } from 'react';
import { calculateCycleState } from '../lib/cycle';

export function useCycle() {
    const [cycleState, setCycleState] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load from storage
        const storedStart = localStorage.getItem('monal_cycle_start');
        const storedLength = parseInt(localStorage.getItem('monal_cycle_length') || '28', 10);

        if (storedStart) {
            const state = calculateCycleState(storedStart, storedLength);
            setCycleState(state);
        }

        setLoading(false);
    }, []);

    return { cycleState, loading };
}
