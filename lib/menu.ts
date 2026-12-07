import { supabase } from "@/lib/supabase";
import type { MenuItem } from "@/data/menu";

export async function getMenuItems(): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}
