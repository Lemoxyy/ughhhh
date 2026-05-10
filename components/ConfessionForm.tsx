"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader } from "lucide-react";
import { toast } from "react-hot-toast";

interface ConfessionFormProps {
  onSubmit: (content: string) => Promise<void>;
}

export function ConfessionForm({ onSubmit }: ConfessionFormProps) {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error("Please write a confession!");
      return;
    }

    if (content.length > 500) {
      toast.error("Confession is too long (max 500 characters)");
      return;
    }

    setIsLoading(true);
    try {
      await onSubmit(content);
      setContent("");
      toast.success("Confession sent anonymously! 🎭");
    } catch (error) {
      console.error("Error submitting confession:", error);
      toast.error("Failed to send confession");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full flex justify-center"
    >
      <div className="relative group w-full max-w-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/50 via-purple-500/50 to-blue-500/50 rounded-3xl blur-3xl opacity-30 group-focus-within:opacity-60 transition-opacity duration-500"></div>

        <form
          onSubmit={handleSubmit}
          className="relative bg-white/12 backdrop-blur-2xl border-2 border-white/40 rounded-3xl p-10 hover:border-white/60 transition-all duration-300 shadow-2xl group-focus-within:shadow-pink-500/30"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-black gradient-text mb-3">
              Share Your Secret 🤫
            </h2>
            <p className="text-white/60 text-base font-semibold tracking-wide">
              Express yourself anonymously
            </p>
          </div>

          <div className="space-y-6">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind? No one will know it's you..."
              maxLength={500}
              rows={7}
              className="w-full bg-gradient-to-br from-white/15 to-white/8 border-2 border-white/40 rounded-2xl px-7 py-5 text-white text-lg placeholder:text-white/40 focus:outline-none focus:border-white/70 focus:bg-white/25 transition-all duration-300 resize-none font-medium leading-relaxed focus:ring-2 focus:ring-pink-500/40 focus:shadow-lg focus:shadow-pink-500/20"
            />

            <div className="flex items-center justify-between px-3 py-1">
              <motion.span
                initial={false}
                animate={{
                  color:
                    content.length > 450 ? "#ff6b6b" : "rgba(255,255,255,0.6)",
                }}
                className="text-sm font-bold"
              >
                {content.length} / 500
              </motion.span>

              <motion.button
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                disabled={isLoading || !content.trim()}
                type="submit"
                className="px-10 py-4 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-pink-500/40 text-lg border border-white/30"
              >
                {isLoading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Anonymously
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
