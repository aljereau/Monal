import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Wind, Droplets, Mountain } from 'lucide-react';
import BentoCard from '../components/BentoCard';

// VIBE-BASED INTIMACY GUIDANCE
const INTIMACY_VIBES = {
    menstrual: {
        phase: "Menstrual",
        element: "Earth & Water",
        energy: "Deep Rest",
        color: "text-warm-clay",
        bg: "bg-warm-clay",
        icon: <Droplets size={24} className="text-warm-clay" />,
        hero: "Sanctuary",
        description: "Intimacy right now isn't about performance; it's about presence. She needs to feel the safety of your nearness without the pressure of expectation.",

        insights: [
            {
                title: "The Atmosphere",
                desc: "Think warmth, softness, and low light. Create a space where the world feels far away. Being held is often more powerful than being touched."
            },
            {
                title: "The Energy",
                desc: "Protective and grounding. Be the solid surface she can rest on. Your calmness is contagious."
            },
            {
                title: "Connection Point",
                desc: "A hand on the small of her back. Examples of care that ask for nothing in return. Let her body dictate the pace."
            }
        ]
    },
    follicular: {
        phase: "Follicular",
        element: "Air",
        energy: "Reawakening",
        color: "text-sage-sprout",
        bg: "bg-sage-sprout",
        icon: <Wind size={24} className="text-sage-sprout" />,
        hero: "Playful Spark",
        description: "The heaviness has lifted. There is a new lightness in the air, a curiosity that wants to be explored. Flirtation feels fresh again.",

        insights: [
            {
                title: "The Atmosphere",
                desc: "Spontaneous and bright. Open windows, fresh air, unplanned moments of affection. The vibe is 'new crushing'."
            },
            {
                title: "The Energy",
                desc: "Teasing, light, and charming. Engage her mind. Make her laugh. The path to intimacy is through shared joy right now."
            },
            {
                title: "Connection Point",
                desc: "Unexpected compliments. Physical touch that hints at more but pulls back. Build the tension nicely and slowly."
            }
        ]
    },
    ovulatory: {
        phase: "Ovulation",
        element: "Fire",
        energy: "Peak Magnetism",
        color: "text-radiant-coral",
        bg: "bg-radiant-coral",
        icon: <Flame size={24} className="text-radiant-coral" />,
        hero: "Magnetic Tension",
        description: "Nature is taking over. There is a biological confidence and a hunger for connection. It is raw, real, and undeniable.",

        insights: [
            {
                title: "The Atmosphere",
                desc: "Electric. Every look holds weight. The air should feel charged. Don't hide your desire allow her to see it clearly."
            },
            {
                title: "The Energy",
                desc: "Bold, direct, and completely present. Match her intensity. This is not the time for hesitation. Step into your confidence."
            },
            {
                title: "Connection Point",
                desc: "Eye contact that lingers too long. Assertive touch. Let her feel chosen, wanted, and seen."
            }
        ]
    },
    luteal: {
        phase: "Luteal",
        element: "Earth",
        energy: "Winding Down",
        color: "text-dusty-slate",
        bg: "bg-dusty-slate",
        icon: <Mountain size={24} className="text-dusty-slate" />,
        hero: "Deep Grounding",
        description: "The energy is turning inward. Sensitivity is heightened. Physical connection requires a foundation of emotional safety first.",

        insights: [
            {
                title: "The Atmosphere",
                desc: "Steady and predictable. It's about the comfort of the known. Reduce the noise. Slow everything down."
            },
            {
                title: "The Energy",
                desc: "Unshakeable. Be the rock in the stream. If emotions run high, your stability is the most attractive thing in the room."
            },
            {
                title: "Connection Point",
                desc: "Validation before sensation. Reassure her of your commitment. Physical intimacy should feel like a shelter, not a demand."
            }
        ]
    }
};

export default function Intimacy() {
    const { id } = useParams();
    const navigate = useNavigate();
    const phaseKey = (id && INTIMACY_VIBES[id]) ? id : 'menstrual';
    const data = INTIMACY_VIBES[phaseKey];

    return (
        <div className="h-full flex flex-col bg-dutch-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className={`absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 pointer-events-none ${data.bg}`} />
            <div className={`absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[100px] opacity-10 pointer-events-none ${data.bg}`} />

            {/* Header */}
            <div className="px-6 pt-12 pb-2 flex items-center justify-between z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center active:scale-95 transition-all text-gunmetal/80 hover:text-gunmetal"
                >
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[14px] font-bold text-gunmetal/40 uppercase tracking-widest">
                    The Vibe
                </span>
                <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
                <div className="mt-4 mb-8">
                    <div className="flex items-center space-x-2 mb-4">
                        <div className={`p-2 rounded-full bg-white/50 border border-gunmetal/5`}>
                            {data.icon}
                        </div>
                        <span className={`text-[13px] font-bold uppercase tracking-wide ${data.color}`}>{data.energy}</span>
                    </div>

                    <h1 className="text-[36px] font-display font-bold text-gunmetal leading-tight mb-3">
                        {data.hero}
                    </h1>
                    <p className="text-[18px] text-gunmetal/80 leading-relaxed font-serif italic opacity-90">
                        "{data.description}"
                    </p>
                </div>

                <div className="space-y-4">
                    {data.insights.map((item, idx) => (
                        <BentoCard key={idx} className="glass-card p-6" delay={idx * 0.1}>
                            <h3 className={`text-[15px] font-bold uppercase tracking-wider mb-2 ${data.color} opacity-80`}>
                                {item.title}
                            </h3>
                            <p className="text-[16px] text-gunmetal/90 leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </BentoCard>
                    ))}
                </div>
            </div>
        </div>
    );
}
