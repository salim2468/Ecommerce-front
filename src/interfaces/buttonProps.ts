export default interface ButtonProps {
  title: string;
  icon?: string;
  onClick: () => void;
  buttonType?: string;
  style?: StyleSheet;
}