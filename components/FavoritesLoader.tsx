import Favorites from "./Favorites";
import { getMenuItems } from "@/lib/menu";

export const FavoritesLoader = async () => {
  const items = await getMenuItems();
  return <Favorites items={items} />;
};
