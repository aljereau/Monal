import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';

import Onboarding from '../screens/Onboarding';
import Home from '../screens/Home';
import CycleView from '../screens/CycleView';
import PhaseDetails from '../screens/PhaseDetails';
import Settings from '../screens/Settings';
import DateIdeas from '../screens/DateIdeas';
import Intimacy from '../screens/Intimacy';
import Conversation from '../screens/Conversation';
import Navbar from '../components/Navbar';

// Layout for Tab Screens (Home, Cycle, Settings)
function TabLayout() {
    return (
        <>
            <div className="h-full flex flex-col pb-[80px]"> {/* Padding for fixed Navbar */}
                <Outlet />
            </div>
            <Navbar />
        </>
    );
}

// Wrapper to animate page transitions
function PageTransition({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full w-full"
        >
            {children}
        </motion.div>
    );
}

// Wrapper for modal-like screens (slide up)
function ModalTransition({ children }) {
    return (
        <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="h-full w-full bg-dutch-white z-50 absolute inset-0"
        >
            {children}
        </motion.div>
    );
}

export default function AnimatedRoutes() {
    const location = useLocation();
    const hasOnboarded = localStorage.getItem('monal_cycle_start');

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                {/* Onboarding Flow (Stack) */}
                <Route
                    path="/"
                    element={
                        hasOnboarded ? <Navigate to="/home" replace /> : <PageTransition><Onboarding /></PageTransition>
                    }
                />
                <Route
                    path="/onboarding"
                    element={<PageTransition><Onboarding /></PageTransition>}
                />

                {/* Tab Flow */}
                <Route element={<TabLayout />}>
                    <Route
                        path="/home"
                        element={<PageTransition><Home /></PageTransition>}
                    />
                    <Route
                        path="/cycle"
                        element={<PageTransition><CycleView /></PageTransition>}
                    />
                    <Route
                        path="/settings"
                        element={<PageTransition><Settings /></PageTransition>}
                    />
                </Route>

                {/* Details (Stack - Simulate Modal/Push) */}
                <Route
                    path="/phase/:id"
                    element={<ModalTransition><PhaseDetails /></ModalTransition>}
                />
                <Route
                    path="/date-ideas/:id"
                    element={<ModalTransition><DateIdeas /></ModalTransition>}
                />
                <Route
                    path="/intimacy/:id"
                    element={<ModalTransition><Intimacy /></ModalTransition>}
                />
                <Route
                    path="/conversation/:id"
                    element={<ModalTransition><Conversation /></ModalTransition>}
                />
            </Routes>
        </AnimatePresence>
    );
}
