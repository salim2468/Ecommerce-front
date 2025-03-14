export const STATUS = {
  PENDING: "pending",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELED: "cancelled",
};

export const getProductStatusCss = (status: string) => {
  let statusClass = '';
  switch (status) {
    case 'pending':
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
