import * as Yup from "yup";

const productValidationSchema = Yup.object({
  name: Yup.string().required("Product name is required"),
  description: Yup.string().required("Description is required"),
  price: Yup.number()
    .required("Price is required")
    .min(100, "Minimum price should be 100"),
  is_new: Yup.bool().required("Is new is required"),
  discount_percentage: Yup.number().required("Discount percentage is required"),
  category: Yup.string().required("Category is required"),
  product_category_id: Yup.number()
    .required("Product category is required")
    .moreThan(0, "Please select a valid category"),
  is_display: Yup.string().required("Set Visibility of product"),
});

export default productValidationSchema;
