import support from "../../assets/support.png";
import fastDelivery from "../../assets/fast-delivery.png";
import paymentProtection from "../../assets/payment-protection.png";
import ServiceComponentCard from "../ServiceComponentCard/ServiceComponetCard";

const ServiceComponent:React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mx-8 my-4">
      <ServiceComponentCard title={'Delivery'} desc={'Delivery is on time'} icon={fastDelivery} />
      <ServiceComponentCard title={'Always Support'} desc={'Customer support on time'} icon={support} />
      <ServiceComponentCard title={'Delivery'} desc={'Delivery is on time'} icon={fastDelivery} />
      <ServiceComponentCard title={'Secure Payment'} desc={' Payment that is seucre and trusted'} icon={paymentProtection} />
    </div>
  );
}

export default ServiceComponent;
