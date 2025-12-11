import { Home as HomeIcon, Calendar, Heart, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

export default function Navbar() {
    const navLinkClass = ({ isActive }) =>
        clsx(
            "flex flex-col items-center space-y-1 transition-colors duration-200",
            isActive ? "text-gunmetal" : "text-gunmetal/40 hover:text-gunmetal/60"
        );

    return (
        <nav className="absolute bottom-0 left-0 right-0 h-[80px] bg-white/80 backdrop-blur-xl border-t border-gunmetal/5 flex items-start justify-around pt-4 pb-8 px-6 z-40 rounded-b-[40px]">
            <NavLink to="/home" className={navLinkClass}>
                <HomeIcon size={24} strokeWidth={2.5} />
            </NavLink>
            <NavLink to="/cycle" className={navLinkClass}>
                <Calendar size={24} strokeWidth={2.5} />
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
                <Settings size={24} strokeWidth={2.5} />
            </NavLink>
        </nav>
    );
}
