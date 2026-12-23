"use client"

import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  description = "Are you sure you want to continue with this action?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "destructive",
  icon = <AlertTriangle className="h-6 w-6 text-destructive mr-2" />,
  isLoading = false,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            {icon}
            {title}
          </DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button
            variant="outline"
            onClick={() => onClose(false)}
            className="mr-2"
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant}
            onClick={() => onConfirm()}
            disabled={isLoading}
          >
            {isLoading ? (
              <>  
                Processing...
              </>
            ) : (
              confirmText
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Hook for managing confirm dialog state easily
export function useConfirmDialog() {
  const [state, setState] = useState({
    isOpen: false,
    props: {},
    resolve: null,
  });

  const openConfirmDialog = (props = {}) => {
    return new Promise((resolve) => {
      setState({
        isOpen: true,
        props,
        resolve,
      });
    });
  };

  const handleClose = (result) => {
    setState((prev) => ({ ...prev, isOpen: false }));
    if (state.resolve) state.resolve(false);
  };

  const handleConfirm = () => {
    setState((prev) => ({ ...prev, isOpen: false }));
    if (state.resolve) state.resolve(true);
  };

  const ConfirmDialogComponent = () => (
    <ConfirmDialog
      isOpen={state.isOpen}
      onClose={handleClose}
      onConfirm={handleConfirm}
      {...state.props}
    />
  );

  return {
    openConfirmDialog,
    ConfirmDialog: ConfirmDialogComponent,
  };
}
