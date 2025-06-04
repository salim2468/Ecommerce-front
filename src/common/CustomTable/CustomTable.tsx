interface HeaderItemInterface {
  key: string;
  title: string;
  style?: Record<string, string>;
  displayText?: Record<string,string>;
}

interface TableProps {
  headers: HeaderItemInterface[];
  data: any[];
  showCheckbox?: boolean;
  showSn?: boolean;
  actions?: Record<string, string>[];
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
            {headers.map((header) => {
              if (header.key === "action") {
                return (
                  <td className="py-4 border text-center" key={header.key}>
                    {actions?.map((action) => (
                      <button
                        key={action.key}
                        className={`m-2 bg-gray-400 p-2 px-4 ${action.color}`}
                        onClick={() =>
                          handleActionClick &&
                          handleActionClick(action.key, item.id)
                        }
                      >
                        {action.title}
                      </button>
                    ))}
                  </td>
                );
              }
              return (
                <td className="py-4 border text-center" key={header.key}>
                  {header.style ? (
                    <span
                      className={`px-2 py-1 rounded-full ${
                        header.style[item[header.key]]
                      }`}
                    >
                      {header.displayText ? header.displayText[item[header.key]] :item[header.key]}
                    </span>
                  ) : (
                    <span>{item[header.key]}</span>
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
