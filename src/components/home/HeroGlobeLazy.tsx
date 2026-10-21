"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  deferNonCritical,
  onFirstUserIntent,
} from "@/lib/defer-non-critical";

const HeroGlobe = dynamic(() => import("@/components/home/HeroGlobe"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#F4F0EA]" aria-hidden="true" />
  ),
});

export default function HeroGlobeLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let activated = false;
    let cancelIdle = () => {};
    let cancelIntent = () => {};

    const activate = () => {
      if (activated) return;
      activated = true;
      cancelIdle();
      cancelIntent();
      setReady(true);
    };

    cancelIdle = deferNonCritical(activate, 2500);
    cancelIntent = onFirstUserIntent(activate);

    return () => {
      cancelIdle();
      cancelIntent();
    };
  }, []);

  if (!ready) {
    return <div className="absolute inset-0 bg-[#F4F0EA]" aria-hidden="true" />;
  }

  return <HeroGlobe />;
}
