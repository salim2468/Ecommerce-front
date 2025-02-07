import React, { useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { useNavigate } from "react-router";
import { login } from "../api/login";

interface LoginFormData {
  email: string;
  password: string;
}
const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [data, setData] = useState<LoginFormData>({
    email: "user@gmail.com",
    password: "user123",
  });
  const navigate = useNavigate();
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
      const redirectTo = searchParams ? `/opt${searchParams}` : "/";
      navigate(redirectTo);
    } catch (e) {
      console.log("catch");
      console.log(e);
    }
  };

  return (
    <div className="w-screen sm:w-80 h-screen bg-white text-black m-auto flex flex-col">
      <img src={loginFormImgUrl} className="h-40" />
      <div className="px-8 sm:px-2 flex flex-col items-center">
        <h3 className="my-8 font-bold text-lg">Login Or SignUp</h3>
        <input
          type="email"
          className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
          placeholder="Email"
          value={data.email}
          onChange={(e) => handleInputChange(e)}
        />
        <input
          type="password"
          className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
          placeholder="Password"
          value={data.password}
          onChange={(e) => handleInputChange(e)}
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
    </div>
  );
};

export default LoginPage;
