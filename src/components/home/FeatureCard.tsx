import { Card } from "../ui/card";
import type { FeatureCardProps, FeatureVariant } from "./types";

const variantClasses: Record<FeatureVariant, string> = {
  blue: "bg-blue-200 text-blue-600",
  green: "bg-green-200 text-green-700",
  purple: "bg-purple-200 text-purple-600",
};

export default function FeatureCard({
  icon,
  title,
  description,
  variant,
}: FeatureCardProps) {
  return (
    <Card className="flex-1 text-center py-10 px-6 rounded-lg shadow-xl border border-gray-200 dark:bg-gray-800">
      <div
        className={`h-14 w-14 flex items-center justify-center mx-auto rounded-full mb-3 ${variantClasses[variant]}`}
      >
        {icon}
      </div>
      <h3 className="font-semibold text-2xl mb-2">{title}</h3>
      <p className="text-gray-800 dark:text-gray-300">{description}</p>
    </Card>
  );
}
