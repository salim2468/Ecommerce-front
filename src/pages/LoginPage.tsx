import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { addUser } from "../features/user/user";
import CustomInput from "../common/CustomInput/CustomInput";
import CustomButton from "../common/CustomButton/CustomButton";
import { toast } from "react-toastify";
import TostSection from "../common/ToastSection/ToastSection";
import { useLogin } from "../hooks/auth";
import { LOGIN_IMG } from "../constants/constants";
import { Formik } from "formik";
import loginValidationSchema from "../validation/loginValidationSchema";
interface InitialLoginValueInterface {
  email: string;
  password: string;
}
const initialLoginValue: InitialLoginValueInterface = {
  email: "test@gmail.com",
  password: "test1234",
};
const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const onSuccess = (response: any) => {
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
    navigate(redirectTo, { replace: true });
    setIsLoading(false);
  };
  const onError = (error: any) => {
    setIsLoading(false);
  };
  const { mutate } = useLogin(onSuccess, onError);
  const onClickHandle = async (values: any) => {
    setIsLoading(true);
    mutate(values);
  };

  const user = useAppSelector((state) => state.user.user);
  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user]);

  return (
    <div className="w-screen sm:w-80 h-screen min-h-min bg-white text-black m-auto flex flex-col">
      <img src={LOGIN_IMG} className="h-40" />
      <div className="px-8 sm:px-2 flex flex-col items-center">
        <h3 className="my-8 font-bold text-lg">Login</h3>
        <Formik
          initialValues={initialLoginValue}
          onSubmit={(values) => onClickHandle(values)}
          validationSchema={loginValidationSchema}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form
              className="w-full flex flex-col items-center"
              onSubmit={handleSubmit}
            >
              <CustomInput
                type="email"
                placeholder="Email"
                name="email"
                value={values.email}
                handleOnChange={handleChange}
                handleBlur={handleBlur}
                error={touched.email && errors.email ? errors.email : null}
              />
              <CustomInput
                type="password"
                placeholder="Password"
                name="password"
                value={values.password}
                handleOnChange={handleChange}
                handleBlur={handleBlur}
                error={
                  touched.password && errors.password ? errors.password : null
                }
              />
              <p className="text-sm mb-5">
                By continuing, I agree to the
                <span className="font-bold">Terms of Use</span> &{" "}
                <span className="font-bold">Privacy Policy</span>
              </p>
              <CustomButton
                title="CONTINUE"
                onClick={() => {}}
                isLoading={isLoading}
                type="submit"
              />
              <p className="text-xs my-4">
                No Account yet,{" "}
                <span className="font-bold cursor-pointer">
                  <Link to="/signup">Create Account.</Link>
                </span>
              </p>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LoginPage;
