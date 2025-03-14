import React, { useState } from "react";
import Modal from "../Modal/Modal";
import { MdClose } from "react-icons/md";
import CustomButton from "../CustomButton/CustomButton";
import ConfirmDialogProps from "../../interfaces/common/confirmDialogProps";

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  headerTitle = "",
  children,
  actionBtnTitle,
  cancelBtnTitle,
  onActionClicked,
}) => {
  const [show, setShow] = useState<boolean>(true);
  if (!show) return null;
  return (
    <Modal>
      <div>
        {/* header section */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">{headerTitle}</h3>
          <MdClose onClick={() => setShow(!show)} />
        </div>
        {/* body section */}
        <div className="my-8">{children}</div>
        {/* footer section */}
        <div className="flex gap-x-2">
          {actionBtnTitle && (
            <CustomButton
              title={actionBtnTitle}
              onClick={onActionClicked || (() => {})}
            />
          )}
          {cancelBtnTitle && (
            <CustomButton
              title={cancelBtnTitle}
              onClick={() => setShow(!show)}
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
