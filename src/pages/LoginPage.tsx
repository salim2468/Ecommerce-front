import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch } from "../hooks/redux";
import { addUser } from "../features/user/user";
import CustomInput from "../common/CustomInput/CustomInput";
import CustomButton from "../common/CustomButton/CustomButton";
import { toast } from "react-toastify";
import TostSection from "../common/ToastSection/ToastSection";
import { useLogin } from "../hooks/auth";
import { LOGIN_IMG } from "../constants/constants";
import LocalStorage from "../utils/localStorage";
import ErrorText from "../common/ErrorText/ErrorText";

interface LoginFormData {
  email: string;
  password: string;
}
const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [data, setData] = useState<LoginFormData>({
    email: "test@gmail.com",
    password: "qtest1234",
  });
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const onSuccess = (response: any) => {
    LocalStorage.setItem('token', response.token);
    const searchParams = location.search;
    dispatch(addUser({ ...response }));
    let redirectTo = null;
    if (Boolean(response.is_email_verified)) {
      redirectTo = searchParams ? `/${searchParams}` : "/";
    } else {
      redirectTo = searchParams ? `/opt${searchParams}` : "/";
    }
    toast(<TostSection value="Sucessfull Login" />, {
      type: "success",
    });
    navigate(redirectTo);
  };
  const onError = (error: any) => {
    setError(error.message)
    setIsLoading(false);
  };
  const { mutate } = useLogin(onSuccess, onError);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const onClickHandle = async () => {
    setIsLoading(true);
    mutate(data);
  };

  return (
    <div className="w-screen sm:w-80 h-screen bg-white text-black m-auto flex flex-col">
      <img src={LOGIN_IMG} className="h-40" />
      <div className="px-8 sm:px-2 flex flex-col items-center">
        <h3 className="my-8 font-bold text-lg">Login</h3>
        <CustomInput
          type="email"
          placeholder="Email"
          value={data.email}
          handleOnChange={handleInputChange}
        />
        <CustomInput
          type="password"
          placeholder="Password"
          value={data.password}
          handleOnChange={handleInputChange}
        />
        <ErrorText text={error} />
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
          No Account yet,{" "}
          <span className="font-bold cursor-pointer">
            <Link to="/signup">Create Account.</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
