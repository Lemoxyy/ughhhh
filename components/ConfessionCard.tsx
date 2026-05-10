"use client";

import { Confession, Reply } from "@/lib/store";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Send } from "lucide-react";
import "animate.css";

interface ConfessionCardProps {
  confession: Confession;
  onReaction: (emoji: string) => void;
  onReply: (content: string) => void;
}

export const emojis = ["👍", "❤️", "😂", "😮", "😢", "🔥"];

export function ConfessionCard({
  confession,
  onReaction,
  onReply,
}: ConfessionCardProps) {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (replyContent.trim()) {
      onReply(replyContent);
      setReplyContent("");
      setShowReplyInput(false);
    }
  };

  const totalReactions = Object.values(confession.reactions || {}).reduce(
    (a, b) => a + b,
    0,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>

      <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 hover:border-white/50 transition-all duration-300 shadow-xl group-hover:shadow-purple-500/20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/20">
          <span className="text-xs text-white/50 font-bold tracking-widest uppercase">
            💭 Anonymous Confession
          </span>
          <span className="text-xs text-white/40 font-medium">
            {new Date(confession.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        {/* Content */}
        <p className="text-white/95 text-lg leading-relaxed mb-8 font-light select-none">
          {confession.content}
        </p>

        {/* Reactions */}
        <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
          {emojis.map((emoji) => {
            const count = confession.reactions?.[emoji] || 0;
            return (
              <motion.button
                key={emoji}
                whileHover={{ scale: 1.2, y: -4 }}
                whileTap={{ scale: 0.85 }}
                onClick={() => onReaction(emoji)}
                className={`px-5 py-3 rounded-2xl text-2xl font-bold transition-all duration-300 border-2 flex items-center gap-2.5 backdrop-blur-sm ${
                  count > 0
                    ? "bg-gradient-to-br from-white/25 to-white/10 border-white/50 shadow-lg shadow-white/20"
                    : "bg-white/8 border-white/25 hover:bg-white/15 hover:border-white/40"
                }`}
              >
                <span>{emoji}</span>
                {count > 0 && (
                  <span className="text-white/90 text-sm font-bold bg-white/20 px-2 py-0.5 rounded-lg">
                    {count}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowReplies(!showReplies)}
            className="py-3 px-8 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-blue-500/40 border border-white/30"
          >
            <MessageCircle size={22} />
            <span>{confession.replies?.length || 0} Replies</span>
          </motion.button>
        </div>

        {/* Replies Section */}
        <AnimatePresence>
          {showReplies && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 space-y-4 border-t-2 border-white/30 pt-8"
            >
              {/* Reply Input */}
              {!showReplyInput ? (
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowReplyInput(true)}
                  className="w-full py-4 px-6 bg-gradient-to-r from-white/12 to-white/5 hover:from-white/20 hover:to-white/12 text-white/80 hover:text-white rounded-2xl font-bold text-base transition-all duration-300 border-2 border-white/25 hover:border-white/50 hover:shadow-lg"
                >
                  ✍️ Write a reply...
                </motion.button>
              ) : (
                <form onSubmit={handleReply} className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Your anonymous reply..."
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    className="flex-1 bg-gradient-to-br from-white/15 to-white/8 border-2 border-white/30 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/70 focus:bg-white/25 transition-all duration-300 font-medium text-base focus:ring-2 focus:ring-blue-500/30"
                    autoFocus
                  />
                  <motion.button
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    type="submit"
                    className="px-6 py-4 bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-2xl transition-all duration-300 shadow-xl hover:shadow-blue-500/40 font-bold border border-white/30 flex items-center justify-center"
                  >
                    <Send size={22} />
                  </motion.button>
                </form>
              )}

              {/* Replies List */}
              <div className="space-y-4 mt-6">
                {confession.replies?.map((reply, idx) => (
                  <motion.div
                    key={reply.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-gradient-to-br from-white/12 to-white/5 rounded-2xl p-5 border-2 border-white/25 hover:border-white/50 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 group"
                  >
                    <p className="text-white/95 text-base mb-3 font-medium leading-relaxed">
                      {reply.content}
                    </p>
                    <span className="text-xs text-white/50 font-medium tracking-wide">
                      {new Date(reply.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
