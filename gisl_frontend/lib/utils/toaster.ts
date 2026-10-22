export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

type ToastListener = (toast: ToastMessage) => void;

class ToasterManager {
  private listeners: Set<ToastListener> = new Set();

  subscribe(listener: ToastListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  notify(type: ToastType, message: string, title?: string, duration = 4000) {
    const toast: ToastMessage = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      title,
      message,
      duration,
    };
    this.listeners.forEach((listener) => listener(toast));
  }

  success(message: string, title?: string, duration?: number) {
    this.notify("success", message, title, duration);
  }

  error(message: string, title?: string, duration?: number) {
    this.notify("error", message, title, duration);
  }

  warning(message: string, title?: string, duration?: number) {
    this.notify("warning", message, title, duration);
  }

  info(message: string, title?: string, duration?: number) {
    this.notify("info", message, title, duration);
  }
}

export const toaster = new ToasterManager();

export const successToaster = (msg: string, title?: string) => toaster.success(msg, title);
export const errorToaster = (msg: string, title?: string) => toaster.error(msg, title);
export const warningToaster = (msg: string, title?: string) => toaster.warning(msg, title);
export const infoToaster = (msg: string, title?: string) => toaster.info(msg, title);

export default toaster;
