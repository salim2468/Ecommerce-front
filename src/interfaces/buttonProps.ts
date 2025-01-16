export default interface ButtonProps {
  title: string;
  icon?: string;
  onClick: () => void;
  buttonType?: number;
  style?: StyleSheet;
}