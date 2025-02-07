import React, { useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { Link, useNavigate } from "react-router";
import { registerUser } from "../api/signup";
import CustomInput from "../components/CustomInput/CustomInput";

interface SingupUserDetail {
  name: string;
  address: string;
  city: string;
  province: string;
  district: string;
  mobile: number;
  email: string;
  password: string;
  confirmPassword: string;
}
const SignupDetailPage: React.FC = () => {
  const initialUserData = {
    name: "",
    address: "",
    city: "",
    province: "",
    district: "",
    mobile: 977,
    email: "",
    password: "",
    confirmPassword: "",
  };
  const [data, setData] = useState<SingupUserDetail>(initialUserData);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const onClickHandle = async () => {
    setIsLoading(true);
    const searchParams = new URLSearchParams(location.search);
    const redirectTo = searchParams.get("redirect") || "/";
    try {
      await registerUser(data);
      navigate(redirectTo);
    } catch (e) {
      setIsLoading(false);
      console.log("catch");
    }
  };

  return (
    <div className="w-screen sm:w-80 min-h-screen	 bg-white text-black m-auto flex flex-col items-center sm:px-2 px-8 py-4">
      <h3 className="my-8 font-bold text-lg">SignUp</h3>
      <CustomInput
        value={data?.name}
        name="name"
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
        value={data?.email}
        name="email"
        placeholder="Email"
        type="email"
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
      <p className="text-xs my-4">
          Already Created Account,{" "}
          <span className="font-bold cursor-pointer">
          <Link to="/login">Signin</Link>
          </span>
        </p>
    </div>
  );
};

export default SignupDetailPage;