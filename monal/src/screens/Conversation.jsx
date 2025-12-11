import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Mic, Sparkles, Heart } from 'lucide-react';
import BentoCard from '../components/BentoCard';

// VIBE-BASED CONVERSATION THEMES
const CONVERSATION_THEMES = {
    menstrual: {
        phase: "Menstrual",
        theme: "Validation & Safety",
        color: "text-warm-clay",
        bg: "bg-warm-clay",
        icon: <Heart size={24} className="text-warm-clay" />,
        hero: "Quiet Support",
        description: "Her world is internal right now. She doesn't need solutions or bright ideas. She needs to know she is safe to rest.",

        insights: [
            {
                title: "The Sentiment",
                desc: "Permission to stop. Your words should act as a release valve for her responsibilities."
            },
            {
                title: "The Tone",
                desc: "Calm, low, and unhurried. Speak with a downward inflection—grounding, not asking."
            },
            {
                title: "Themes to Explore",
                desc: "Reassurance without pressure. Simple acknowledgments of her effort. Silence is also a conversation right now."
            }
        ]
    },
    follicular: {
        phase: "Follicular",
        theme: "Curiosity & Play",
        color: "text-sage-sprout",
        bg: "bg-sage-sprout",
        icon: <Sparkles size={24} className="text-sage-sprout" />,
        hero: "Open Curiosity",
        description: "Her mind is opening up to new possibilities. Join her there. Be the partner who expands her world, not the one who limits it.",

        insights: [
            {
                title: "The Sentiment",
                desc: "Invitation. Your words should feel like opening a door to something fun."
            },
            {
                title: "The Tone",
                desc: "Light, buoyant, and slightly mischievous. A little tease goes a long way."
            },
            {
                title: "Themes to Explore",
                desc: "Future plans, lighthearted brainstorming, or simply 'What's caught your attention lately?'"
            }
        ]
    },
    ovulatory: {
        phase: "Ovulation",
        theme: "Desire & Appreciation",
        color: "text-radiant-coral",
        bg: "bg-radiant-coral",
        icon: <Mic size={24} className="text-radiant-coral" />,
        hero: "Vocal Appreciation",
        description: "She is radiating. Do not let it go unnoticed. It is a vulnerable thing to shine; your appreciation validates her confidence.",

        insights: [
            {
                title: "The Sentiment",
                desc: "Certainty. She wants to know, without a doubt, that you see her and you want her."
            },
            {
                title: "The Tone",
                desc: "Direct, confident, and perhaps a bit lower than usual. Eye contact is as important as the words.",
            },
            {
                title: "Themes to Explore",
                desc: "Direct appreciation. Vocalize what you admire about her. Invite her into a shared experience."
            }
        ]
    },
    luteal: {
        phase: "Luteal",
        theme: "Empathy & Stability",
        color: "text-dusty-slate",
        bg: "bg-dusty-slate",
        icon: <MessageCircle size={24} className="text-dusty-slate" />,
        hero: "Steadfastness",
        description: "The world might feel overwhelming to her. Your words are the anchor. You are the one thing that doesn't shake.",

        insights: [
            {
                title: "The Sentiment",
                desc: "Unconditional presence. 'I am here, even if it's messy.'"
            },
            {
                title: "The Tone",
                desc: "Patient and reassuring. Avoid defensiveness or 'fixing' energy at all costs."
            },
            {
                title: "Themes to Explore",
                desc: "Validation of feelings. 'Us against the world' mentality. Reaffirming your partnership."
            }
        ]
    }
};

export default function Conversation() {
    const { id } = useParams();
    const navigate = useNavigate();
    const phaseKey = (id && CONVERSATION_THEMES[id]) ? id : 'menstrual';
    const data = CONVERSATION_THEMES[phaseKey];

    return (
        <div className="h-full flex flex-col bg-dutch-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className={`absolute -top-10 -left-10 w-[350px] h-[350px] rounded-full blur-[100px] opacity-10 pointer-events-none ${data.bg}`} />

            {/* Header */}
            <div className="px-6 pt-12 pb-2 flex items-center justify-between z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center active:scale-95 transition-all text-gunmetal/80 hover:text-gunmetal"
                >
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[14px] font-bold text-gunmetal/40 uppercase tracking-widest">
                    The Language
                </span>
                <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
                <div className="mt-4 mb-8">
                    <div className="flex items-center space-x-2 mb-4">
                        <div className={`p-2 rounded-full bg-white/50 border border-gunmetal/5`}>
                            {data.icon}
                        </div>
                        <span className={`text-[13px] font-bold uppercase tracking-wide ${data.color}`}>{data.theme}</span>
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
