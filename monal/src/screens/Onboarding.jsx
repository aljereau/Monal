import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export default function Onboarding() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Welcome, 2: Date, 3: Length
    const [startDate, setStartDate] = useState('');
    const [cycleLength, setCycleLength] = useState(28);

    const today = new Date().toISOString().split('T')[0];

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
        else handleComplete();
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleComplete = () => {
        if (startDate && cycleLength) {
            localStorage.setItem('monal_cycle_start', startDate);
            localStorage.setItem('monal_cycle_length', cycleLength);
            window.location.href = '/home';
        }
    };

    // Screen 1.1: Welcome
    const WelcomeScreen = () => (
        <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full flex flex-col justify-between p-6 pt-12"
        >
            <div className="space-y-8 flex flex-col items-center text-center mt-10">
                <div className="w-40 h-40 bg-warm-clay/10 rounded-full flex items-center justify-center">
                    <Heart size={64} className="text-warm-clay" fill="currentColor" />
                </div>

                <div className="space-y-4">
                    <h1 className="text-[34px] font-display font-semibold text-gunmetal leading-tight">
                        Mōnal
                    </h1>
                    <p className="text-[17px] text-gunmetal/80 leading-relaxed max-w-[280px] mx-auto">
                        Understand her cycle,<br />show up as a better partner.
                    </p>
                </div>
            </div>

            <div className="space-y-6 mb-8">
                <button
                    onClick={handleNext}
                    className="w-full h-14 rounded-2xl bg-gradient-to-br from-ecru to-soft-gold shadow-lg shadow-ecru/20 text-dutch-white text-[17px] font-semibold active:scale-95 transition-all"
                >
                    Get Started
                </button>
                <p className="text-[13px] text-center text-gunmetal/50 font-medium">
                    Privacy focused. Your data stays on your device.
                </p>
            </div>
        </motion.div>
    );

    // Screen 1.2: Date Input
    const DateScreen = () => (
        <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full flex flex-col justify-between p-6 pt-8 pb-10"
        >
            <div className="flex items-center justify-between mb-6">
                <button onClick={handleBack} className="p-2 -ml-2 text-gunmetal/60 hover:text-gunmetal active:scale-90 transition-all">
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[15px] font-medium text-gunmetal/40 uppercase tracking-wider">Step 1 of 2</span>
                <div className="w-8" />
            </div>

            <div className="flex-1 flex flex-col space-y-8">
                <h2 className="text-[28px] font-display font-semibold text-gunmetal leading-tight">
                    When did her last<br />period start?
                </h2>

                <div className="glass rounded-[24px] p-6 space-y-2">
                    <label className="text-sm font-medium text-gunmetal/60 uppercase tracking-wide">Select Date</label>
                    <input
                        type="date"
                        max={today}
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-transparent text-[24px] font-medium text-gunmetal focus:outline-none font-display placeholder-gunmetal/20"
                        placeholder="Select date"
                    />
                </div>

                <div className="px-4 py-3 bg-ecru/10 rounded-xl border border-ecru/20">
                    <p className="text-[13px] text-gunmetal/80 leading-snug">
                        💡 <strong>Tip:</strong> If you're not exact, an estimate is fine. You can adjust it later in settings.
                    </p>
                </div>
            </div>

            <button
                onClick={handleNext}
                disabled={!startDate}
                className={clsx(
                    "w-full h-14 rounded-2xl text-[17px] font-semibold transition-all duration-300",
                    startDate
                        ? "bg-gunmetal text-dutch-white shadow-lg active:scale-95"
                        : "bg-gunmetal/10 text-gunmetal/40 cursor-not-allowed"
                )}
            >
                Continue
            </button>
        </motion.div>
    );

    // Screen 1.3: Length Input
    const LengthScreen = () => (
        <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full flex flex-col justify-between p-6 pt-8 pb-10"
        >
            <div className="flex items-center justify-between mb-6">
                <button onClick={handleBack} className="p-2 -ml-2 text-gunmetal/60 hover:text-gunmetal active:scale-90 transition-all">
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[15px] font-medium text-gunmetal/40 uppercase tracking-wider">Step 2 of 2</span>
                <div className="w-8" />
            </div>

            <div className="flex-1 flex flex-col space-y-8">
                <h2 className="text-[28px] font-display font-semibold text-gunmetal leading-tight">
                    How long is her<br />average cycle?
                </h2>

                <div className="glass rounded-[24px] h-[140px] flex items-center justify-center space-x-8">
                    <button
                        onClick={() => setCycleLength(Math.max(21, cycleLength - 1))}
                        className="w-12 h-12 rounded-full bg-gunmetal/5 flex items-center justify-center text-gunmetal active:bg-ecru/20 transition-all"
                    >
                        <span className="text-2xl font-medium">-</span>
                    </button>

                    <div className="text-center">
                        <span className="text-[48px] font-display font-bold text-gunmetal leading-none block">
                            {cycleLength}
                        </span>
                        <span className="text-[15px] text-gunmetal/50 font-medium">days</span>
                    </div>

                    <button
                        onClick={() => setCycleLength(Math.min(45, cycleLength + 1))}
                        className="w-12 h-12 rounded-full bg-gunmetal/5 flex items-center justify-center text-gunmetal active:bg-ecru/20 transition-all"
                    >
                        <span className="text-2xl font-medium">+</span>
                    </button>
                </div>

                <div className="space-y-3">
                    <label className="text-sm font-medium text-gunmetal/60 uppercase tracking-wide">Common Ranges</label>
                    <div className="grid grid-cols-2 gap-3">
                        {[28, 29, 30, 31].map(days => (
                            <button
                                key={days}
                                onClick={() => setCycleLength(days)}
                                className={clsx(
                                    "h-12 rounded-xl text-[15px] font-medium transition-all duration-200 border",
                                    cycleLength === days
                                        ? "bg-ecru text-white border-ecru shadow-md"
                                        : "bg-transparent text-gunmetal/70 border-gunmetal/10 hover:bg-gunmetal/5"
                                )}
                            >
                                {days} Days
                            </button>
                        ))}
                    </div>
                </div>

                <div className="px-4 py-3 bg-ecru/10 rounded-xl border border-ecru/20">
                    <p className="text-[13px] text-gunmetal/80 leading-snug">
                        💡 Most cycles are 28 days. You can adjust this later in settings.
                    </p>
                </div>
            </div>

            <button
                onClick={handleComplete}
                className="w-full h-14 rounded-2xl bg-gunmetal text-dutch-white shadow-lg active:scale-95 text-[17px] font-semibold transition-all duration-300"
            >
                Start Using Mōnal
            </button>
        </motion.div>
    );

    return (
        <div className="h-full w-full bg-dutch-white relative overflow-hidden">
            <AnimatePresence mode="wait">
                {step === 1 && <WelcomeScreen key="welcome" />}
                {step === 2 && <DateScreen key="date" />}
                {step === 3 && <LengthScreen key="length" />}
            </AnimatePresence>
        </div>
    );
}
