import React from "react";

export default interface ConfirmDialogProps {
  isOpen: boolean;
  headerTitle?: string;
  children?: React.ReactNode;
  onClose?: () => void;
  actionBtnTitle?: string;
  cancelBtnTitle?: string;
  onActionClicked?: () => void;
}
