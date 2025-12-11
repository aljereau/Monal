import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCycle } from '../hooks/useCycle';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import clsx from 'clsx';
import BentoCard from '../components/BentoCard';
import { PHASES } from '../lib/cycle'; // Ensure this matches export

export default function CycleView() {
  const { cycleState } = useCycle();
  const today = new Date();

  // Mock Calendar Generation (Current Week)
  const start = startOfWeek(today);
  const end = endOfWeek(today);
  const weekDays = eachDayOfInterval({ start, end });

  return (
    <div className="h-full flex flex-col p-6 pt-12 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[28px] font-display font-bold text-gunmetal">
          Cycle View
        </h1>
        <div className="text-sm font-medium text-gunmetal/50 bg-white/50 px-3 py-1 rounded-full">
          {format(today, 'MMMM yyyy')}
        </div>
      </div>

      {/* Week Strip Mockup */}
      <BentoCard className="flex justify-between items-center py-6">
        {weekDays.map((day, i) => {
          const isToday = isSameDay(day, today);
          return (
            <div key={i} className="flex flex-col items-center space-y-2">
              <span className="text-xs font-medium text-gunmetal/40 uppercase">
                {format(day, 'EEE')}
              </span>
              <div
                className={clsx(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                  isToday ? "bg-gunmetal text-dutch-white shadow-lg scale-110" : "text-gunmetal/80 bg-gunmetal/5"
                )}
              >
                {format(day, 'd')}
              </div>
            </div>
          )
        })}
      </BentoCard>

      {/* Stats Card */}
      <div className="grid grid-cols-2 gap-4">
        <BentoCard className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wide text-gunmetal/40">Next Period</span>
          <div className="text-2xl font-display font-bold text-warm-clay">~ {format(addDays(today, 12), 'MMM d')}</div>
        </BentoCard>
        <BentoCard className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wide text-gunmetal/40">Next Peak</span>
          <div className="text-2xl font-display font-bold text-radiant-coral">~ {format(addDays(today, 5), 'MMM d')}</div>
        </BentoCard>
      </div>

      <div className="mt-4 p-4 rounded-xl bg-gunmetal/5 border border-gunmetal/5 text-center">
        <p className="text-sm text-gunmetal/60">
          Full calendar history coming soon in v1.1
        </p>
      </div>
    </div>
  );
}
