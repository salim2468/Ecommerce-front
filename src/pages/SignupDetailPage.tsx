import React, { useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";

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
    fullName: '',
    address: '',
    city: '',
    province: '',
    district: '',
    mobile: 977,
    password: '',
    confirmPassword: '',
  };
  const [data, setData] = useState<SingupUserDetail>(initialUserData);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const onClickHandle = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert(JSON.stringify(data));
    },2000);
  };

  return (
    <div className="w-screen sm:w-80 h-screen bg-white text-black m-auto flex flex-col items-center sm:px-2 px-8">
      <h3 className="my-8 font-bold text-lg">Login Or SignUp</h3>
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Full Name"
        name="fullName"
        value={data?.fullName}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Address"
        name="address"
        value={data?.address}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="City"
        name="city"
        value={data?.city}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="District"
        name="district"
        value={data?.district}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Province"
        name="province"
        value={data?.province}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Mobile"
        name="mobile"
        value={data?.mobile}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Password"
        name="password"
        value={data?.password}
        onChange={(e) => handleOnChange(e)}
      />
      <input
        type="text"
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder="Confirm Password"
        name="confirmPassword"
        value={data?.confirmPassword}
        onChange={(e) => handleOnChange(e)}
      />
      <p className="text-sm mb-5">
        By continuing, I agree to the
        <span className="font-bold">Terms of Use</span> &{" "}
        <span className="font-bold">Privacy Policy</span>
      </p>
      <CustomButton title="CONTINUE" onClick={onClickHandle} isLoading={isLoading}/>
    </div>
  );
};

export default SignupDetailPage;
