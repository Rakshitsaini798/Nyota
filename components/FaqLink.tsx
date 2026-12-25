import Link from "next/link";

/** One small line, for the places where people stop to think. */
export const FaqLink = () => (
  <p className="faq-link">
    Questions?{" "}
    <Link href="/faq" className="text-link">
      See the FAQ
    </Link>
  </p>
);
