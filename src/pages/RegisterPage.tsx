import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import CustomInput from "../common/CustomInput/CustomInput";
import CustomButton from "../common/CustomButton/CustomButton";
import { registerUser } from "../api/auth";
import { Formik } from "formik";
import registerValidationSchema from "../validation/registerValidationSchema";
import { useAppSelector } from "../hooks/redux";

interface RegisterUserInterface {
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
const initialUserData: RegisterUserInterface = {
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
const RegisterPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const onClickHandle = async (data: any) => {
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
  const user = useAppSelector((state) => state.user.user);
  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user]);

  return (
    <div className="w-screen sm:w-80 min-h-min bg-white text-black m-auto flex flex-col items-center sm:px-2 px-8 py-4">
      <h3 className="my-8 font-bold text-lg">SignUp</h3>
      <Formik
        initialValues={initialUserData}
        onSubmit={(values) => onClickHandle(values)}
        validationSchema={registerValidationSchema}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <CustomInput
              value={values.name}
              name="name"
              placeholder="Full Name"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.name && errors.name ? errors.name : null}
            />
            <CustomInput
              value={values.address}
              name="address"
              placeholder="Address"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.address && errors.address ? errors.address : null}
            />
            <CustomInput
              value={values.city}
              name="city"
              placeholder="City"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.city && errors.city ? errors.city : null}
            />
            <CustomInput
              value={values.district}
              name="district"
              placeholder="District"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={
                touched.district && errors.district ? errors.district : null
              }
            />
            <CustomInput
              value={values.province}
              name="province"
              placeholder="Province"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={
                touched.province && errors.province ? errors.province : null
              }
            />
            <CustomInput
              value={values.mobile}
              name="mobile"
              placeholder="Mobile"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.mobile && errors.mobile ? errors.mobile : null}
            />
            <CustomInput
              value={values.email}
              name="email"
              placeholder="Email"
              type="email"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.email && errors.email ? errors.email : null}
            />
            <CustomInput
              value={values.password}
              name="password"
              placeholder="Password"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={
                touched.password && errors.password ? errors.password : null
              }
            />
            <CustomInput
              value={values.confirmPassword}
              name="confirmPassword"
              placeholder="Confirm Password"
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={
                touched.confirmPassword && errors.confirmPassword
                  ? errors.confirmPassword
                  : null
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
              Already Created Account,{" "}
              <span className="font-bold cursor-pointer">
                <Link to="/login">Signin</Link>
              </span>
            </p>
          </form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterPage;
