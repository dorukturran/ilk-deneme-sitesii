'use client';

import { motion } from 'framer-motion';

export default function AutomationAnimation() {
    return (
        <div className="w-full h-full bg-[#0F1115] relative overflow-hidden flex items-center justify-center">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>

            {/* Central Server / Chip Unit */}
            <div className="relative z-10">
                {/* Outer Glow Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 rounded-full border border-blue-500/20 border-t-blue-500/80 border-r-transparent border-b-blue-500/80 border-l-transparent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />

                {/* Inner Ring */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 rounded-full border border-purple-500/20 border-t-transparent border-r-purple-500/80 border-b-transparent border-l-purple-500/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />

                {/* Core Chip */}
                <div className="w-16 h-16 bg-[#0A0C10] border border-white/10 rounded-xl relative flex items-center justify-center shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]">
                    <div className="w-12 h-12 bg-white/5 rounded-lg grid grid-cols-2 gap-1 p-1">
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 2, repeat: Infinity, times: [0, 0.5, 1] }}
                            className="bg-blue-500 rounded-sm"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                            className="bg-purple-500 rounded-sm"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                            className="bg-green-500 rounded-sm"
                        />
                        <motion.div
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                            className="bg-orange-500 rounded-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Floating Data Particles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    initial={{
                        x: 0,
                        y: 0,
                        opacity: 0
                    }}
                    animate={{
                        x: (Math.random() - 0.5) * 200,
                        y: (Math.random() - 0.5) * 200,
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 2
                    }}
                    style={{
                        top: '50%',
                        left: '50%'
                    }}
                />
            ))}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <motion.path
                    d="M0,50 Q50,40 100,50 T200,50"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                {/* Add more abstract SVG paths if needed */}
            </svg>
        </div>
    );
}
