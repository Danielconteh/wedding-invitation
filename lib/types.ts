export type RsvpStatus = "pending" | "attending" | "declined";
export type Guest = {
  id: string;
  household_id: string;
  full_name: string;
  is_child: boolean;
  attending: boolean;
  dietary_requirements: string;
  plus_one_allowed: boolean;
  plus_one_attending: boolean;
  table_number: string | null;
  seat_number: string | null;
};
export type Household = {
  id: string;
  household_name: string;
  passcode: string;
  total_seats: number;
  rsvp_status: RsvpStatus;
  checked_in: boolean;
  checked_in_at: string | null;
  phone: string;
  email: string;
  guests: Guest[];
};
export type Store = { households: Household[] };
export type MemoryPhoto = {
  id: string;
  guest_name: string;
  caption: string;
  image_data: string; // base64 data URL
  status: "pending" | "approved" | "rejected";
  created_at: string;
};
export type MemoryStore = { photos: MemoryPhoto[] };