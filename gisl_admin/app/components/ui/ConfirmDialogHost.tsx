"use client";

import React, { useEffect, useState } from "react";
import { confirmManager, type ConfirmState } from "@/lib/utils/confirm";
import ConfirmDialog from "./ConfirmDialog";

export function ConfirmDialogHost() {
  const [state, setState] = useState<ConfirmState>({
    isOpen: false,
    message: "",
  });

  useEffect(() => {
    return confirmManager.subscribe(setState);
  }, []);

  if (!state.isOpen) return null;

  return (
    <ConfirmDialog
      isOpen={state.isOpen}
      title={state.title}
      message={state.message}
      itemName={state.itemName}
      confirmText={state.confirmText}
      cancelText={state.cancelText}
      variant={state.variant}
      onConfirm={() => {
        state.resolve?.(true);
      }}
      onCancel={() => {
        state.resolve?.(false);
      }}
    />
  );
}

export default ConfirmDialogHost;
