"use client";

import dynamic from "next/dynamic";

const BrewyardScene = dynamic(() => import("./BrewyardScene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneLoader() {
  return <BrewyardScene />;
}