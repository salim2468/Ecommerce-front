interface TableProps {
  headers: Record<string, string>[];
  data: any[];
  showCheckbox?: boolean;
  showSn?: boolean;
  actions?: Record<string, string>[];
  handleActionClick?: (type: string, id: number) => void;
  handleCheckbox?: (index: number) =>void;
}
const CustomTable: React.FC<TableProps> = ({
  headers,
  data,
  showCheckbox = false,
  showSn = false,
  actions,
  handleActionClick,
  handleCheckbox,
}) => {
  return (
    <table className="shadow w-full table-auto">
      <thead className="border-b bg-tableColor-header">
        <tr>
      {showCheckbox && <th></th>}
      {showSn && <th>Sn</th>}
        {headers?.map((item) => (
            <th className="py-4" key={item.key}>{item.title}</th>
          ))}
          </tr>
      </thead>
      <tbody>
        {data?.map((item, index) => (
          <tr
            className="even:bg-tableColor-row text-sm"
            key={item.id}
          >
            {showCheckbox && (
              <td className="py-4 border text-center">
                <input type="checkbox" onChange={() => handleCheckbox && handleCheckbox(index)}/>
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
                          handleActionClick && handleActionClick(action.title, item.id)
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
                  {item[header.key]}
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
