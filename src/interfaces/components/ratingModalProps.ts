export default interface RatingModalProps {
  onClosed : () => void;
  handleRateClicked: (rate: number) => void;
}
