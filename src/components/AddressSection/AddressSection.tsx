import CustomButton from "../../common/CustomButton/CustomButton";
import LabelInput from "../LabelInput/LabelInput";

const AddressPage: React.FC = () => {
  return (
    <>
      <h3 className="text-2xl font-bold">Address</h3>
      
      <div className="pb-4">
        <div className="my-4 border-b border-black font-bold">
          Personal Information
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          <LabelInput
            label="Address"
            value=""
            handleOnChange={() => {}}
          />
          <LabelInput
            label="City"
            value=""
            handleOnChange={() => {}}
          />
          <LabelInput
            label="District"
            value=""
            handleOnChange={() => {}}
          />
          <LabelInput
            label="Province"
            value=""
            handleOnChange={() => {}}
          />
        </div>
        
        <CustomButton title="Update" onClick={() => {}} />
      </div>
    </>
  );
};

export default AddressPage;
