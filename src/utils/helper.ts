export const STATUS = {
  PENDING: "pending",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELED: "cancelled",
};

export const getProductStatusCss = (status: string) => {
  let statusClass = "";
  switch (status) {
    case "pending":
      statusClass = "text-orange-600";
      break;
    case STATUS.SHIPPED:
      statusClass = "text-blue-600";
      break;
    case STATUS.DELIVERED:
      statusClass = "text-green-600";
      break;
    case STATUS.CANCELED:
      statusClass = "text-gray-600";
      break;
  }
  return statusClass;
};

export const formatDate = (value: string, format: string = "datetime") => {
  const date = new Date(value);
  const pad = (n: number) => (n < 10 ? "0" + n : n);
  const formatedDate = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )} `;
  const formatedTime = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
  if (format === "datetime") {
    return formatedDate + formatedTime;
  } else {
    return formatedDate;
  }
};
