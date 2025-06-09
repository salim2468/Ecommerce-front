import { formatDate } from "../../utils/helper";

interface HeaderItemInterface {
  key: string;
  title: string;
  style?: Record<string, string>;
  displayText?: Record<string, string>;
  type?: string;
  format? : string;
}
interface ActionItemInterface {
  key: string;
  title: string;
  type: string;
  style?: string;
  defalutOption?: string;
  options?: { title: string; value: string }[];
}

interface TableProps {
  headers: HeaderItemInterface[];
  data: any[];
  showCheckbox?: boolean;
  showSn?: boolean;
  actions?: ActionItemInterface[];
  selectedCheckboxes?: number[];
  handleActionClick?: (type: string, id: number) => void;
  handleRowCheckbox?: (index: number) => void;
  handleAllCheckbox?: (checked: boolean) => void;
}
const CustomTable: React.FC<TableProps> = ({
  headers,
  data,
  showCheckbox = false,
  showSn = false,
  actions,
  selectedCheckboxes,
  handleActionClick,
  handleRowCheckbox,
  handleAllCheckbox,
}) => {
  const allChecked =
    data?.length > 0 && selectedCheckboxes?.length === data?.length;

  const getNestedValue = (obj: any, path: string): any => {
    return path.split(".").reduce((acc, part) => acc?.[part], obj);
  };
  return (
    <table className="shadow w-full table-auto">
      <thead className="border-b bg-tableColor-header">
        <tr>
          {showCheckbox && (
            <th>
              <input
                type="checkbox"
                checked={allChecked}
                onChange={(e) =>
                  handleAllCheckbox && handleAllCheckbox(e.target.checked)
                }
              />
            </th>
          )}
          {showSn && <th>Sn</th>}
          {headers?.map((item) => (
            <th className="py-4" key={item.key}>
              {item.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data?.map((item, index) => (
          <tr className="even:bg-tableColor-row text-sm" key={item.id}>
            {showCheckbox && (
              <td className="py-4 border text-center">
                <input
                  type="checkbox"
                  checked={
                    selectedCheckboxes && selectedCheckboxes.includes(item.id)
                  }
                  onChange={() =>
                    handleRowCheckbox && handleRowCheckbox(item.id)
                  }
                />
              </td>
            )}
            {showSn && <td className="py-4 border text-center">{index + 1}</td>}
            {headers.map((header, index) => {
              if (header.key === "action") {
                return (
                  <td
                    className="py-4 border text-center"
                    key={`${header.title}-${index}`}
                  >
                    {actions?.map((action) => {
                      if (action.type === "button") {
                        return (
                          <button
                            key={action.key}
                            className={`m-2 bg-gray-400 py-1 px-4 ${action.style}`}
                            onClick={() =>
                              handleActionClick &&
                              handleActionClick(action.key, item.id)
                            }
                          >
                            {action.title}
                          </button>
                        );
                      } else if (action.type === "dropdown" && action.options) {
                        return (
                          <select
                            key={`${action.key}-${index}`}
                            onChange={(e) =>
                              handleActionClick &&
                              handleActionClick(e.target.value, item.id)
                            }
                            className={`bg-white border border-gray-400 focus:outline focus:outline-0 focus:border-gray-900 py-1 px-2 hover:cursor-pointer ${action.style}`}
                          >
                            <option value="">{action.defalutOption}</option>
                            {action.options.map((option) => (
                              <option value={option.value} key={option.title}>
                                {option.title}
                              </option>
                            ))}
                          </select>
                        );
                      }
                    })}
                  </td>
                );
              }
              let value = getNestedValue(item, header.key);
              if (header?.type === "datetime") {
                value = formatDate(value, header.format);
              }
              return (
                <td className="py-4 border text-center" key={header.key}>
                  {header.style ? (
                    <span
                      className={`px-2 py-1 rounded-full ${header.style[value]}`}
                    >
                      {header.displayText ? header.displayText[value] : value}
                    </span>
                  ) : (
                    <span>{value}</span>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};


export default CustomTable;
