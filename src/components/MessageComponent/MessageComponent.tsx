import React from "react";
import MessageComponentProps from "../../interfaces/components/messageComponentProps";

const MessageComponent: React.FC<MessageComponentProps> = ({
  text,
  subText,
  type = "default",
  width = "w-full",
}) => {
  const msgType: Record<string, string> = {
    info: "border-yellow-600 bg-amber-100",
    error: "border-red-600 bg-red-100",
    default: "border-gray-600 bg-gray-300",
  };
  return (
    <div
      className={`flex flex-col border px-2 py-8 my-4 text-center text-black ${width} ${msgType[type]}`}
    >
      <span className="font-bold text-sm">{text}</span>
      <p className="text-xs">{subText}</p>
    </div>
  );
};

export default MessageComponent;
