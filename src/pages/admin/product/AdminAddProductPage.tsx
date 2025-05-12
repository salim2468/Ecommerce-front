import { useProductCategories } from "../../../hooks/productCategories";
import { useMutation } from "@tanstack/react-query";
import Loader from "../../../common/Loader/Loader";
import LabelInput from "../../../components/LabelInput/LabelInput";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomLabel from "../../../common/CustomLabel/CustomLabel";
import { addProduct } from "../../../api/products";
import ProductAttributeForm from "../../../components/Admin/Product/ProductAttributeForm/ProductAttributeForm";
import useProductAttributeForm from "../../../hooks/components/useProductAttributeForm";
import { Formik } from "formik";
import productValidationSchema from "../../../validation/admin/productValidationSchema";

const initialProductValues = {
  name: "",
  description: "",
  price: 0,
  is_new: false,
  discount_percentage: 0,
  category: "men",
  product_category_id: 0,
  img: "",
  product_attributes: [{
    size: "",
    color: "",
    quantity: 0,
    product_id: 0,
    id: 0,
  }],
}

const AdminAddProductPage = () => {
  const {
    productAttribute,
    handleAddProductAttribute,
    handleProductAttributeChange,
    handleRemoveProductAttribute,
  } = useProductAttributeForm();

  const { data, isLoading } = useProductCategories();

  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });

  const handleSubmit = (values: any) => {
    // e.preventDefault();
    let productData: any = values;
    productData["product_attributes"] = productAttribute;

    const formData = new FormData();
    
    formData.append('name', values.name);
    formData.append('description', values.description);
    formData.append('price', String(values.price));
    formData.append('is_new', values.is_new ? '1' : '0');
    formData.append('discount_percentage', String(values.discount_percentage));
    formData.append('category', values.category);
    formData.append('product_category_id', String(values.product_category_id));
    if (values.img instanceof File) {
      formData.append('img', values.img);
    }
    formData.append('product_attributes', JSON.stringify(productData.product_attributes));

    mutation.mutate(formData);
  };

  if (isLoading) return <Loader />;

  return (
    <section>
      <div className="text-black p-4">
        <h2 className="text-xl font-semibold mb-6">Add Product</h2>
        <Formik
          initialValues={initialProductValues}
          onSubmit={(values) => handleSubmit(values)}
          validationSchema={productValidationSchema}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            setFieldValue,
          }) => (
            <form
              onSubmit={handleSubmit}
            >
          <div className=" grid grid-cols-3 gap-4">
            <LabelInput
              label="Product Name"
              type="text"
              name="name"
              value={values.name}
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.name && errors.name ? errors.name : null}
            />
            <LabelInput
              label="Description"
              type="text"
              name="description"
              value={values.description}
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.description && errors.description ? errors.description : null}
            />

            <LabelInput
              label="Price"
              type="number"
              name="price"
              value={values.price}
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.price && errors.price ? errors.price : null}
            />

            <LabelInput
              label="Discount Percent"
              type="number"
              name="discount_percent"
              value={values.discount_percentage}
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.discount_percentage && errors.discount_percentage ? errors.discount_percentage : null}
            />

            <LabelInput
              label="Category"
              type="text"
              name="category"
              value={values.category}
              handleOnChange={handleChange}
              handleBlur={handleBlur}
              error={touched.category && errors.category ? errors.category : null}
            />

            <div className="flex flex-col">
              <CustomLabel label="Category" htmlFor="product_category_id" />
              <select
                id="product_category_id"
                name="product_category_id"
                value={values.product_category_id}
                onChange={handleChange}
                className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 "
              >
                <option value={0}>Select a category</option>
                {data?.map((item: any) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
              <span className="text-xs text-red-500">{touched.product_category_id && errors.product_category_id ? errors.product_category_id : null}</span>
            </div>

            <LabelInput
              label="Image URL"
              type="file"
              name="img"
              handleOnChange={(e) => {
                if (e.currentTarget.files) {
                  setFieldValue('img', e.currentTarget.files[0]);
                }
              }}
              handleBlur={handleBlur}
              error={touched.img && errors.img ? errors.img : null}
            />
            <div className="flex items-center peer-checked:bg-green-400">
              <CustomLabel label="Is New" htmlFor="is_new" />
              <input
                type="checkbox"
                id="is_new"
                name="is_new"
                checked={values.is_new}
                onChange={handleChange}
                className="h-5 w-5 ms-3 peer focus:ring  focus:ring-gray-500  "
              />
            </div>
          </div>
          <ProductAttributeForm
            productAttribute={productAttribute}
            handleProductAttributeChange={handleProductAttributeChange}
            handleRemoveProductAttribute={handleRemoveProductAttribute}
            handleAddProductAttribute={handleAddProductAttribute}
          />
          {/* {touched.product_attributes && errors.product_attributes ? errors.product_attributes : null} */}
          
          <CustomButton title="Add Product" type="submit" onClick={() => {}} />
        </form>
        )}
        </Formik>
      </div>
    </section>
  );
};

export default AdminAddProductPage;
