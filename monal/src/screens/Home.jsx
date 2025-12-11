import { useNavigate } from 'react-router-dom';
import { Settings, Zap, Calendar, Heart, MessageCircle, AlertTriangle, Sparkles, Cloud, Flame } from 'lucide-react';
import { format } from 'date-fns';
import { useCycle } from '../hooks/useCycle';
import BentoCard from '../components/BentoCard';
import Navbar from '../components/Navbar';
import clsx from 'clsx';

export default function Home() {
    const navigate = useNavigate();
    const { cycleState, loading } = useCycle();

    const today = new Date();

    // TONE ENGINE: Connection-Focused & Helpful
    const PHASE_CONTENT = {
        menstrual: {
            label: "Menstrual Phase",
            progress: "40%",
            energy: "Low & Introspective 🌙",
            actionTitle: "The Focus",
            actionDesc: "She might be feeling drained. The kindest thing you can do is take the mental load off her plate. Let home be a place where she can just 'be'.",
            gradient: "from-[#8B6F6F]/20 to-[#8B6F6F]/5",
            icon: <Calendar className="text-[#8B6F6F]" size={24} />,
            textColor: "text-[#8B6F6F]",
            cards: {
                date: { icon: "🛋️", title: "Date Idea", desc: "No plans. Just us." },
                vibe: { icon: "💕", title: "Intimacy", desc: "Soft & Tender", sub: "Hold her close. Make her feel safe." },
                say: { icon: "💬", title: "Say", desc: "\"I've got dinner covered. You relax.\"" },
                avoid: { icon: "🚫", title: "Avoid", desc: "Adding pressure or big decisions." }
            }
        },
        follicular: {
            label: "Follicular Phase",
            progress: "80%",
            energy: "Rising & Playful 🌱",
            actionTitle: "The Focus",
            actionDesc: "She's feeling lighter and more open. It's a great time to bring some fun back into the dynamic. Surprise her with something small but thoughtful.",
            gradient: "from-[#7E9F81]/20 to-[#7E9F81]/5",
            icon: <Sparkles className="text-[#7E9F81]" size={24} />,
            textColor: "text-[#7E9F81]",
            cards: {
                date: { icon: "🚴", title: "Date Idea", desc: "Something effortless & fun." },
                vibe: { icon: "🔥", title: "Intimacy", desc: "Flirty & Light", sub: "Playfulness is a love language right now." },
                say: { icon: "💬", title: "Say", desc: "\"You seem so bright today.\"" },
                avoid: { icon: "🚫", title: "Avoid", desc: "Being too serious or heavy." }
            }
        },
        ovulatory: {
            label: "Ovulation Phase",
            progress: "93%",
            energy: "Magnetic & Peak 🔥",
            actionTitle: "The Focus",
            actionDesc: "She's at her most confident. Match that energy. Be present, appreciate her, and let her know you desire her. Connection comes easily right now.",
            gradient: "from-[#DE8F78]/20 to-[#DE8F78]/5",
            icon: <Flame className="text-[#DE8F78]" size={24} />,
            textColor: "text-[#DE8F78]",
            cards: {
                date: { icon: "🍷", title: "Date Idea", desc: "Out on the town. Celebrate her." },
                vibe: { icon: "⚡", title: "Intimacy", desc: "Passionate", sub: "Don't hold back your affection." },
                say: { icon: "💬", title: "Say", desc: "\"You look stunning.\"" },
                avoid: { icon: "🚫", title: "Avoid", desc: "Being distant or distracted." }
            }
        },
        luteal: {
            label: "Luteal Phase",
            progress: "79%",
            energy: "Winding Down 🍂",
            actionTitle: "The Focus",
            actionDesc: "She may be feeling more sensitive or tired. Be the steady presence she needs. Your patience and validation mean the world to her right now.",
            gradient: "from-[#7C8C96]/20 to-[#7C8C96]/5",
            icon: <Cloud className="text-[#7C8C96]" size={24} />,
            textColor: "text-[#7C8C96]",
            cards: {
                date: { icon: "🏡", title: "Date Idea", desc: "Low-key comfort." },
                vibe: { icon: "🤍", title: "Intimacy", desc: "Grounding", sub: "Reassurance is the goal." },
                say: { icon: "💬", title: "Say", desc: "\"I'm here. I've got you.\"" },
                avoid: { icon: "🚫", title: "Avoid", desc: "Dismissing her feelings." }
            }
        }
    };

    // Safe access or fallback
    const currentPhaseId = cycleState?.phase?.id || 'menstrual';
    const data = PHASE_CONTENT[currentPhaseId];

    if (loading) return <div className="p-10 text-center text-gunmetal/50">Loading cycle data...</div>;

    if (!cycleState) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
                <button onClick={() => navigate('/onboarding')} className="text-gunmetal font-bold text-lg">Setup Cycle</button>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col relative bg-dutch-white">
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 pb-28">

                {/* Header */}
                <div className="mt-8 mb-6 flex justify-between items-start">
                    <div>
                        <p className="text-[13px] uppercase tracking-wider font-semibold text-gunmetal/40 mb-1">
                            {format(today, '9:41')}
                        </p>
                        <h1 className="text-[28px] font-display font-bold text-gunmetal">
                            Mōnal
                        </h1>
                    </div>
                    <button
                        onClick={() => navigate('/settings')}
                        className="p-2 opacity-50 hover:opacity-100 transition-opacity"
                    >
                        <Settings size={28} className="text-gunmetal" strokeWidth={1.5} />
                    </button>
                </div>

                {/* Dashboard Grid (Screen 2.1 - 2.4 Specs) */}
                <div className="grid grid-cols-2 gap-3">

                    {/* 1. Phase Indicator (2x2) */}
                    <BentoCard
                        onClick={() => navigate(`/phase/${currentPhaseId}`)}
                        className={clsx(
                            "glass-card col-span-2 h-[180px] flex flex-col justify-between p-5 relative overflow-hidden",
                            `bg-gradient-to-br ${data.gradient}`
                        )}
                        delay={0.1}
                    >
                        <div className="flex items-center space-x-2">
                            {data.icon}
                            <span className="text-[22px] font-display font-semibold text-gunmetal">
                                {data.label}
                            </span>
                        </div>

                        <div className="space-y-4 relative z-10">
                            <div className="space-y-1">
                                <div className="flex justify-between text-[15px] font-medium text-gunmetal/80">
                                    <span>Day {cycleState.day} of {cycleState.totalLength}</span>
                                    <span>{data.progress}</span>
                                </div>
                                <div className="h-2 w-full bg-gunmetal/5 rounded-full overflow-hidden">
                                    <div className={clsx("h-full rounded-full opacity-40", data.textColor.replace('text-', 'bg-'))} style={{ width: data.progress }} />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <span className="text-[15px] font-medium text-gunmetal/60">Energy:</span>
                                <span className="text-[15px] font-medium text-gunmetal">{data.energy}</span>
                            </div>
                        </div>
                    </BentoCard>

                    {/* 2. The Vibe (Action) (2x1) */}
                    <BentoCard
                        className="glass-card col-span-2 h-[140px] p-5 flex flex-col justify-center space-y-2 bg-white/40"
                        delay={0.2}
                    >
                        <h3 className="text-[18px] font-display font-semibold text-gunmetal">
                            {data.actionTitle}
                        </h3>
                        <p className="text-[16px] leading-relaxed text-gunmetal/80 font-normal">
                            {data.actionDesc}
                        </p>
                    </BentoCard>

                    {/* 3. Date Idea (1x1) */}
                    <BentoCard
                        onClick={() => navigate(`/date-ideas/${currentPhaseId}`)}
                        className="glass-card h-[170px] p-4 flex flex-col items-center justify-center text-center space-y-3 bg-white/30 cursor-pointer active:scale-95 transition-transform"
                        delay={0.3}
                    >
                        <span className="text-[32px] drop-shadow-sm">{data.cards.date.icon}</span>
                        <div className="space-y-1">
                            <span className="text-[13px] font-bold uppercase tracking-wider text-gunmetal/40">Date Idea</span>
                            <p className="text-[15px] font-medium text-gunmetal leading-tight">
                                {data.cards.date.desc}
                            </p>
                        </div>
                    </BentoCard>

                    {/* 4. Intimacy (1x1) */}
                    <BentoCard
                        onClick={() => navigate(`/intimacy/${currentPhaseId}`)}
                        className="glass-card h-[170px] p-4 flex flex-col items-center justify-center text-center space-y-3 bg-white/30 cursor-pointer active:scale-95 transition-transform"
                        delay={0.4}
                    >
                        <span className="text-[32px] drop-shadow-sm">{data.cards.vibe.icon}</span>
                        <div className="space-y-1">
                            <span className="text-[13px] font-bold uppercase tracking-wider text-gunmetal/40">{data.cards.vibe.title}</span>
                            <p className="text-[16px] font-medium text-gunmetal leading-tight">
                                {data.cards.vibe.desc}
                            </p>
                        </div>
                    </BentoCard>

                    {/* 5. Say (1x1) */}
                    <BentoCard
                        onClick={() => navigate(`/conversation/${currentPhaseId}`)}
                        className="glass-card h-[170px] p-4 flex flex-col items-center justify-center text-center space-y-3 bg-white/30 cursor-pointer active:scale-95 transition-transform"
                        delay={0.45}
                    >
                        <span className="text-[32px] drop-shadow-sm">{data.cards.say.icon}</span>
                        <div className="space-y-1">
                            <span className="text-[13px] font-bold uppercase tracking-wider text-gunmetal/40">{data.cards.say.title}</span>
                            <p className="text-[15px] font-medium text-gunmetal leading-tight">
                                {data.cards.say.desc}
                            </p>
                        </div>
                    </BentoCard>

                    {/* 6. What to Avoid (1x1) */}
                    <BentoCard className="glass-card h-[160px] p-4 flex flex-col items-center justify-center text-center space-y-3 bg-red-50/20" delay={0.45}>
                        <span className="text-[28px]">{data.cards.avoid.icon}</span>
                        <div className="space-y-1">
                            <span className="text-[13px] font-medium uppercase tracking-wide text-warm-clay/80">Avoid</span>
                            <p className="text-[15px] font-medium text-gunmetal leading-tight">
                                {data.cards.avoid.desc}
                            </p>
                        </div>
                    </BentoCard>

                </div>
            </div>
        </div>
    );
}
