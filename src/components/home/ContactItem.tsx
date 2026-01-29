import type { ContactItemProps } from "./types";

export default function ContactItem({ icon, label, value }: ContactItemProps) {
  return (
    <div className="flex-1 text-center">
      {icon}
      <p className="font-semibold text-gray-900 dark:text-white">{label}</p>
      <p className="text-gray-800 dark:text-gray-300">{value}</p>
    </div>
  );
}
