import React from "react";

export default interface ConfirmDialogProps {
  headerTitle?: string;
  children?: React.ReactNode;
  actionBtnTitle?: string;
  cancelBtnTitle?: string;
  onActionClicked?: () => void;
}