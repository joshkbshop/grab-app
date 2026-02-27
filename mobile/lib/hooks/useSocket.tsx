"use client"

import socket from "@/lib/socket";
import { useEffect } from "react";

const useSocket = () => {
  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.disconnect();
    };
  }, []);

  return socket;
};


export default useSocket