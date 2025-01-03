import user from "../../assets/online-shopping.png";

function ServiceComponent() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mx-8 my-4">
      <div className="border text-center py-5">
        <img src={user} className="h-6 mx-auto mb-5" />
        <h3 className="font-medium mb-3">Delivery</h3>
        <p className="text-xs text-gray-200">Delivery is on time</p>
      </div>
      <div className="border text-center py-5">
        <img src={user} className="h-6 mx-auto mb-5" />
        <h3 className="font-medium mb-3">Always Support</h3>
        <p className="text-xs text-gray-200">Customer support on time</p>
      </div>
      <div className="border text-center py-5">
        <img src={user} className="h-6 mx-auto mb-5" />
        <h3 className="font-medium mb-3">Delivery</h3>
        <p className="text-xs text-gray-200">Delivery is on time</p>
      </div>
      <div className="border text-center py-5">
        <img src={user} className="h-6 mx-auto mb-5" />
        <h3 className="font-medium mb-3">Secure Payment</h3>
        <p className="text-xs text-gray-200">
          Payment that is seucre and trusted
        </p>
      </div>
    </div>
  );
}

export default ServiceComponent;
