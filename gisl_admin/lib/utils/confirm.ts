export type ConfirmVariant = "danger" | "warning" | "info";

export interface ConfirmOptions {
  title?: string;
  message: string;
  itemName?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
}

export interface ConfirmState extends ConfirmOptions {
  isOpen: boolean;
  resolve?: (value: boolean) => void;
}

type ConfirmListener = (state: ConfirmState) => void;

class ConfirmDialogManager {
  private listeners: Set<ConfirmListener> = new Set();
  private state: ConfirmState = { isOpen: false, message: "" };

  subscribe(listener: ConfirmListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(state: ConfirmState): void {
    this.state = state;
    this.listeners.forEach((listener) => listener(state));
  }

  confirm(options: ConfirmOptions | string): Promise<boolean> {
    const opts = typeof options === "string" ? { message: options } : options;
    return new Promise<boolean>((resolve) => {
      this.emit({
        isOpen: true,
        title: opts.title || "Confirm Action",
        message: opts.message,
        itemName: opts.itemName,
        confirmText: opts.confirmText || "Confirm",
        cancelText: opts.cancelText || "Cancel",
        variant: opts.variant || "danger",
        resolve: (val: boolean) => {
          this.emit({ isOpen: false, message: "" });
          resolve(val);
        },
      });
    });
  }

  delete(options: ConfirmOptions | string): Promise<boolean> {
    const opts = typeof options === "string" ? { message: options } : options;
    return this.confirm({
      title: opts.title || "Confirm Deletion",
      message:
        opts.message ||
        "Are you sure you want to permanently delete this item? This action cannot be undone.",
      itemName: opts.itemName,
      confirmText: opts.confirmText || "Yes, Delete",
      cancelText: opts.cancelText || "Cancel",
      variant: "danger",
    });
  }

  close(): void {
    if (this.state.resolve) {
      this.state.resolve(false);
    }
    this.emit({ isOpen: false, message: "" });
  }
}

export const confirmManager = new ConfirmDialogManager();
export const confirmDialog = (options: ConfirmOptions | string) =>
  confirmManager.confirm(options);
export const confirmDelete = (options: ConfirmOptions | string) =>
  confirmManager.delete(options);
export default confirmManager;
