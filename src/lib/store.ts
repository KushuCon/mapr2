import { create } from "zustand";
import type { User, Memory } from "./api";

interface AppStore {
  user: User | null;
  memories: Memory[];
  isAuthLoading: boolean;

  setAuth: (user: User) => void;    // no more token param
  clearAuth: () => void;
  setMemories: (memories: Memory[]) => void;
  addMemory: (memory: Memory) => void;
  removeMemory: (id: string) => void;
  setAuthLoading: (v: boolean) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const useStore = create<AppStore>((set) => ({
  user: null,
  memories: [],
  isAuthLoading: true,
  isDark: localStorage.getItem("echo_theme") !== "light", // theme pref is fine in localStorage

  setAuth: (user) => {
    set({ user }); // no token to store — cookie handles it
  },

  clearAuth: () => {
    set({ user: null, memories: [] });
    // cookie is cleared server-side by /api/auth/logout
  },

  setMemories: (memories) => set({ memories }),
  addMemory: (memory) => set((s) => ({ memories: [memory, ...s.memories] })),
  removeMemory: (id) =>
    set((s) => ({ memories: s.memories.filter((m) => m._id !== id) })),
  setAuthLoading: (v) => set({ isAuthLoading: v }),
  toggleTheme: () =>
    set((s) => {
      const next = !s.isDark;
      localStorage.setItem("echo_theme", next ? "dark" : "light");
      return { isDark: next };
    }),
}));

