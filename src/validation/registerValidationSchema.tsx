import * as Yup from "yup";

const registerValidationSchema = Yup.object({
  name: Yup.string()
    .required("Full name is required")
    .min(3, "Numbe must be at least 3 characters long"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  district: Yup.string().required("Disctrict is required"),
  province: Yup.string().required("Province is required"),
  mobile: Yup.number().required("Mobile number is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Password didn't match"),
});

export default registerValidationSchema;
