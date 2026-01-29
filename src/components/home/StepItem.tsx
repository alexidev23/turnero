import type { StepItemProps } from "./types";

export default function StepItem({ step, title, description }: StepItemProps) {
  return (
    <div className="flex-1 text-center py-6">
      <div className="bg-blue-600 h-16 w-16 flex items-center justify-center mx-auto rounded-full mb-4">
        <span className="text-2xl text-white font-bold">{step}</span>
      </div>
      <h3 className="font-semibold text-2xl mb-2">{title}</h3>
      <p className="text-gray-800 dark:text-gray-300">{description}</p>
    </div>
  );
}
