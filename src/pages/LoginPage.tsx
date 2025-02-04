import React, { useState } from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { useNavigate } from "react-router";

const LoginPage: React.FC = () => {
  const [number, setNumber] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const navigate = useNavigate();
  const user = null;
  const loginFormImgUrl =
    "https://plus.unsplash.com/premium_photo-1672883552013-506440b2f11c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZGVhbHMlMjBzaG9waW5nfGVufDB8fDB8fHww";
    
    const onClickHandle = () => {
      setIsLoading(true);
      console.log('onclick');
      
      const searchParams = new URLSearchParams(location.search);
      const redirectTo = searchParams.get("redirect") || "/opt";
      setTimeout(()=> {
        setIsLoading(false);
        navigate(redirectTo);
      }, 2000);
  };

  return (
    <div className="w-screen sm:w-80 h-screen bg-white text-black m-auto flex flex-col">
      <img src={loginFormImgUrl} className="h-40" />
      <div className="px-8 sm:px-2 flex flex-col items-center">
        <h3 className="my-8 font-bold text-lg">Login Or SignUp</h3>
        {/* <input
          type="text"
          className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
          placeholder="Mobile Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        /> */}
        <input
          type="email"
          className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700 mb-5"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p className="text-sm mb-5">
          By continuing, I agree to the
          <span className="font-bold">Terms of Use</span> &{" "}
          <span className="font-bold">Privacy Policy</span>
        </p>
        <CustomButton title="CONTINUE" onClick={onClickHandle} isLoading={isLoading}/>
      </div>
    </div>
  );
};

export default LoginPage;
