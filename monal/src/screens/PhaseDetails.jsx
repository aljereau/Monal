import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Heart, MessageCircle, Coffee, X } from 'lucide-react';
import clsx from 'clsx';
import BentoCard from '../components/BentoCard';
import SuggestionList from '../components/SuggestionList';

// CONNECTION-FOCUSED CONTENT
const PHASE_DETAILS = {
    menstrual: {
        label: "Menstrual Phase",
        color: "text-warm-clay",
        bg: "bg-warm-clay",
        heroVibe: "Rest & Reset",
        heroDesc: "She is shedding the old month. It's a tiring physical process. Your role is simple: provide comfort.",

        sections: [
            {
                title: "The Focus",
                icon: <Moon size={20} className="text-warm-clay" />,
                content: [
                    "Be the sanctuary. Help reduce her mental load.",
                    "If you can, handle dinner plans so she doesn't have to decide.",
                    "Keep social pressure low. It's okay to stay in."
                ]
            },
            {
                title: "How to Support",
                icon: <MessageCircle size={20} className="text-warm-clay" />,
                content: [
                    "Verbal Reassurance: Let her know you're handling things so she can rest mentally.",
                    "Physical Comfort: Small gestures like a warm blanket or tea go a long way.",
                    "Emotional Safety: Keep conversation light and supportive. Save heavy topics for later."
                ]
            },
            {
                title: "Intimacy",
                icon: <Heart size={20} className="text-warm-clay" />,
                content: [
                    "Touch should be comforting, not demanding.",
                    "Hold her. Let her feel safe and warm.",
                    "It's about closeness, not performance."
                ]
            }
        ]
    },
    follicular: {
        label: "Follicular Phase",
        color: "text-sage-sprout",
        bg: "bg-sage-sprout",
        heroVibe: "New Energy",
        heroDesc: "The fog is lifting. She's feeling more energetic and open to the world. It's a great time to reconnect.",

        sections: [
            {
                title: "The Focus",
                icon: <Coffee size={20} className="text-sage-sprout" />,
                content: [
                    "Plan something fun. Surprise her.",
                    "Talk about future plans or dreams—she's feeling optimistic.",
                    "Bring some fresh energy into the relationship."
                ]
            },
            {
                title: "How to Support",
                icon: <MessageCircle size={20} className="text-sage-sprout" />,
                content: [
                    "Fun & Spontaneity: She is likely open to new experiences. Suggest something different.",
                    "Thoughtful Connection: A text during the day sets a playful tone.",
                    "Openness: Engage with her ideas. She's in a brainstorming mindset."
                ]
            },
            {
                title: "Intimacy",
                icon: <Heart size={20} className="text-sage-sprout" />,
                content: [
                    "Keep it playful and light.",
                    "Flirting goes a long way right now.",
                    "Enjoy the rising energy together."
                ]
            }
        ]
    },
    ovulatory: {
        label: "Ovulation Phase",
        color: "text-radiant-coral",
        bg: "bg-radiant-coral",
        heroVibe: "Peak Connection",
        heroDesc: "She is feeling confident and biologically primed for connection. Show her you notice.",

        sections: [
            {
                title: "The Focus",
                icon: <Heart size={20} className="text-radiant-coral" />,
                content: [
                    "Be present. She wants to connect with you.",
                    "Take her out—she likely wants to be active and social.",
                    "Don't be afraid to be bold with your affection."
                ]
            },
            {
                title: "How to Support",
                icon: <MessageCircle size={20} className="text-radiant-coral" />,
                content: [
                    "Active Appreciation: Compliments land deeper right now. Be vocal.",
                    "Social Engagement: It's a great time to be out together. Facilitate that.",
                    "Decisiveness: Confidence is highly attractive in this phase."
                ]
            },
            {
                title: "Intimacy",
                icon: <Heart size={20} className="text-radiant-coral" />,
                content: [
                    "High desire / High energy.",
                    "She wants to feel desired by you.",
                    "Let the passion flow."
                ]
            }
        ]
    },
    luteal: {
        label: "Luteal Phase",
        color: "text-dusty-slate",
        bg: "bg-dusty-slate",
        heroVibe: "Turning Inward",
        heroDesc: "She may be feeling more sensitive or critical as hormones shift. She needs safety and consistency.",

        sections: [
            {
                title: "The Focus",
                icon: <Moon size={20} className="text-dusty-slate" />,
                content: [
                    "Be steady. She needs a rock right now.",
                    "Validate her feelings even if you don't fully understand them.",
                    "Don't take irritability personally. It's often physical discomfort speaking."
                ]
            },
            {
                title: "How to Support",
                icon: <MessageCircle size={20} className="text-dusty-slate" />,
                content: [
                    "Validation: Just listening is often the solution. Don't rush to fix.",
                    "Practical Help: Reducing her to-do list is a form of affection.",
                    "Consistency: Reliability feels like love right now. Stick to the plans."
                ]
            },
            {
                title: "Intimacy",
                icon: <Heart size={20} className="text-dusty-slate" />,
                content: [
                    "Focus on grounding and closeness.",
                    "Emotional safety is the precursor to physical intimacy here.",
                    "Be patient and reassuring."
                ]
            }
        ]
    }
};

export default function PhaseDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Fallback to Menstrual if ID is invalid
    const phaseKey = (id && PHASE_DETAILS[id]) ? id : 'menstrual';
    const data = PHASE_DETAILS[phaseKey];

    return (
        <div className="h-full flex flex-col bg-dutch-white overflow-hidden relative">
            <div className={`absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[100px] opacity-20 pointer-events-none ${data.bg}`} />

            {/* Header */}
            <div className="px-6 pt-12 pb-4 flex items-center justify-between z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center active:scale-95 transition-all text-gunmetal/80 hover:text-gunmetal"
                >
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[14px] font-bold text-gunmetal/40 uppercase tracking-widest">
                    Phase Insight
                </span>
                <div className="w-10" /> {/* Spacer */}
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24 space-y-6">

                {/* Hero Title */}
                <div className="mt-2">
                    <div className={`inline-block px-3 py-1 rounded-full bg-white/50 mb-4 border border-gunmetal/5`}>
                        <span className={`text-[13px] font-bold uppercase tracking-wide ${data.color}`}>{data.label}</span>
                    </div>
                    <h1 className="text-[32px] font-display font-bold text-gunmetal mb-3 leading-tight">
                        {data.heroVibe}
                    </h1>
                    <p className="text-[17px] text-gunmetal/80 leading-relaxed font-sans">
                        {data.heroDesc}
                    </p>
                </div>

                {/* Dynamic Sections */}
                {data.sections.map((section, idx) => (
                    <BentoCard key={idx} className="glass-card p-5">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="p-2 bg-white/60 rounded-xl shadow-sm border border-white/40">
                                {section.icon}
                            </div>
                            <h3 className="text-[19px] font-display font-bold text-gunmetal">{section.title}</h3>
                        </div>
                        <ul className="space-y-3">
                            {section.content.map((item, i) => (
                                <li key={i} className="flex items-start space-x-3 text-[15px] text-gunmetal/90 leading-relaxed">
                                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${data.bg}`} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </BentoCard>
                ))}

            </div>
        </div>
    );
}
