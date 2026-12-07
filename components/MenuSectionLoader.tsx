import MenuSection from "@/components/MenuSection";
import { getMenuItems } from "@/lib/menu";

export default async function MenuSectionLoader() {
  const items = await getMenuItems();
  return <MenuSection items={items} />;
}
