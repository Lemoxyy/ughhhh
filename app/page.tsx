"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ConfessionForm } from "@/components/ConfessionForm";
import { ConfessionCard } from "@/components/ConfessionCard";
import { Confession, Reply, useConfessionStore } from "@/lib/store";
import { Loader, Sparkles } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const {
    confessions,
    setConfessions,
    addConfession,
    updateConfession,
    addReply,
  } = useConfessionStore();
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(true);

  // Fetch initial confessions
  useEffect(() => {
    fetchConfessions();
    const interval = setInterval(fetchConfessions, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const fetchConfessions = async () => {
    try {
      const response = await fetch("/api/confessions");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setConfessions(data || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching confessions:", error);
      if (confessions.length === 0) {
        setLoading(false);
      }
    }
  };

  const handleSubmitConfession = async (content: string) => {
    try {
      const response = await fetch("/api/confessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      const newConfession = await response.json();

      // Add mock structure if needed
      const formattedConfession: Confession = {
        ...newConfession,
        reactions: newConfession.reactions || {},
        replies: newConfession.replies || [],
      };

      addConfession(formattedConfession);
      await fetchConfessions();
    } catch (error) {
      console.error("Error submitting confession:", error);
      throw error;
    }
  };

  const handleReaction = async (confessionId: string, emoji: string) => {
    try {
      const response = await fetch(
        `/api/confessions/${confessionId}/reactions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ emoji }),
        },
      );

      if (!response.ok) throw new Error("Failed to add reaction");

      const updated = await response.json();
      updateConfession(confessionId, {
        reactions: updated.reactions,
      });
    } catch (error) {
      console.error("Error adding reaction:", error);
      toast.error("Failed to add reaction");
    }
  };

  const handleReply = async (confessionId: string, content: string) => {
    try {
      const response = await fetch(`/api/confessions/${confessionId}/replies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Failed to add reply");

      const reply = await response.json();
      addReply(confessionId, reply);
      toast.success("Reply added! 💬");
    } catch (error) {
      console.error("Error adding reply:", error);
      toast.error("Failed to add reply");
    }
  };

  return (
    <>
      <Toaster position="top-right" />

      <div className="min-h-screen relative overflow-hidden">
        {/* Animated background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full blur-3xl opacity-10"
          />
          <motion.div
            animate={{
              rotate: -360,
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-10"
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-b from-black/60 to-black/40 border-b-2 border-white/25 w-full"
          >
            <div className="w-full px-4 py-10 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-center">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0], y: [0, -5, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl filter drop-shadow-xl"
                >
                  🎭
                </motion.div>
                <div>
                  <h1 className="text-5xl md:text-6xl font-black gradient-text leading-tight">
                    DAV Core
                  </h1>
                  <p className="text-sm text-white/60 font-bold tracking-widest uppercase mt-3">
                    Anonymous Confessions
                  </p>
                </div>
              </div>
            </div>
          </motion.header>

          {/* Main container - centered */}
          <main className="flex-1 flex flex-col items-center justify-start w-full px-4 py-8">
            <div className="w-full max-w-3xl">
              {/* Form section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-16"
              >
                <ConfessionForm onSubmit={handleSubmitConfession} />
              </motion.div>

              {/* Confessions list */}
              <div className="w-full">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center mb-10"
                >
                  <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-2 flex items-center justify-center gap-3">
                    <Sparkles
                      size={28}
                      className="text-pink-400 animate-float"
                    />
                    Latest Confessions
                    <Sparkles
                      size={28}
                      className="text-blue-400 animate-float"
                      style={{ animationDelay: "1s" }}
                    />
                  </h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full mx-auto mt-4"></div>
                </motion.div>

                {loading ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20"
                  >
                    <Loader
                      size={50}
                      className="animate-spin text-blue-400 mb-4"
                    />
                    <p className="text-white/50 text-lg">
                      Loading confessions...
                    </p>
                  </motion.div>
                ) : confessions.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-16 glass rounded-3xl border border-white/20 backdrop-blur-md"
                  >
                    <p className="text-white/60 text-xl font-medium mb-3">
                      No confessions yet 👀
                    </p>
                    <p className="text-white/40 text-sm">
                      Be the first to share your secret! 👆
                    </p>
                  </motion.div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    <div className="space-y-6">
                      {confessions.map((confession, idx) => (
                        <motion.div
                          key={confession.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: idx * 0.05 }}
                        >
                          <ConfessionCard
                            confession={confession}
                            onReaction={(emoji) =>
                              handleReaction(confession.id, emoji)
                            }
                            onReply={(content) =>
                              handleReply(confession.id, content)
                            }
                          />
                        </motion.div>
                      ))}
                    </div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </main>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20 border-t border-white/20 py-12 text-center px-4"
          >
            <div className="max-w-2xl mx-auto">
              <p className="mb-3 text-white/70 text-lg font-medium">
                💭 Share anonymously, connect authentically
              </p>
              <p className="text-white/50 text-sm">
                Confessions reset daily • Your privacy is protected • Built with
                ❤️
              </p>
            </div>
          </motion.footer>
        </div>
      </div>
    </>
  );
}
