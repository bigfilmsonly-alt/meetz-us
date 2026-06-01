import { createClient } from "@/lib/supabase/server";

export type DbCreator = {
  id: string;
  handle: string;
  headline: string | null;
  category: string | null;
  city: string | null;
  bio: string | null;
  quote: string | null;
  languages: string[];
  status: string;
  rating: number;
  review_count: number;
  response_minutes: number;
  gradient: string | null;
  initials: string | null;
  identity_verified_at: string | null;
  offerings: DbOffering[];
};

export type DbOffering = {
  id: string;
  format: "voice" | "video";
  duration_min: number;
  price_cents: number;
};

export type DbBooking = {
  id: string;
  fan_id: string;
  creator_id: string;
  offering_id: string;
  scheduled_at: string;
  status: string;
  price_cents: number;
  is_gift: boolean;
  created_at: string;
  creator: {
    handle: string;
    headline: string | null;
    gradient: string | null;
    initials: string | null;
    rating: number;
    user_id: string;
    profiles: { name: string | null } | null;
  };
  offering: {
    format: string;
    duration_min: number;
  };
};

export async function getCreators(category?: string) {
  const supabase = await createClient();
  let query = supabase
    .from("creators")
    .select("*, offerings(*)")
    .eq("status", "active")
    .order("rating", { ascending: false });

  if (category && category !== "All") {
    query = query.eq("category", category);
  }

  const { data } = await query;
  return (data ?? []) as DbCreator[];
}

export async function getCreatorByHandle(handle: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("creators")
    .select("*, offerings(*)")
    .eq("handle", handle)
    .eq("status", "active")
    .single();

  return data as DbCreator | null;
}

export async function getCreatorAvailability(creatorId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("availability")
    .select("*")
    .eq("creator_id", creatorId)
    .order("weekday");

  return data ?? [];
}

export async function getMyBookings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("bookings")
    .select(`
      *,
      creator:creators(handle, headline, gradient, initials, rating, user_id,
        profiles:profiles!creators_user_id_fkey(name)
      ),
      offering:offerings(format, duration_min)
    `)
    .eq("fan_id", user.id)
    .order("scheduled_at", { ascending: true });

  return (data ?? []) as DbBooking[];
}

export async function getCreatorReviews(creatorId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("reviews")
    .select("*, fan:profiles!reviews_fan_id_fkey(name)")
    .eq("creator_id", creatorId)
    .order("created_at", { ascending: false })
    .limit(10);

  return data ?? [];
}

export async function getMyCredits() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("credits")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return data;
}

export async function getMyProfile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data;
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}

export function getMinPrice(offerings: DbOffering[]): number {
  if (offerings.length === 0) return 0;
  return Math.min(...offerings.map((o) => o.price_cents));
}
