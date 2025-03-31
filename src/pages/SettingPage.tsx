import { Outlet } from "react-router";
import ProfileSideBar from "../components/ProfileSideBar/ProfileSideBar";

const SettingPage = () => {
  return (
    <div className="h-screen w-screen min-h-min flex flex-col item-center bg-gray-400 p-4 text-black">
      <h3 className="font-bold">Profile Page</h3>
      <div className="flex mt-4">
        <ProfileSideBar />
        <div className="w-full bg-gray-200 p-8 ">
          <Outlet/>
        </div>
      </div>
    </div>
  );
}

export default SettingPage;