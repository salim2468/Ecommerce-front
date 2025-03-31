import CustomButton from "../../common/CustomButton/CustomButton";
import LabelInput from "../LabelInput/LabelInput";

export const AccountPage: React.FC = () => {
  return (
    <>
      <h3 className="text-2xl font-bold">My Details</h3>
      <div className="pb-4">
        <div className="my-4 border-b border-black font-bold">
          Personal Information
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          <LabelInput
            label="Name"
            value="test@gmail.com"
            handleOnChange={() => {}}
          />
        </div>
        <CustomButton title="Save" onClick={() => {}} />
      </div>

      <div className="w-full bg-gray-200">
        <div className="pb-4">
          <div className="my-4 border-b border-black font-bold">
            Email Address
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            <LabelInput
              label="Email"
              value="test@gmail.com"
              handleOnChange={() => {}}
            />
            <LabelInput
              label="Password"
              value="1234"
              type="password"
              handleOnChange={() => {}}
            />
          </div>
          <CustomButton title="Change Email" onClick={() => {}} />
        </div>
      </div>

      <div className="w-full bg-gray-200">
        <div className="pb-4">
          <div className="my-4 border-b border-black font-bold">Password</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            <div className="">
              <LabelInput
                label="Current Password"
                value="1234"
                type="password"
                handleOnChange={() => {}}
              />
              <LabelInput
                label="New Password"
                value="1234"
                type="password"
                handleOnChange={() => {}}
              />
              <LabelInput
                label="Confirm Password"
                value="1234"
                type="password"
                handleOnChange={() => {}}
              />
            </div>
          </div>
          <CustomButton title="Change" onClick={() => {}} />
        </div>
      </div>
    </>
  );
};

export default AccountPage;
