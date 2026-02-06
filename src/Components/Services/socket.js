import { io } from "socket.io-client";

let socket;

export const getSocket = () => {
  if (!socket) {
    const token = localStorage.getItem("vendorToken");

    socket = io("http://13.235.172.209:9000", {
      auth: { token }, // Optional: if your server authenticates socket connections
    });

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
      const vendor = JSON.parse(localStorage.getItem("vendor"));
      if (vendor?._id) {
        socket.emit("register", { userId: vendor._id });
      }
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });
  }

  return socket;
};
