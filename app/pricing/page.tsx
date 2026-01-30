
import type { Metadata } from 'next';
import PricingClient from './PricingClient';

export const metadata: Metadata = {
  title: "Subscription Plans & VIP Tiers",
  description: "Choose the perfect subscription plan for your matrimonial search. From free trials to VIP concierge services.",
};

export default function PricingPage() {
  return <PricingClient />;
}
