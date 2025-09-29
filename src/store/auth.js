//src/store/auth.js
import { create } from "zustand";
import api from "../lib/api";

const LS_KEY = "niche_auth";

const useAuth = create((set, get) => ({
  token: null,
  user: null,
  isHydrated: false,

  isAuthed: false,

  hydrate() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        set({
          token: parsed.token || null,
          user: parsed.user || null,
          isAuthed: !!parsed.token,
          isHydrated: true,
        });
      } else {
        set({ isHydrated: true });
      }
    } catch {
      set({ isHydrated: true });
    }
  },

  _persist() {
    const { token, user } = get();
    localStorage.setItem(LS_KEY, JSON.stringify({ token, user }));
  },

  async login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    set({ token: data.token, user: data.user, isAuthed: true });
    get()._persist();
    return data.user;
  },

  async signup(username, email, password) {
    const { data } = await api.post("/auth/signup", { username, email, password });
    set({ token: data.token, user: data.user, isAuthed: true });
    get()._persist();
    return data.user;
  },

  logout() {
    set({ token: null, user: null, isAuthed: false });
    localStorage.removeItem(LS_KEY);
  },
}));

// hydrate once on import
useAuth.getState().hydrate();

export default useAuth;
