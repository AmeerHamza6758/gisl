"use client";

import { useEffect, useState, useCallback } from "react";
import { loader, type LoaderOptions, type LoaderState } from "@/lib/utils/loader";

export function useGlobalLoader() {
  const [state, setState] = useState<LoaderState>(loader.getState());

  useEffect(() => {
    return loader.subscribe(setState);
  }, []);

  const showLoader = useCallback((options?: LoaderOptions | string) => {
    if (typeof options === "string") {
      loader.show({ text: options });
    } else {
      loader.show(options);
    }
  }, []);

  const hideLoader = useCallback(() => {
    loader.hide();
  }, []);

  const withLoader = useCallback(
    <T,>(
      promiseOrFn: Promise<T> | (() => Promise<T>),
      options?: LoaderOptions | string
    ): Promise<T> => {
      const opts = typeof options === "string" ? { text: options } : options;
      return loader.wrap(promiseOrFn, opts);
    },
    []
  );

  return {
    ...state,
    isLoading: state.active,
    showLoader,
    hideLoader,
    withLoader,
    resetLoader: useCallback(() => loader.reset(), []),
  };
}

export default useGlobalLoader;
