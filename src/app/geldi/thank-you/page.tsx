import Order, { type OrderSearchParams } from "@/geldi/views/Order";
import { orderMetadata } from "@/geldi/views/meta";

export const metadata = orderMetadata("en");

export default function ThankYouPage({ searchParams }: { searchParams: OrderSearchParams }) {
  return <Order lang="en" searchParams={searchParams} />;
}
