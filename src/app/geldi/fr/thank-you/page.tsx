import Order, { type OrderSearchParams } from "@/geldi/views/Order";
import { orderMetadata } from "@/geldi/views/meta";

export const metadata = orderMetadata("fr");

export default function ThankYouPageFr({ searchParams }: { searchParams: OrderSearchParams }) {
  return <Order lang="fr" searchParams={searchParams} />;
}
