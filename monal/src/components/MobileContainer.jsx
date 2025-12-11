import clsx from 'clsx';

export default function MobileContainer({ children, className }) {
    return (
        <div className="min-h-screen w-full flex justify-center items-center bg-gunmetal p-0 sm:p-8">
            <div
                className={clsx(
                    "w-full max-w-[390px] h-[100dvh] sm:h-[844px]", // iPhone dimensions constraint
                    "bg-dutch-white text-gunmetal overflow-hidden relative", // Monal Base Styles
                    "sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-zinc-800", // Phone Bezel Hardware effect on desktop
                    "flex flex-col",
                    className
                )}
            >
                {/* iOS StatusBar Placeholder */}
                <div className="h-12 w-full flex-none z-50 pointer-events-none" />

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto no-scrollbar relative w-full">
                    {children}
                </div>

                {/* Home Indicator Placeholder */}
                <div className="h-8 w-full flex-none flex justify-center items-center pb-2 z-50 pointer-events-none">
                    <div className="w-32 h-1 rounded-full bg-gunmetal/20" />
                </div>
            </div>
        </div>
    );
}
