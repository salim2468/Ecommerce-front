import React, { useRef, useState } from "react";
import { useNavigate } from "react-router";
import CustomButton from "../common/CustomButton/CustomButton";
import { useVerifyOtp } from "../hooks/auth";
import { toast } from "react-toastify";
import TostSection from "../common/ToastSection/ToastSection";
const OtpPage: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const inputs = useRef<any>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();
  const otpDigitsLength = otp.length;
  const onSuccess = () => {
    setIsLoading(false);
    navigate("/", {replace: true});
    toast(<TostSection value="Sucessfull Login" />, {
      type: "success",
    });
  };
  const onError = (error: any) => {
    setErrorMessage(error.message)
    setIsLoading(false);
  };
  const { mutate } = useVerifyOtp(onSuccess, onError);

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
    const isEmpty = otp.every((item) => item.trim() === "");
    if(isEmpty) {
      setErrorMessage('Please Enter OTP.')
      return;
    }
    setIsLoading(true);
    // const searchParams = location.search;
    // const redirectTo = searchParams ? `/register${searchParams}` : "/register";
    const otpValue = otp;
    mutate({ otp: Number(otpValue.join("")) });
  };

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
      {errorMessage && <span className="text-xs text-red-400 mb-2">{errorMessage} </span>}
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
