import type { Database } from "./database";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Setup = Database["public"]["Tables"]["setups"]["Row"];
export type Rating = Database["public"]["Tables"]["ratings"]["Row"];
export type Comment = Database["public"]["Tables"]["comments"]["Row"];
export type Subscription = Database["public"]["Tables"]["subscriptions"]["Row"];
export type SetupStats = Database["public"]["Views"]["setup_stats"]["Row"];

export type SetupWithAuthor = Setup & {
  profiles: Pick<Profile, "username" | "avatar_url" | "is_premium"> | null;
};

export type { PilotLevel, SubscriptionStatus, Json } from "./database";
