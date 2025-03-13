const Modal: React.FC<any> = ({ children }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-gray-200 rounded-sm shadow-lg w-96 p-3 relative">
        {children}
      </div>
    </div>
  );
};

export default Modal;
