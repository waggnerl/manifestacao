import { Funnel } from "@/components/Funnel";
import { resolveSonido } from "@/lib/brand";
import { checkoutFor } from "@/lib/checkout";

export default function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const raw = searchParams.s;
  const key = Array.isArray(raw) ? raw[0] : raw;
  return <Funnel sonido={resolveSonido(key)} checkoutHref={checkoutFor(key)} />;
}
