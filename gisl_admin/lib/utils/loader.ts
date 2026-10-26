export interface LoaderOptions {
  /** Label to display, defaults to "Loading..." */
  text?: string;
  /** Delay in milliseconds before showing loader (default: 250ms) */
  delay?: number;
}

export interface LoaderState {
  active: boolean;
  text?: string;
}

type LoaderListener = (state: LoaderState) => void;

class GlobalLoaderManager {
  private listeners: Set<LoaderListener> = new Set();
  private state: LoaderState = { active: false };
  private delayTimer: NodeJS.Timeout | null = null;
  private pendingCount = 0;

  subscribe(listener: LoaderListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(state: LoaderState): void {
    this.state = state;
    this.listeners.forEach((listener) => listener(state));
  }

  show(options?: LoaderOptions | string): void {
    this.pendingCount++;
    const opts = typeof options === "string" ? { text: options } : options;
    const delay = opts?.delay ?? 0;
    const text = opts?.text ?? "Loading...";

    if (this.delayTimer) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }

    if (delay <= 0) {
      this.emit({ active: true, text });
    } else {
      this.delayTimer = setTimeout(() => {
        if (this.pendingCount > 0) {
          this.emit({ active: true, text });
        }
      }, delay);
    }
  }

  hide(): void {
    this.pendingCount = Math.max(0, this.pendingCount - 1);
    if (this.pendingCount > 0) return;

    if (this.delayTimer) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }

    if (this.state.active) {
      this.emit({ active: false });
    }
  }

  reset(): void {
    this.pendingCount = 0;
    if (this.delayTimer) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }
    this.emit({ active: false });
  }

  async wrap<T>(
    promiseOrFn: Promise<T> | (() => Promise<T>),
    options?: LoaderOptions | string
  ): Promise<T> {
    const opts = typeof options === "string" ? { text: options } : options;
    this.show({ delay: opts?.delay ?? 250, text: opts?.text });
    try {
      const p = typeof promiseOrFn === "function" ? promiseOrFn() : promiseOrFn;
      return await p;
    } finally {
      this.hide();
    }
  }

  getState(): LoaderState {
    return this.state;
  }
}

export const loader = new GlobalLoaderManager();
export default loader;
