import TabProps from "../../interfaces/common/tabProps";

const Tab: React.FC<TabProps> = ({ tabItems, activeTab, onTabClick }) => {
  return (
    <div className="flex gap-4 text-sm text-black border-b mb-6">
      {tabItems.map((item, index) => (
        <span
          key={item}
          className={`p-4 ${
            activeTab === index
              ? "border-b-2 border-gray-700 hover:cursor-pointer"
              : "text-gray-500 hover:border-b-2 hover:border-gray-400  hover:cursor-pointer hover:text-gray-400"
          }`}
          onClick={() => onTabClick(index)}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default Tab;
