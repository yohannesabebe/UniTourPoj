"use client";

import { sdk } from "@farcaster/miniapp-sdk";
import { useEffect } from "react";
import MemoryGame from "@/components/memory-game";

export default function Home() {
  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return <MemoryGame />;
}
