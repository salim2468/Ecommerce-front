import { MdSearch } from "react-icons/md";
import CustomInput from "../../common/CustomInput/CustomInput";
import IconButton from "../../common/IconButton/IconButton";
import { useState } from "react";
import SearchComponentProps from "../../interfaces/components/searchComponentProps";

export const SearchComponent: React.FC<SearchComponentProps> = ({
  handleClick,
}) => {
  const [keyword, setKeyword] = useState<string>("");
  return (
    <div className="flex items-end gap-1">
      <div className="w-48">
        <CustomInput
          placeholder="Enter to Search"
          value={keyword}
          style={"mb-0"}
          handleOnChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <div>
        <IconButton
          icon={<MdSearch size={23} color="white" />}
          handleClick={() => handleClick(keyword)}
        />
      </div>
    </div>
  );
};

export default SearchComponent;
