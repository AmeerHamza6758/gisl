"use client";

import React, { useEffect, useState } from "react";
import { loader, type LoaderState } from "@/lib/utils/loader";
import GlobalLoader from "./GlobalLoader";

export function GlobalLoaderHost() {
  const [state, setState] = useState<LoaderState>({ active: false });

  useEffect(() => {
    return loader.subscribe(setState);
  }, []);

  if (!state.active) return null;

  return <GlobalLoader text={state.text} fullScreen />;
}

export default GlobalLoaderHost;
