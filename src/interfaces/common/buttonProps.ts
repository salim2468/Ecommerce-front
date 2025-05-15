import React from "react";

export default interface ButtonProps {
  title: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  buttonType?: 'primary' | 'secondary';
  buttonSize?: 'small' | 'default' | 'large';
  isDisable?: boolean;
  isLoading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  style?: string;
}