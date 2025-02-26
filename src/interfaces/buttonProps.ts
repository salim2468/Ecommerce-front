import React from "react";

export default interface ButtonProps {
  title: string;
  icon?: React.ReactNode;
  onClick: () => void;
  buttonType?: string;
  isDisable?: boolean;
  isLoading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  style?: string;
}