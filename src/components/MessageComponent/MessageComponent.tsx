import React from "react";
import MessageComponentProps from "../../interfaces/messageComponentProps";

const MessageComponent:React.FC<MessageComponentProps> = ({text, subText}) => {
  return <div className="flex flex-col border px-2 py-8 my-4 text-center text-black">
    <span className="font-bold text-sm">
      {text}
    </span>
    <p className="text-xs">
      {subText}
    </p>
  </div>
}

export default MessageComponent;
