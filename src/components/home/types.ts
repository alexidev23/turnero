import type { ReactNode } from "react";

export type FeatureVariant = "blue" | "green" | "purple";

export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant: FeatureVariant;
}

export interface StepItemProps {
  step: number;
  title: string;
  description: string;
}

export interface ContactItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}
