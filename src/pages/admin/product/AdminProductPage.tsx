import Loader from "../../../common/Loader/Loader";
import { useProducts } from "../../../hooks/products";
import Product from "../../../interfaces/products";

const AdminProductPage = () => {
  const { isLoading, data } = useProducts({});

  const headers = [
    { key: "name", title: "Product Name" },
    { key: "price", title: "Price" },
    { key: "discount_percentage", title: "Discount %" },
    { key: "is_new", title: "IsNew" },
    { key: "action", title: "Action" },
  ];
  const actions = [
    {
      key: "edit",
      title: "Edit",
    },
    {
      key: "delete",
      title: "Delete",
    },
    {
      key: "show",
      title: "Show",
    },
  ];

  const handleActionClick = (key: string, id: number) => {
    console.log(key);
    console.log(id);

  };

  if (isLoading) <Loader />;
  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Products</h2>
      <CustomTable headers={headers} data={data?.data} actions={actions} handleActionClick={handleActionClick}/>
      <CustomTable headers={headers} data={data?.data} actions={actions} showSn={true} showCheckbox={true}/>
    </div>
  );
};

interface TableProps {
  headers: Record<string, string>[];
  data: any[];
  showCheckbox?: boolean;
  showSn?: boolean;
  actions?: Record<string, string>[];
  handleActionClick?: (type: string, id: number) => void;
}
const CustomTable: React.FC<TableProps> = ({
  headers,
  data,
  showCheckbox = false,
  showSn = false,
  actions,
  handleActionClick,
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
                <input type="checkbox" />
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
                        className="m-2 bg-gray-400 p-2 px-4"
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

export default AdminProductPage;
