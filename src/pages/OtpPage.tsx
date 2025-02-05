import React, { useRef, useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { useNavigate } from "react-router";
const OtpPage: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const inputs = useRef<any>([]);
  const navigate = useNavigate();
  const otpDigitsLength = otp.length;

  const handleOnChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    let newArr = [...otp];
    newArr[index] = value;
    setOtp(newArr);

    if (value && index < otpDigitsLength - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = (e.target as HTMLInputElement).value;
    if (e.key === "Backspace" && !value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const onClickVerifyOtp = () => {
    setIsLoading(true);
    const searchParams = location.search;
    const redirectTo = searchParams ? `/user-detail${searchParams}` : '/user-detail';      
    setTimeout(() => {
      setIsLoading(false);
      navigate(redirectTo);
    }, 2000)
  }

  return (
    <section className="w-screen sm:w-80 min-h-screen bg-white text-black m-auto flex flex-col items-center">
      <h3 className="font-bold my-5">Otp</h3>
      <p className="text-xs my-2">Enter the opt code you received</p>
      <div className="flex space-x-1 justify-center my-2">
        {otp.map((_, index) => (
          <input
            inputMode="numeric"
            type="tel"
            pattern="[0-9]*"
            maxLength={1}
            key={index}
            ref={(e) => (inputs.current[index] = e)}
            className="w-10 bg-white border border-gray-400 focus:outline focus:outline-0 resize-none text-center p-2"
            onChange={(e) => handleOnChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>
      <CustomButton
        title="Verify OTP"
        onClick={onClickVerifyOtp}
        isLoading={isLoading}
      />
      <span className="text-xs my-3">Resend OTP code.</span>
    </section>
  );
};

export default OtpPage;
