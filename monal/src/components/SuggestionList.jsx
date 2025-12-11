export default function SuggestionList({ items = [] }) {
    return (
        <ul className="space-y-3">
            {items.map((item, i) => (
                <li key={i} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-ecru mt-2 flex-shrink-0" />
                    <p className="text-gunmetal/90 leading-relaxed font-sans">{item}</p>
                </li>
            ))}
        </ul>
    );
}
