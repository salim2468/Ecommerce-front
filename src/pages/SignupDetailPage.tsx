import React, { useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { useNavigate } from "react-router";

interface SingupUserDetail {
  fullName: string;
  address: string;
  city: string;
  province: string;
  district: string;
  mobile: number;
  password: string;
  confirmPassword: string;
}
const SignupDetailPage: React.FC = () => {
  const initialUserData = {
    fullName: "",
    address: "",
    city: "",
    province: "",
    district: "",
    mobile: 977,
    password: "",
    confirmPassword: "",
  };
  const [data, setData] = useState<SingupUserDetail>(initialUserData);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const onClickHandle = () => {
    setIsLoading(true);
    const searchParams = new URLSearchParams(location.search);
    const redirectTo = searchParams.get("redirect") || "/";
    setTimeout(() => {
      setIsLoading(false);
      navigate(redirectTo);
    }, 2000);
  };

  return (
    <div className="w-screen sm:w-80 min-h-screen	 bg-white text-black m-auto flex flex-col items-center sm:px-2 px-8 py-4">
      <h3 className="my-8 font-bold text-lg">Login Or SignUp</h3>
      <CustomInput
        value={data?.fullName}
        name="fullName"
        placeholder="Full Name"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.address}
        name="address"
        placeholder="Address"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.city}
        name="city"
        placeholder="City"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.district}
        name="district"
        placeholder="District"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.province}
        name="province"
        placeholder="Province"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.mobile}
        name="mobile"
        placeholder="Mobile"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.password}
        name="password"
        placeholder="Password"
        handleOnChange={handleOnChange}
      />
      <CustomInput
        value={data?.confirmPassword}
        name="confirmPassword"
        placeholder="Confirm Password"
        handleOnChange={handleOnChange}
      />
      <p className="text-sm mb-5">
        By continuing, I agree to the
        <span className="font-bold">Terms of Use</span> &{" "}
        <span className="font-bold">Privacy Policy</span>
      </p>
      <CustomButton
        title="CONTINUE"
        onClick={onClickHandle}
        isLoading={isLoading}
      />
    </div>
  );
};

interface CustomInput {
  value: string|number;
  placeholder?: string;
  name?: string;
  type?: string;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const CustomInput: React.FC<CustomInput> = ({
  value,
  placeholder,
  name,
  type = "text",
  handleOnChange,
}) => {
  return (
    <input
      type={type}
      className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 mb-5"
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={(e) => handleOnChange(e)}
    />
  );
};

export default SignupDetailPage;
