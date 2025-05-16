import * as Yup from "yup";

const productAttributeValidationSchema = Yup.object({
  product_attributes: Yup.array()
    .of(
      Yup.object().shape({
        size: Yup.string().required("Size is required"),
        color: Yup.string().required("Color is required"),
        quantity: Yup.number()
          .required("Quantity is required")
          .min(1, "Quantity must be at least 1"),
      })
    )
    .min(1, "At least one product attribute is required"),
});

export default productAttributeValidationSchema;
