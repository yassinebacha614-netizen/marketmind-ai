export type SubscriptionTier = "free" | "starter" | "pro" | "agency";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  subscription_tier: SubscriptionTier;
  stripe_customer_id?: string;
  credits_remaining: number;
  created_at: string;
  updated_at: string;
}
