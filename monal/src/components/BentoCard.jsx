import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function BentoCard({ children, className, onClick, isLoading = false, delay = 0 }) {
    if (isLoading) {
        return (
            <div className={clsx("glass rounded-[24px] p-4 animate-pulse bg-white/20", className)}>
                <div className="h-full w-full bg-gunmetal/5 rounded-[16px]" />
            </div>
        );
    }

    const CardComponent = onClick ? motion.div : 'div';

    return (
        <CardComponent
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: "easeOut" }}
            whileTap={onClick ? { scale: 0.96 } : undefined}
            className={clsx(
                "glass rounded-[24px] p-5 transition-all duration-300 relative overflow-hidden",
                "border border-white/40 shadow-sm",
                onClick && "cursor-pointer hover:shadow-md hover:bg-white/50",
                className
            )}
        >
            {children}
        </CardComponent>
    );
}
