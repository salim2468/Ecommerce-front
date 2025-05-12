import * as Yup from "yup";

const productValidationSchema = Yup.object({
    name: Yup.string()
    .required("Product name is required"),
    description: Yup.string()
    .required("Description is required"),
    price:Yup.number()
    .required("Price is required")
    .min(100, 'Minimum price should be 100'),
    is_new: Yup.bool()
    .required("Is new is required"),
    discount_percentage: Yup.number()
    .required("Discount percentage is required"),
    category: Yup.string()
    .required("Category is required"),
    product_category_id: Yup.number()
    .required("Product category is required")
    .moreThan(0, "Please select a valid category"),
    img:Yup.mixed().required("A file is required"),
    // product_attributes: Yup.array().of(
    //   Yup.object().shape({
    //     size: Yup.string().required('Size is required'),
    //     color: Yup.string().required('Color is required'),
    //     quantity: Yup.number()
    //       .required('Quantity is required')
    //       .min(1, 'Quantity must be at least 1'),
    //   })
    // ).min(1, 'At least one product attribute is required'),
});

export default productValidationSchema;