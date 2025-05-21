import React from "react";
import StepperProps from "../../interfaces/common/stepperProps";

const Stepper: React.FC<StepperProps> = ({ items, currentStep }) => {
  const itemLength = items.length;
  return (
    <div className="flex items-center justify-center mb-9 mt-7 w-full">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <div className="relative">
            <div
              className={`rounded-full h-6 w-6 ${
                index <= currentStep - 1 ? "bg-gray-900" : "bg-gray-300"
              }`}
            ></div>
            <span className="absolute text-xs w-max">{item}</span>
          </div>
          {index !== itemLength - 1 && (
            <div
              className={`h-1 w-20 ${
                index <= currentStep - 2 ? "bg-gray-900" : "bg-gray-300"
              }`}
            ></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;
