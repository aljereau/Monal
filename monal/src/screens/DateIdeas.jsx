import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, DollarSign, CheckCircle } from 'lucide-react';
import BentoCard from '../components/BentoCard';

// DATE BLUEPRINTS
const DATE_BLUEPRINTS = {
    menstrual: {
        phase: "Menstrual",
        theme: "Low Friction / High Comfort",
        color: "text-warm-clay",
        bg: "bg-warm-clay",
        ideas: [
            {
                title: "The Comfort Night",
                tag: "Home Base",
                desc: "Don't make her go out. Bring the experience to her.",
                steps: [
                    "Order her favorite comfort food (Thai/Pizza) 45 mins early.",
                    "Set up the living room with blankets and dim lighting.",
                    "Pick a movie she knows and loves (comfort watch).",
                    "Goal: Allowing her to relax completely."
                ],
                specs: { time: "2-3 Hours", cost: "$$", energy: "Relaxed" }
            },
            {
                title: "The Quiet Walk",
                tag: "Nature",
                desc: "Low stimulation. Fresh air. Just being together.",
                steps: [
                    "Drive to a quiet park or beach.",
                    "Bring hot coffee/tea in a thermos.",
                    "Walk slowly. Let the silence be comfortable.",
                    "Goal: Connection without pressure."
                ],
                specs: { time: "45 Mins", cost: "Free", energy: "Gentle" }
            }
        ]
    },
    follicular: {
        phase: "Follicular",
        theme: "Novelty / Adventure",
        color: "text-sage-sprout",
        bg: "bg-sage-sprout",
        ideas: [
            {
                title: "The Explorer",
                tag: "Activity",
                desc: "She's feeling open to new things. Share a new experience.",
                steps: [
                    "Find a new arcade, market, or activity you haven't tried.",
                    "Keep the schedule loose and spontaneous.",
                    "Have fun with it—playful competition is good.",
                    "Goal: Shared laughter and memory making."
                ],
                specs: { time: "3 Hours", cost: "$$", energy: "High" }
            },
            {
                title: "The Gastro-Tour",
                tag: "Food",
                desc: "Try that new spot she's been curious about.",
                steps: [
                    "Book a table at a place with sharing plates.",
                    "Order a few things to try together.",
                    "Go for a drink or walk afterwards.",
                    "Goal: Enjoying good food and conversation."
                ],
                specs: { time: "2 Hours", cost: "$$$", energy: "Moderate" }
            }
        ]
    },
    ovulatory: {
        phase: "Ovulation",
        theme: "High Energy / Social",
        color: "text-radiant-coral",
        bg: "bg-radiant-coral",
        ideas: [
            {
                title: "The Night Out",
                tag: "Celebration",
                desc: "She's feeling confident. Celebrate that.",
                steps: [
                    "Reservations at a nice spot.",
                    "Dress up a little—effort is attractive.",
                    "Focus on her. Make her feel special.",
                    "Goal: Romantic connection."
                ],
                specs: { time: "Late Night", cost: "$$$$", energy: "High" }
            },
            {
                title: "The Adventure",
                tag: "Action",
                desc: "Do something active and exciting together.",
                steps: [
                    "Dancing, a comedy show, or a rooftop venue.",
                    "Keep the energy up.",
                    "Enjoy the chemistry between you.",
                    "Goal: Excitement and fun."
                ],
                specs: { time: "3-4 Hours", cost: "$$$", energy: "High" }
            }
        ]
    },
    luteal: {
        phase: "Luteal",
        theme: "Stability / Connection",
        color: "text-dusty-slate",
        bg: "bg-dusty-slate",
        ideas: [
            {
                title: "Cooking Together",
                tag: "Connection",
                desc: "Quality time without distractions.",
                steps: [
                    "Pick a recipe to cook together.",
                    "Put phones away.",
                    "Ask how she's really doing and listen.",
                    "Goal: Emotional closeness."
                ],
                specs: { time: "Evening", cost: "$", energy: "Moderate" }
            },
            {
                title: "The Bookstore Date",
                tag: "Quiet",
                desc: "Low-pressure company.",
                steps: [
                    "Go to a large bookstore or library.",
                    "Browse separately then show each other what you found.",
                    "Coffee and pastries afterwards.",
                    "Goal: Intellectual intimacy."
                ],
                specs: { time: "2 Hours", cost: "$", energy: "Low" }
            }
        ]
    }
};

export default function DateIdeas() {
    const { id } = useParams();
    const navigate = useNavigate();
    const phaseKey = (id && DATE_BLUEPRINTS[id]) ? id : 'menstrual';
    const data = DATE_BLUEPRINTS[phaseKey];

    return (
        <div className="h-full flex flex-col bg-dutch-white relative overflow-hidden">
            <div className={`absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 pointer-events-none ${data.bg}`} />

            {/* Header */}
            <div className="px-6 pt-12 pb-2 flex items-center justify-between z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center active:scale-95 transition-all text-gunmetal/80 hover:text-gunmetal"
                >
                    <ArrowLeft size={24} />
                </button>
                <span className="text-[14px] font-bold text-gunmetal/40 uppercase tracking-widest">
                    Date Blueprints
                </span>
                <div className="w-10" />
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
                <div className="mt-2 mb-8">
                    <div className={`inline-block px-3 py-1 rounded-full bg-white/50 mb-4 border border-gunmetal/5`}>
                        <span className={`text-[13px] font-bold uppercase tracking-wide ${data.color}`}>{data.theme}</span>
                    </div>
                    <h1 className="text-[32px] font-display font-bold text-gunmetal leading-tight">
                        Date Ideas
                    </h1>
                    <p className="text-[17px] text-gunmetal/70 mt-2 font-sans">
                        Curated experiences for the <span className={`font-semibold ${data.color}`}>{data.phase} Phase</span>.
                    </p>
                </div>

                <div className="space-y-6">
                    {data.ideas.map((idea, idx) => (
                        <BentoCard key={idx} className="glass-card p-0 overflow-hidden group">
                            <div className="p-6 pb-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="px-2 py-0.5 rounded bg-gunmetal/5 text-[11px] font-bold uppercase tracking-wider text-gunmetal/60">
                                        {idea.tag}
                                    </div>
                                    <div className="flex items-center space-x-3 text-[13px] font-medium text-gunmetal/40">
                                        <span className="flex items-center"><Clock size={12} className="mr-1" /> {idea.specs.time}</span>
                                        <span className="flex items-center"><DollarSign size={12} className="mr-1" /> {idea.specs.cost}</span>
                                    </div>
                                </div>

                                <h3 className="text-[22px] font-display font-bold text-gunmetal mb-2 group-hover:text-warm-clay transition-colors">
                                    {idea.title}
                                </h3>
                                <p className="text-[15px] text-gunmetal/80 leading-relaxed mb-4">
                                    {idea.desc}
                                </p>

                                <div className="space-y-3 bg-white/40 -mx-6 -mb-6 p-6 border-t border-gunmetal/5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-gunmetal/30 block mb-2">The Plan</span>
                                    {idea.steps.map((step, i) => (
                                        <div key={i} className="flex items-start space-x-3">
                                            <CheckCircle size={16} className={`mt-0.5 flex-shrink-0 ${data.color} opacity-60`} />
                                            <span className="text-[14px] text-gunmetal/90 leading-snug">{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </BentoCard>
                    ))}
                </div>
            </div>
        </div>
    );
}
