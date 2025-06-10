import IconCountCardProps from "../../interfaces/components/iconCountCardProps";

const IconCountCard: React.FC<IconCountCardProps> = ({
  style,
  label,
  value,
  icon,
}) => {
  return (
    <div
      className={`rounded w-52 bg-white flex flex-col p-2 gap-y-2 w-44 min-w-44 relative overflow-hidden`}
    >
      <div
        className={`border ${style.primary} ${style.secondary} p-2 w-fit rounded`}
      >
        {icon}
      </div>
      <span className="text-xs">{label}</span>
      <span className="text-lg font-bold">{value}</span>
      <span
        className={`${style.secondary} w-20 h-20 rounded-full opacity-20 absolute -bottom-2 -right-10`}
      ></span>
      <span
        className={`${style.secondary} w-20 h-20 rounded-full opacity-20 absolute -bottom-4 -right-4`}
      ></span>
      <span
        className={`${style.secondary} w-20 h-20 rounded-full opacity-20 absolute -bottom-10 -right-2`}
      ></span>
    </div>
  );
};

export default IconCountCard;
