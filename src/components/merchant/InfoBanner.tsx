import type { ReactNode } from "react";
import { HiInformationCircle } from "react-icons/hi2";

type InfoBannerProps = {
  title: string;
  children: ReactNode;
};

export function InfoBanner({ title, children }: InfoBannerProps) {
  return (
    <div className="merchant-info-banner">
      <HiInformationCircle
        className="mt-0.5 size-5 shrink-0 text-brand-500"
        aria-hidden="true"
      />
      <div className="text-sm leading-relaxed text-brand-700">
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-brand-600">{children}</p>
      </div>
    </div>
  );
}
