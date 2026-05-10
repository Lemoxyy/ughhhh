import { create } from "zustand";

export interface Confession {
  id: string;
  content: string;
  created_at: string;
  reactions: {
    [key: string]: number; // emoji: count
  };
  replies: Reply[];
}

export interface Reply {
  id: string;
  content: string;
  confession_id: string;
  created_at: string;
}

interface ConfessionStore {
  confessions: Confession[];
  setConfessions: (confessions: Confession[]) => void;
  addConfession: (confession: Confession) => void;
  removeConfession: (id: string) => void;
  updateConfession: (id: string, confession: Partial<Confession>) => void;
  addReply: (confessionId: string, reply: Reply) => void;
  addReaction: (confessionId: string, emoji: string) => void;
}

export const useConfessionStore = create<ConfessionStore>((set) => ({
  confessions: [],
  setConfessions: (confessions) => set({ confessions }),
  addConfession: (confession) =>
    set((state) => ({
      confessions: [confession, ...state.confessions],
    })),
  removeConfession: (id) =>
    set((state) => ({
      confessions: state.confessions.filter((c) => c.id !== id),
    })),
  updateConfession: (id, updates) =>
    set((state) => ({
      confessions: state.confessions.map((c) =>
        c.id === id ? { ...c, ...updates } : c,
      ),
    })),
  addReply: (confessionId, reply) =>
    set((state) => ({
      confessions: state.confessions.map((c) =>
        c.id === confessionId
          ? { ...c, replies: [...(c.replies || []), reply] }
          : c,
      ),
    })),
  addReaction: (confessionId, emoji) =>
    set((state) => ({
      confessions: state.confessions.map((c) =>
        c.id === confessionId
          ? {
              ...c,
              reactions: {
                ...c.reactions,
                [emoji]: (c.reactions[emoji] || 0) + 1,
              },
            }
          : c,
      ),
    })),
}));
