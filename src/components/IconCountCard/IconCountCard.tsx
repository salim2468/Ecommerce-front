interface IconCountCardProps {
  style: { primary: string; secondary: string };
  label: string;
  value: string | number;
  icon: React.ReactNode;
}
const IconCountCard: React.FC<IconCountCardProps> = ({
  style,
  label,
  value,
  icon,
}) => {
  return (
    <div className={`rounded w-52 bg-white flex flex-col p-2 gap-y-2 w-44 min-w-44`}>
      <div
        className={`border ${style.primary} ${style.secondary} p-2 w-fit rounded`}
      >
        {icon}
      </div>
      <span className="text-xs">{label}</span>
      <span className="text-lg font-bold">{value}</span>
    </div>
  );
};

export default IconCountCard;
