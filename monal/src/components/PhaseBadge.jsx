export default function PhaseBadge({ phase }) {
    return (
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-gunmetal/5 border border-gunmetal/10">
            <span className="text-sm font-medium text-gunmetal capitalize">{phase || 'Unknown'}</span>
        </div>
    );
}
