import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BackupButton = ({ status, onStatusChange }) => {
    // Helper to determine if we are in a failed state
    const isFailed = status.endsWith("failed");
    const isLoading = status.endsWith("loading");

    // Helper to determine background color
    const getBackgroundColor = () => {
        if (isFailed) return "#FF4757";
        return "#00D664"; // Default green for all other states
    };

    // Determine the current phase
    const phase = status.split("_")[0]; // "connect", "approve", "sign"

    return (
        <div className="relative z-10">
            <motion.button
                layout
                // Remove onClick for now as we are using manual controls
                // onClick={handleClick} 
                animate={{
                    backgroundColor: getBackgroundColor(),
                    x: isFailed ? [0, -4, 4, -4, 4, 0] : 0
                }}
                disabled={status !== "connect_idle"} // Only clickable in initial state if we were using click
                aria-label={`Backup status: ${status}`}
                aria-live="polite"
                whileHover={status === "connect_idle" ? { scale: 1.02 } : {}}
                whileTap={status === "connect_idle" ? { scale: 0.98 } : {}}
                className={`relative flex items-center justify-center rounded-full 
          text-white font-medium
          outline-none overflow-hidden
          focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900
          py-2 px-4
          ${status === "connect_idle" ? "cursor-pointer" : "cursor-default"}
        `}
                transition={{
                    layout: { type: "spring", stiffness: 400, damping: 30 },
                    backgroundColor: { duration: 0.2 },
                    x: { duration: 0.35, ease: "linear" }
                }}
            >
                <motion.div
                    layout
                    className="flex items-center justify-center leading-7"
                >
                    {/* 1. ICON SECTION */}
                    <AnimatePresence>
                        {(status !== "connect_idle" && status !== "approve_idle" && status !== "sign_idle") && (
                            <motion.div
                                key="icon-wrapper"
                                initial={{ width: 0, scale: 0, opacity: 0, marginRight: 0, filter: "blur(2px)" }}
                                animate={{ width: "auto", scale: 1, opacity: 1, marginRight: 8, filter: "blur(0px)" }}
                                exit={{ width: 0, scale: 0, opacity: 0, marginRight: 0, filter: "blur(2px)" }}
                                transition={{
                                    width: { duration: 0.25, ease: "easeOut" },
                                    marginRight: { duration: 0.25, ease: "easeOut" },
                                    scale: { duration: 0.25, type: "spring", stiffness: 500, damping: 30 },
                                    opacity: { duration: 0.125 },
                                    filter: { duration: 0.25 }
                                }}
                                className="flex items-center justify-center overflow-hidden"
                            >
                                <StatusIcon status={status} />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* 2. TEXT SECTION */}
                    <motion.div layout className="flex items-center whitespace-nowrap">

                        {/* --- CONNECT WALLET FLOW --- */}
                        {phase === "connect" && (
                            <>
                                <motion.span layout className="relative z-20">Connect</motion.span>
                                <AnimatePresence initial={false}>
                                    {status === "connect_idle" && (
                                        <motion.span
                                            key="wallet"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            &nbsp;Wallet
                                        </motion.span>
                                    )}
                                    {status === "connect_loading" && (
                                        <motion.span
                                            key="ing"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            ing
                                        </motion.span>
                                    )}
                                    {status === "connect_failed" && (
                                        <motion.span
                                            key="failed"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            &nbsp;Failed
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </>
                        )}

                        {/* --- APPROVE MESSAGE FLOW --- */}
                        {phase === "approve" && (
                            <>
                                <motion.span layout className="relative z-20">Approv</motion.span>
                                <AnimatePresence initial={false}>
                                    {status === "approve_idle" && (
                                        <motion.span
                                            key="e_message"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            e&nbsp;Message
                                        </motion.span>
                                    )}
                                    {status === "approve_loading" && (
                                        <motion.span
                                            key="ing_message"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            ing&nbsp;Message
                                        </motion.span>
                                    )}
                                    {status === "approve_failed" && (
                                        <motion.span
                                            key="al_failed"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            al&nbsp;Failed
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </>
                        )}

                        {/* --- SIGN MESSAGE FLOW --- */}
                        {phase === "sign" && (
                            <>
                                <motion.span layout className="relative z-20">Sign</motion.span>
                                <AnimatePresence initial={false}>
                                    {status === "sign_idle" && (
                                        <motion.span
                                            key="message"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            &nbsp;Message
                                        </motion.span>
                                    )}
                                    {status === "sign_loading" && (
                                        <motion.span
                                            key="ing_message"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            ing&nbsp;Message
                                        </motion.span>
                                    )}
                                    {status === "sign_failed" && (
                                        <motion.span
                                            key="ing_failed"
                                            initial={{ opacity: 0, width: 0 }}
                                            animate={{ opacity: 1, width: "auto" }}
                                            exit={{ opacity: 0, width: 0 }}
                                            transition={{ duration: 0.25, ease: "easeOut" }}
                                        >
                                            ing&nbsp;Failed
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </>
                        )}

                    </motion.div>
                </motion.div>
            </motion.button>
        </div>
    );
};

const StatusIcon = ({ status }) => {
    const isFailed = status.endsWith("failed");
    const isLoading = status.endsWith("loading");

    return (
        <div className="relative w-5 h-5 flex items-center justify-center">
            {/* Background Circle - White */}
            <motion.div
                className="absolute inset-0 bg-white rounded-full z-10"
                initial={{ scale: 0 }}
                animate={{ scale: isFailed ? 1 : 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
            />

            {/* Spinner */}
            <AnimatePresence>
                {isLoading && (
                    <div className="absolute inset-0 z-0">
                        <motion.svg
                            key="spinner"
                            width="100%"
                            height="100%"
                            viewBox="0 0 24 24"
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: 1,
                                rotate: [0, 1800]
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                opacity: { duration: 0.125 },
                                rotate: {
                                    duration: 2,
                                    ease: "easeInOut",
                                    repeat: Infinity,
                                },
                            }}
                        >
                            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" fill="transparent" />
                            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" fill="transparent" strokeLinecap="round" strokeDasharray="16 48" />
                        </motion.svg>
                    </div>
                )}
            </AnimatePresence>

            {/* Cross (Failed) */}
            <AnimatePresence>
                {isFailed && (
                    <svg
                        key="cross"
                        width="10" height="10" viewBox="0 0 12 12" fill="none"
                        className="relative z-20"
                        style={{ overflow: "visible" }}
                    >
                        <motion.path
                            d="M1 1L11 11M11 1L1 11"
                            stroke="#FF4757"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.19, ease: "easeOut" }}
                        />
                    </svg>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BackupButton;
