/* eslint-disable react-hooks/set-state-in-effect */
// lib/hooks/useMounted.ts
import { useEffect, useState } from "react";

export default function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
