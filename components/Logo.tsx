/* eslint-disable @next/next/no-img-element -- small fixed-size line art, often SVG */
import { brand } from "@/content/brand";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <img className="logo-bird" src={brand.logo} width={158} height={136} alt="" />
      <span className="logo-name">{brand.name}</span>
    </span>
  );
}
