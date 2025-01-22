import { IconType } from "react-icons";

export default interface ButtonProps {
  title: string;
  icon?: React.ReactNode;
  onClick: () => void;
  buttonType?: string;
  style?: StyleSheet;
}