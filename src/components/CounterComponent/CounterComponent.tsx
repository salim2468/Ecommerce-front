import { useState } from "react";
import CustomButton from "../../common/CustomButton/CustomButton";

const CounterComponent = ({ value, maxValue, hanldeChange }: any) => {
  const [counter, setCounter] = useState<number>(value);
  const incrementCounter = () => {
    if (counter < (maxValue || 5)) {
      setCounter(counter + 1);
      const counterValue = counter + 1;
      hanldeChange(counterValue);
    }
  };
  const decrementCounter = () => {
    if (counter > 1) {
      setCounter(counter - 1);
      const counterValue = counter - 1;
      hanldeChange(counterValue);
    }
  };
  return (
    <div className="flex items-center space-x-2">
      <CustomButton
        title="-"
        onClick={decrementCounter}
        buttonType="primarySmall"
      />
      <span className="font-bold text-sm">{counter}</span>
      <CustomButton
        title="+"
        onClick={incrementCounter}
        buttonType="primarySmall"
      />
    </div>
  );
};
export default CounterComponent;
