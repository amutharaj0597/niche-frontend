// src/lib/socket.js
import { io } from "socket.io-client";
import useAuth from "../store/auth";

let socket;

export function initSocket() {
  const { token, user } = useAuth.getState();
  if (!token || !user) return null;

  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL.replace("/api", ""), {
      auth: { token },
    });

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
      socket.emit("registerUser", user._id);
    });

    socket.on("disconnect", () => {
      console.log("❌ Socket disconnected");
    });
  }
  return socket;
}

export function getSocket() {
  return socket;
}
