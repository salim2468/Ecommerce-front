import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch } from "../hooks/redux";
import { addUser } from "../features/user/user";
import CustomInput from "../common/CustomInput/CustomInput";
import CustomButton from "../common/CustomButton/CustomButton";
import { login } from "../api/auth";
import { toast } from "react-toastify";
import TostSection from "../common/ToastSection/ToastSection";

interface LoginFormData {
  email: string;
  password: string;
}
const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [data, setData] = useState<LoginFormData>({
    email: "test@gmail.com",
    password: "test1234",
  });
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const loginFormImgUrl =
    "https://plus.unsplash.com/premium_photo-1672883552013-506440b2f11c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZGVhbHMlMjBzaG9waW5nfGVufDB8fDB8fHww";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const onClickHandle = async () => {
    setIsLoading(true);
    const searchParams = location.search;
    try {
      const response = await login(data);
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
    } catch (e) {
      console.log("catch");
      console.log("Error while login ", e);
    }
  };

  return (
    <div className="w-screen sm:w-80 h-screen bg-white text-black m-auto flex flex-col">
      <img src={loginFormImgUrl} className="h-40" />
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
