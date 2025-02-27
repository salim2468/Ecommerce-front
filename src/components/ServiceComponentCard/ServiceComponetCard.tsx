import React from "react";
import ServiceComponentCardProps from "../../interfaces/components/serviceComponentCardProps";

const ServiceComponentCard:React.FC<ServiceComponentCardProps> = ({title, desc, icon}) => {
  return (
      <div className="border text-center py-5">
        <img src={icon} className="h-10 mx-auto mb-5 p-1 bg-white rounded-full" />
        <h3 className="font-medium mb-3">{title}</h3>
        <p className="text-xs text-gray-200">{desc}</p>
      </div>
  );
}

export default ServiceComponentCard;
